/**
 * Test fixture: a REAL @proteinjs/server (the built dist — the same code prod runs) with a
 * deliberately slow endpoint, so the graceful-shutdown suite can hold a request in flight
 * while it signals the process. Run with:
 *   FIXTURE_PORT=<port> [FIXTURE_DRAIN_DELAY_MS=..] [FIXTURE_DRAIN_TIMEOUT_MS=..] [FIXTURE_TURN_DRAIN_MS=..] node gracefulShutdownServer.js
 *
 * Markers on stdout (the suite's synchronization points):
 *   FIXTURE_READY          — startServer resolved (the listener is up)
 *   SLOW_REQUEST_STARTED   — the /slow handler is executing (a request is now in flight)
 *   HOLD_ACQUIRED <label>  — /hold took a process hold (GracefulShutdown.hold) that outlives
 *                            its request: the response ends at once, the hold releases itself
 *                            ?ms= later — a detached chat turn's shape (no connection, work live)
 *   HOLD_RELEASED <label>  — that hold released
 *   REQUEST_METADATA_URL <url> — after a routed request, the url its request metadata carries: what
 *                            a consumer's log writer attaches to every line the request writes
 *   REQUEST_METADATA <path> #<number> <url> — the same read with the request's own path and the
 *                            metadata's number beside it
 *   SESSION_READ_METADATA <#number url | none> — the request metadata where the session store is
 *                            read: a line written BEFORE the routes (a request carrying a cookie)
 *   SOCKET_IO_CONNECTION_METADATA <#number url | none> — the request metadata where socket.io's
 *                            engine opens a connection: a polling request, which never reaches a route
 *   PARKED <path>          — /parked-page's dispatch is held; the next request whose query carries
 *                            `release` dispatches it from inside its own after-request seam — a
 *                            request dispatched from another request's lineage (a hand-off)
 *   LOG_LINE_CONTEXT <line> | request=<#number url | none> | user=<set | none> | session=<present | none>
 *                          — with FIXTURE_LOG_LINE_CONTEXT=1: beside EVERY line the process logs,
 *                            what a consumer's structured log writer stamps on it — the request
 *                            metadata and the session data read where the line is written (the
 *                            writer below, registered by reflection). Off by default: the other
 *                            suites count the process's lines as served.
 *   ERROR_LINE <[logger]> <object> — under the same switch: beside every line the process logs at
 *                            error, the logger's name and the line's own object as JSON — what a
 *                            consumer's writer files as an error
 *   BEFORE_ROUTE_CONTEXT <path> request=<…> user=<…> session=<…>
 *                          — the same read from the consumer's beforeRequest seam: a line written
 *                            in front of the routes, before the request has metadata of its own
 *   REQUEST_ID <path> <fresh | repeat> — after a routed request, whether its metadata's id is one no
 *                            earlier request's read carried (repeat = another request's id)
 *   REQUEST_METADATA_ID <path> <id> — the id itself: what the response's X-Request-Id header echoes
 *   SESSION_OWN <path> <yes | no | none> — after a routed request, whether the session data a log
 *                            writer reads is that request's own session (express's sessionID)
 *
 * Also serves /server-timeouts: the LIVE http.Server's keepAliveTimeout/headersTimeout (read off
 * the request's own socket), so the keep-alive suite asserts the running instance through the
 * front door instead of re-deriving values from source.
 *
 * Also serves the raw-body suite: POST /raw-body-route declares `rawBody`, POST /parsed-body-route
 * does not; each answers with the bytes the server kept for it (base64, or null) beside the parsed body.
 *
 * Also serves the page security cases (test/htmlCacheControl.test.ts): GET /plain-page (HTML, declares nothing — refuses
 * framing like every page) and GET /frameable-page (HTML, declares `frameable`: its own origin may
 * frame it, and the origins the deployment lists); the fixture's own directory is its static dir,
 * so /static/gracefulShutdownServer.js answers file bytes. FIXTURE_PAGES (JSON) is the deployment's
 * ServerConfig.pages — frame ancestors, Strict-Transport-Security, Permissions-Policy, the
 * Content-Security-Policy — and FIXTURE_ORIGIN its ServerConfig.origin, the https redirect's target.
 *
 * Also serves the routed answers with no body: GET /no-body-route ends 303 with a Location and no
 * body, and GET /unanswered-route returns with nothing sent (with `?until=gone`, once the client has
 * left). FIXTURE_SESSION_TOUCH_DELAY_MS makes the session store answer its touch after that long.
 *
 * Also serves the local-strategy suite: /served, a route any request reaches (one carrying the
 * strategy's `username` + `password` fields included), and /local-strategy, a consumer route
 * driving the registered strategy the passport way (`passport.authenticate('local')`).
 *
 * Also serves the fatal-error suite: /crash?kind=exception|rejection answers 202, then fails in a
 * way nothing catches — an exception thrown outside any handler, or a rejected promise nothing
 * handles — with a CauseWithheldError whose cause's words carry FIXTURE_CRASH_CAUSE_VALUE.
 */
