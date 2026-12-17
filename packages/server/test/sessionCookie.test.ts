import * as http from 'http';
import * as net from 'net';
import * as path from 'path';
import { ChildProcess, spawn } from 'child_process';

/**
 * Session-cookie attribute contract of a real server process (spawns the built dist — run
 * `npm run build` first). Asserted through the front door: the fixture's /session-cookie
 * endpoint touches the session, express-session emits Set-Cookie, and this suite reads the
 * attributes off the emitted header — the cookie browsers actually receive, not a copy of the
 * config.
 *
 * The attributes pinned here are the session cookie's security posture:
 * - `SameSite=Lax` — explicit CSRF hardening: cross-site subrequests (POSTs, iframes, images)
 *   never carry the session cookie; top-level navigations still do, so links into the app stay
 *   signed in. Express-session's default omits the attribute entirely, leaving the policy to
 *   browser defaults — the policy must be the server's, stated on the cookie.
 * - `HttpOnly` — no script access to the session id.
 * - `Secure` — the fixture runs the prod shape (no DEVELOPMENT), where cookies are marked
 *   Secure and only issued on connections the server considers secure (trust proxy 1 +
 *   X-Forwarded-Proto, the load-balancer topology).
 *
 * A request that carries that cookie is answered as its route answered it. The session middleware
 * holds the end of such an answer until its store has answered the touch — after real time, where a
 * store's touch is a write to a database — and an answer that ends with no body (a redirect written
 * by hand) still goes out with the status and the Location its route set, and ends. Read on the
 * wire, on a kept-alive connection as a browser holds one.
 */
const packageRoot = path.join(__dirname, '..');
const fixturePath = path.join(__dirname, 'fixture', 'gracefulShutdownServer.js');

describe('session cookie attributes', () => {
  let fixture: Fixture | undefined;

  afterEach(async () => {
    if (fixture && fixture.child.exitCode === null && fixture.child.signalCode === null) {
      fixture.child.kill('SIGKILL');
      await fixture.exited.catch(() => undefined);
    }
    fixture = undefined;
  });

  it('the session cookie is explicitly SameSite=Lax, HttpOnly, and Secure', async () => {
    fixture = await startFixture();

    // The LB topology in miniature: trust proxy is 1 in the prod shape, so the forwarded proto
    // marks the request secure and the Secure-flagged cookie is actually issued.
    const result = await request(fixture.port, '/session-cookie', { 'X-Forwarded-Proto': 'https' });
    expect(result.status).toBe(200);

    const setCookie = result.setCookie.find((value) => value.startsWith('connect.sid='));
    expect(setCookie).toBeDefined();
    const attributes = setCookie!
      .split(';')
      .slice(1)
      .map((attribute) => attribute.trim().toLowerCase());
    expect(attributes).toContain('samesite=lax');
    expect(attributes).toContain('httponly');
    expect(attributes).toContain('secure');
  }, 30000);

  it('an insecure request in the prod shape gets NO session cookie at all', async () => {
    fixture = await startFixture();

    // No X-Forwarded-Proto: the connection is plain http, so the Secure-only cookie must not be
    // issued (a Secure cookie set over http would be silently dropped by browsers anyway — the
    // server must not pretend otherwise).
    const result = await request(fixture.port, '/session-cookie');
    expect(result.status).toBe(200);
    expect(result.setCookie).toEqual([]);
  }, 30000);
});

describe('an answer to a request that carries a live session', () => {
  const https = { 'X-Forwarded-Proto': 'https' };
  let fixture: Fixture | undefined;

  afterEach(async () => {
    if (fixture && fixture.child.exitCode === null && fixture.child.signalCode === null) {
      fixture.child.kill('SIGKILL');
      await fixture.exited.catch(() => undefined);
    }
    fixture = undefined;
  });

  it('a routed answer with no body, where the session store answers its touch after real time, reads on the wire the status the route set and its Location, and ends', async () => {
    // The store answers a touch a quarter of a second later, as one that writes to a database does.
    fixture = await startFixture({ FIXTURE_SESSION_TOUCH_DELAY_MS: '250' });

    // A live session: minted through the front door, then carried by the next request, so the
    // session middleware touches the store at that request's end.
    const minted = await request(fixture.port, '/session-cookie', https);
    const cookie = minted.setCookie.find((value) => value.startsWith('connect.sid='))!.split(';')[0];

    const answer = await requestAsItArrives(fixture.port, '/no-body-route', { ...https, Cookie: cookie }, 2000);
    expect(answer).toEqual({ status: 303, location: '/landing-page', ended: true });
  }, 30000);
});