const { inspect } = require('util');
const expressSession = require('express-session');
const passport = require('passport');
const { SourceRepository } = require('@proteinjs/reflection');
const { RawBody, Session } = require('@proteinjs/server-api');
const { Logger, DevLogWriter } = require('@proteinjs/logger');
const { startServer, GracefulShutdown, Request, SocketIOServerRepo } = require('../../dist/generated/index.js');

const port = Number(process.env.FIXTURE_PORT);
if (!port) {
  throw new Error('FIXTURE_PORT is required');
}

/**
 * A source-graph registration the way the built dist registers its own (dist/generated/index.js: a
 * node typed `typeQualifiedName` + the link to the object, keyed by the qualified name
 * `<package>/<name>`): routes and the default log writer are found by reflection.
 */
function register(typeQualifiedName, name, object) {
  const slash = typeQualifiedName.lastIndexOf('/');
  const type = {
    packageName: typeQualifiedName.slice(0, slash),
    name: typeQualifiedName.slice(slash + 1),
    filePath: null,
    qualifiedName: typeQualifiedName,
    typeParameters: [],
    directParents: null,
  };
  const qualifiedName = `@proteinjs/server/${name}`;
  SourceRepository.merge(
    JSON.stringify({
      options: { directed: true, multigraph: false, compound: false },
      nodes: [
        {
          v: qualifiedName,
          value: {
            packageName: '@proteinjs/server',
            name,
            filePath: __filename,
            qualifiedName,
            type: { ...type, directParents: [type] },
            isExported: true,
            isConst: true,
            sourceType: 0,
          },
        },
        { v: type.qualifiedName },
      ],
      edges: [{ v: qualifiedName, w: type.qualifiedName, value: 'has type' }],
    }),
    { [qualifiedName]: object }
  );
}

/**
 * A ROUTED slow endpoint: `GET /slow-route?ms=` holds for ?ms= inside a Route the server dispatches
 * through `wrapRoute` — so it gets the request log's Started/Finished pair, the request metadata
 * and the request timeout (`FIXTURE_REQUEST_TIMEOUT_MS` → ServerConfig.request.timeoutMs), which
 * the /slow seam below (a beforeRequest middleware, in front of every route) never reaches.
 */
register('@proteinjs/server-api/Route', 'slowRoute', {
  path: '/slow-route',
  method: 'get',
  onRequest: async (request, response) => {
    const ms = Number(request.query.ms ?? 3000);
    await new Promise((resolve) => setTimeout(resolve, ms));
    response.status(200).send('slow-route-done');
  },
});

/**
 * A ROUTED answer with no body: `GET /no-body-route` answers 303 with a Location and ends there — a
 * redirect written by hand, the shape of a callback that sends the browser on to its landing page.
 */
register('@proteinjs/server-api/Route', 'noBodyRoute', {
  path: '/no-body-route',
  method: 'get',
  onRequest: async (request, response) => {
    response.status(303).set('Location', '/landing-page').end();
  },
});

/**
 * A ROUTED path that returns without answering: `GET /unanswered-route` resolves with nothing sent,
 * so the request goes on to express's own not-found. With `?until=gone` it returns only once the
 * client has left (the response closed): a route still at work when its asker went away.
 */
register('@proteinjs/server-api/Route', 'unansweredRoute', {
  path: '/unanswered-route',
  method: 'get',
  onRequest: async (request, response) => {
    if (request.query.until === 'gone' && !response.destroyed) {
      await new Promise((resolve) => response.once('close', resolve));
    }
  },
});

/**
 * The session-cache-boundary suite's cache: a SessionDataCache the server builds on EVERY routed
 * request, whose `create` rejects while armed. Armed by `GET /arm-session-cache-failure` (a
 * beforeRequest seam below, answered in front of the routes — so the readiness poll, which rides
 * a route, passes before a suite arms it); disarmed by `GET /disarm-session-cache-failure`.
 */
let sessionCacheFailureArmed = false;
register('@proteinjs/server-api/SessionDataCache', 'fixtureSessionCache', {
  key: 'fixture-session-cache',
  create: async () => {
    if (sessionCacheFailureArmed) {
      throw new Error('the session cache build failed (FIXTURE_SESSION_CACHE_FAILURE)');
    }
    return { built: true };
  },
});

/**
 * The raw-body suite's two routes, one declaring `rawBody` and one not: each answers with the bytes
 * the server kept for it (`RawBody.of`, base64 — null when none) beside the body it parsed.
 */
const echoBodies = async (request, response) => {
  const rawBody = RawBody.of(request);
  response.status(200).json({ rawBase64: rawBody ? rawBody.toString('base64') : null, parsed: request.body });
};
register('@proteinjs/server-api/Route', 'rawBodyRoute', {
  path: '/raw-body-route',
  method: 'post',
  rawBody: true,
  onRequest: echoBodies,
});
register('@proteinjs/server-api/Route', 'parsedBodyRoute', {
  path: '/parsed-body-route',
  method: 'post',
  onRequest: echoBodies,
});

/**
 * The compression suite's routes. `GET /big-body-route?bytes=` answers a document-shaped JSON body
 * of at least ?bytes= composed in full (one `send` — its length known when the headers go out);
 * `GET /streamed-route` writes its body in three pieces over time with no length declared, the shape
 * of a turn streamed as it is produced.
 */
const PARAGRAPH =
  'The quick brown fox jumps over the lazy dog, then writes a note about it: “naïve”, résumé, ' +
  'Ångström, a check ✓ and a globe 🌍 — with a "double quote", a backslash \\ and a\nline break. ';
function documentBody(bytes) {
  const rows = [];
  const body = { id: 'document-root', title: 'A large document', version: 7, rows };
  let size = JSON.stringify(body).length;
  for (let i = 0; size < bytes; i++) {
    const row = {
      id: `row-${i}`,
      index: i,
      parent: i === 0 ? null : `row-${Math.floor((i - 1) / 3)}`,
      text: PARAGRAPH.repeat(1 + (i % 7)),
      tags: ['alpha', 'beta', `tag-${i % 11}`],
      done: i % 2 === 0,
    };
    rows.push(row);
    size += JSON.stringify(row).length + 1;
  }
  return body;
}
register('@proteinjs/server-api/Route', 'bigBodyRoute', {
  path: '/big-body-route',
  method: 'get',
  onRequest: async (request, response) => {
    response.type('application/json').send(JSON.stringify(documentBody(Number(request.query.bytes ?? 100000))));
  },
});
register('@proteinjs/server-api/Route', 'streamedRoute', {
  path: '/streamed-route',
  method: 'get',
  onRequest: (request, response) =>
    new Promise((resolve) => {
      response.setHeader('Content-Type', 'application/json');
      response.write(JSON.stringify({ piece: 1, text: PARAGRAPH.repeat(8) }) + '\n');
      setTimeout(() => response.write(JSON.stringify({ piece: 2, text: PARAGRAPH.repeat(8) }) + '\n'), 200);
      setTimeout(() => {
        response.end(JSON.stringify({ piece: 3, text: PARAGRAPH.repeat(8) }) + '\n');
        resolve();
      }, 400);
    }),
});

/**
 * The page security cases' two pages, one declaring `frameable` and one not: each an HTML
 * document naming its own path, so the suite reads the framing policy the server stamped on it.
 */
const sendPage = async (request, response) => {
  response.status(200).send(`<!DOCTYPE html><html><body>${request.path}</body></html>`);
};
register('@proteinjs/server-api/Route', 'plainPage', {
  path: '/plain-page',
  method: 'get',
  onRequest: sendPage,
});
register('@proteinjs/server-api/Route', 'frameablePage', {
  path: '/frameable-page',
  method: 'get',
  frameable: true,
  onRequest: sendPage,
});