type Fixture = {
  child: ChildProcess;
  port: number;
  exited: Promise<{ code: number | null; signal: NodeJS.Signals | null }>;
};

/** @param fixtureEnv the fixture's own switches (FIXTURE_*), on top of the scrubbed environment. */
async function startFixture(fixtureEnv: Record<string, string> = {}): Promise<Fixture> {
  const port = await ephemeralPort();
  // Scrub the env vars startServer reads (dev machines export some of these): the fixture's
  // behavior must come from its own config only — DEVELOPMENT in particular would drop the
  // prod cookie shape (Secure) this suite asserts.
  const env = { ...process.env };
  delete env.SERVER_PORT;
  delete env.DEVELOPMENT;
  delete env.DISABLE_HOT_CLIENT_BUILDS;
  delete env.HMR_PORT;
  const child = spawn(process.execPath, [fixturePath], {
    cwd: packageRoot,
    env: { ...env, ...fixtureEnv, FIXTURE_PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  child.stdout!.on('data', (chunk) => (output += String(chunk)));
  child.stderr!.on('data', (chunk) => (output += String(chunk)));
  const exited = new Promise<{ code: number | null; signal: NodeJS.Signals | null }>((resolve) =>
    child.once('exit', (code, signal) => resolve({ code, signal }))
  );
  // Ready = the health check answers 200 (readiness through the front door, not log lines).
  const deadline = Date.now() + 20000;
  for (;;) {
    if (child.exitCode !== null || child.signalCode !== null) {
      throw new Error(`Fixture exited during boot; output:\n${output}`);
    }
    const result = await request(port, '/health-check').catch(() => undefined);
    if (result?.status === 200) {
      return { child, port, exited };
    }
    if (Date.now() > deadline) {
      throw new Error(`Fixture never became ready; output:\n${output}`);
    }
    await sleep(100);
  }
}

/** One request on its OWN connection (agent: false — no keep-alive pooling). */
function request(
  port: number,
  requestPath: string,
  headers?: Record<string, string>
): Promise<{ status: number; body: string; setCookie: string[] }> {
  return new Promise((resolve, reject) => {
    const req = http.get({ host: '127.0.0.1', port, path: requestPath, agent: false, headers }, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += String(chunk)));
      res.on('end', () => resolve({ status: res.statusCode ?? 0, body, setCookie: res.headers['set-cookie'] ?? [] }));
      res.on('error', reject);
    });
    req.on('error', reject);
  });
}

/**
 * One request on a kept-alive connection, as a browser holds one, read as it arrives: the status and
 * the Location off the answer's first line, and whether the answer has ended within `withinMs` of
 * the ask. (`request` above answers only at an answer's end, so it cannot read one as it arrives.)
 */
function requestAsItArrives(
  port: number,
  requestPath: string,
  headers: Record<string, string>,
  withinMs: number
): Promise<{ status: number; location: string | undefined; ended: boolean }> {
  const agent = new http.Agent({ keepAlive: true });
  return new Promise((resolve, reject) => {
    let status = 0;
    let location: string | undefined;
    const settle = (ended: boolean) => {
      clearTimeout(timer);
      req.destroy();
      agent.destroy();
      resolve({ status, location, ended });
    };
    const req = http.get({ host: '127.0.0.1', port, path: requestPath, agent, headers }, (res) => {
      status = res.statusCode ?? 0;
      location = res.headers.location;
      res.on('end', () => settle(true));
      res.on('error', () => settle(false));
      res.resume();
    });
    req.on('error', (error) => {
      if (status) {
        settle(false);
      } else {
        reject(error);
      }
    });
    const timer = setTimeout(() => settle(false), withinMs);
  });
}

async function ephemeralPort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const address = probe.address() as net.AddressInfo;
      probe.close(() => resolve(address.port));
    });
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
}