/**
 * An error that withholds its cause when printed — the shape of a data-layer error whose backend
 * cause can quote a record's values: the cause rides non-enumerable for callers in process, and the
 * `util.inspect.custom` hook prints the error's own stack and names the cause as withheld.
 */
class CauseWithheldError extends Error {
  constructor(message, cause) {
    super(message);
    this.name = 'CauseWithheldError';
    Object.defineProperty(this, 'cause', { value: cause, enumerable: false, writable: false });
  }

  [inspect.custom]() {
    return `${this.stack} { cause: '<withheld: the backend error can quote record values>' }`;
  }
}

/**
 * A ROUTED session-less POST: `POST /worker-post` — the shape of a worker request a task queue
 * sends to the process (no cookie, no user), which logs a line of its own from a later turn of its
 * work. Served over plain http (useHttp), as such a request reaches the process.
 */
const workerLogger = new Logger({ name: 'Worker' });
register('@proteinjs/server-api/Route', 'workerPostRoute', {
  path: '/worker-post',
  method: 'post',
  useHttp: true,
  onRequest: async (request, response) => {
    await new Promise((resolve) => setImmediate(resolve));
    workerLogger.info({ message: 'Working /worker-post' });
    response.status(200).send('worker-done');
  },
});

/**
 * The consumer's structured log writer, at its seam: the request metadata (`new Request().getMetadata()`)
 * and the session data (`Session.getData()`) read where each line is written, stamped beside the
 * line — the deployed writer prints them as the line's request and user blocks. The line itself
 * still goes through the dev writer unchanged, and the marker prints only under
 * FIXTURE_LOG_LINE_CONTEXT=1, so every suite's own reads and counts of the log hold.
 */
const logLineContext = process.env.FIXTURE_LOG_LINE_CONTEXT === '1';
register('@proteinjs/logger/DefaultLogWriter', 'contextLogWriter', {
  write(log) {
    new DevLogWriter().write(log);
    if (!logLineContext || !log.message) {
      return;
    }
    const prefix = log.loggerName ? `[${log.loggerName}] ` : '';
    console.log(`LOG_LINE_CONTEXT ${prefix}${log.message} | ${contextHere()}`);
    if (log.logLevel === 'error') {
      console.log(`ERROR_LINE ${prefix}${JSON.stringify(log.obj ?? null)}`);
    }
  },
});

/** What a consumer's structured log writer stamps on a line written here: request, user, session. */
function contextHere() {
  const session = Session.getData();
  return `request=${metadataHere()} | user=${session?.user ? 'set' : 'none'} | session=${session?.sessionId ? 'present' : 'none'}`;
}

/** The request metadata a log writer would attach to a line written here, as a marker's text. */
function metadataHere() {
  const metadata = new Request().getMetadata();
  return metadata ? `#${metadata.number} ${metadata.url}` : 'none';
}

// The session store, read by the session middleware in front of every route for a request that
// carries a session cookie: a store that logs writes its lines here, before the request's route.
const sessionStore = new expressSession.MemoryStore();
const readSession = sessionStore.get.bind(sessionStore);
sessionStore.get = (sessionId, callback) => {
  console.log(`SESSION_READ_METADATA ${metadataHere()}`);
  readSession(sessionId, callback);
};
// A store that answers its touch after real time — the shape of a store whose touch is a write to a
// database — when a suite sets the delay (FIXTURE_SESSION_TOUCH_DELAY_MS). Unset, the stock store
// answers on its own next turn.
const sessionTouchDelayMs = Number(process.env.FIXTURE_SESSION_TOUCH_DELAY_MS ?? 0);
if (sessionTouchDelayMs > 0) {
  const touchSession = sessionStore.touch.bind(sessionStore);
  sessionStore.touch = (sessionId, session, callback) => {
    setTimeout(() => touchSession(sessionId, session, callback), sessionTouchDelayMs);
  };
}

/** /parked-page's held dispatch (its beforeRequest `next`), until a `release` request runs it. */
let parkedDispatch;

/** Every request metadata id an after-request read has carried (REQUEST_ID's fresh/repeat). */
const requestIdsRead = new Set();

startServer({
  port,
  session: { secret: 'graceful-shutdown-test', store: sessionStore },
  // The credential check every consumer configures, in the three shapes the local-strategy suite
  // drives: a right password passes, a wrong one is a failed check (the reason), and the name
  // `unavailable` is a check that fails outright (a rejection).
  authenticate: async (username, password) => {
    if (username === 'unavailable') {
      throw new Error('credential store unavailable');
    }
    return password === 'right' ? true : 'wrong password';
  },
  // Request logging stays ON — the served shape; the suites read their own markers off stdout.
  request: {
    // The request timeout, when a suite sets one (unset = the server's own default): the
    // request-logging suite fires it inside /slow-route to read the Timed-out line.
    timeoutMs: process.env.FIXTURE_REQUEST_TIMEOUT_MS ? Number(process.env.FIXTURE_REQUEST_TIMEOUT_MS) : undefined,
    // The slow endpoint rides the beforeRequest middleware seam so the fixture needs no
    // reflection-registered Route of its own: it answers /slow itself (never calls next)
    // after ?ms= of held work, standing in for any long in-flight request.
    beforeRequest: async (request, response, next) => {
      // A line written in front of the routes: the request has no metadata of its own yet, so what
      // a log writer reads here is whatever the dispatch's async context carries.
      console.log(`BEFORE_ROUTE_CONTEXT ${request.path} ${contextHere()}`);
      if (request.path === '/arm-session-cache-failure' || request.path === '/disarm-session-cache-failure') {
        sessionCacheFailureArmed = request.path === '/arm-session-cache-failure';
        response.status(200).send(sessionCacheFailureArmed ? 'armed' : 'disarmed');
        return;
      }
      if (request.path === '/server-timeouts') {
        // The socket's `server` IS the live http.Server instance — the values the kernel-visible
        // connection actually runs under, not a copy of the config.
        const server = request.socket.server;
        response.status(200).json({ keepAliveTimeout: server.keepAliveTimeout, headersTimeout: server.headersTimeout });
        return;
      }
      if (request.path === '/session-cookie') {
        // Touch the session so express-session emits the Set-Cookie header (saveUninitialized is
        // false — an untouched session never sets a cookie); the session-cookie suite asserts the
        // attributes on the emitted cookie.
        request.session.probe = 'set';
        response.status(200).send('session-cookie-set');
        return;
      }
      if (request.path === '/hold') {
        // A hold that OUTLIVES its request — the detached-turn shape the drain must wait for:
        // the response ends now (no connection remains), the work stays live for ?ms=.
        const label = String(request.query.label ?? 'fixture-hold');
        const ms = Number(request.query.ms ?? 5000);
        const release = GracefulShutdown.hold(label, { source: 'fixture', ms });
        console.log(`HOLD_ACQUIRED ${label}`);
        setTimeout(() => {
          release();
          console.log(`HOLD_RELEASED ${label}`);
        }, ms);
        response.status(200).send('held');
        return;
      }
      if (request.path === '/served') {
        // A route like any other: the framework serves the request whatever fields it carries —
        // the route decides what credentials mean, if anything.
        response.status(200).send('served');
        return;
      }
      if (request.path === '/local-strategy') {
        // A consumer route driving the registered strategy the passport way: passport's own
        // answers (401 for a failed check, a session for a passed one, next(error) for a failing
        // one) are the contract.
        passport.authenticate('local')(request, response, (error) => {
          if (error) {
            next(error);
            return;
          }
          response.status(200).send(`logged in as ${request.user.username}`);
        });
        return;
      }
      if (request.path === '/crash') {
        // A failure nothing catches: ?kind=exception throws outside any handler (an uncaught
        // exception), ?kind=rejection rejects a promise nothing handles (an unhandled rejection).
        const cause = new Error(
          `backend refused the write: key ${process.env.FIXTURE_CRASH_CAUSE_VALUE} already exists`
        );
        const error = new CauseWithheldError('the statement failed (ALREADY_EXISTS)', cause);
        response.status(202).send('crashing');
        if (request.query.kind === 'rejection') {
          Promise.reject(error);
        } else {
          setImmediate(() => {
            throw error;
          });
        }
        return;
      }
      if (request.path === '/parked-page') {
        parkedDispatch = next;
        console.log('PARKED /parked-page');
        return;
      }
      if (request.path !== '/slow') {
        next();
        return;
      }
      console.log('SLOW_REQUEST_STARTED');
      const ms = Number(request.query.ms ?? 3000);
      await new Promise((resolve) => setTimeout(resolve, ms));
      response.status(200).send('slow-done');
    },
    // A log writer's read of the request — the consumer's DefaultLogWriter attaches
    // `new Request().getMetadata()` to every line a request writes (the deployed writer prints its
    // url on each structured line); this seam runs inside the routed request's lineage, after it.
    afterRequest: async (request, response, next) => {
      if (request.query.release !== undefined && parkedDispatch) {
        // The hand-off: the parked request's dispatch runs from inside THIS request's lineage.
        const dispatch = parkedDispatch;
        parkedDispatch = undefined;
        dispatch();
      }
      const metadata = new Request().getMetadata();
      if (metadata) {
        console.log(`REQUEST_METADATA_URL ${metadata.url}`);
        // The request's own path beside the metadata's number and url: which request each read
        // belongs to, so a read that carries another request's metadata shows as a mismatch.
        console.log(`REQUEST_METADATA ${request.path} #${metadata.number} ${metadata.url}`);
        // The id: fresh when no earlier request's read carried it (a repeat is another request's).
        console.log(`REQUEST_ID ${request.path} ${requestIdsRead.has(metadata.id) ? 'repeat' : 'fresh'}`);
        requestIdsRead.add(metadata.id);
        // The id itself, beside the path: what the response's X-Request-Id header must equal.
        console.log(`REQUEST_METADATA_ID ${request.path} ${metadata.id}`);
      }
      // The session data a log writer reads: this request's own (express's sessionID) or not.
      const session = Session.getData();
      console.log(
        `SESSION_OWN ${request.path} ${session?.sessionId ? (session.sessionId === request.sessionID ? 'yes' : 'no') : 'none'}`
      );
      next();
    },
  },
  // The deployment's one public origin, when a suite declares one (FIXTURE_ORIGIN → ServerConfig.origin):
  // where the https redirect sends a plain-http request.
  origin: process.env.FIXTURE_ORIGIN || undefined,
  // A bundle pointer so the '*' react-app route serves its HTML — the html-cache-control suite
  // asserts response headers on the page the app actually ships. The static dir is this
  // fixture's own directory (file bytes for that suite's page security cases:
  // /static/gracefulShutdownServer.js); nothing needs the bundle itself to resolve. With
  // FIXTURE_STATIC_DIR set, the served shape instead: a static dir with a bundles dir under it
  // (the page lists the bundles from there) and, with FIXTURE_BUNDLES_URL, the declared place
  // the bundles are served from — the bundles-redirect suite's two roads.
  staticContent: process.env.FIXTURE_STATIC_DIR
    ? {
        staticContentDir: process.env.FIXTURE_STATIC_DIR,
        bundlesDir: 'bundles',
        bundlesUrl: process.env.FIXTURE_BUNDLES_URL || undefined,
      }
    : { bundlePaths: ['bundles/app.test.js'], staticContentDir: __dirname },
  // The page security declarations, when a suite makes them (FIXTURE_PAGES, JSON → ServerConfig.pages):
  // the frame ancestors, Strict-Transport-Security, Permissions-Policy, Content-Security-Policy.
  pages: process.env.FIXTURE_PAGES ? JSON.parse(process.env.FIXTURE_PAGES) : undefined,
  shutdown: {
    drainDelayMs: process.env.FIXTURE_DRAIN_DELAY_MS ? Number(process.env.FIXTURE_DRAIN_DELAY_MS) : undefined,
    drainTimeoutMs: process.env.FIXTURE_DRAIN_TIMEOUT_MS ? Number(process.env.FIXTURE_DRAIN_TIMEOUT_MS) : undefined,
    turnDrainMs: process.env.FIXTURE_TURN_DRAIN_MS ? Number(process.env.FIXTURE_TURN_DRAIN_MS) : undefined,
  },
}).then(() => {
  SocketIOServerRepo.getSocketIOServer().engine.on('connection', () => {
    console.log(`SOCKET_IO_CONNECTION_METADATA ${metadataHere()}`);
  });
  console.log('FIXTURE_READY');
});
