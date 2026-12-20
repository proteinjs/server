# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.13.1](https://github.com/proteinjs/server/compare/@proteinjs/server@3.13.0...@proteinjs/server@3.13.1) (2026-12-20)


### Bug Fixes

* **server:** a routed answer with no body keeps its status ([321e63d](https://github.com/proteinjs/server/commit/321e63d52d78655214f089da07373a3ffa150ada))
* **server:** the default page route is never handed a path that begins with /static ([f560e56](https://github.com/proteinjs/server/commit/f560e56646b28859b181ec641c38c7336d41f037))





# [3.13.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.12.2...@proteinjs/server@3.13.0) (2026-12-10)


### Features

* **server:** every response carries its security headers from one owner on the http server itself — the socket transport's answers and the WebSocket upgrade included; the https redirect names the declared origin ([720f8ae](https://github.com/proteinjs/server/commit/720f8ae7a9363b02ead55e7d306708fe7199bb42))





## [3.12.2](https://github.com/proteinjs/server/compare/@proteinjs/server@3.12.1...@proteinjs/server@3.12.2) (2026-11-24)


### Bug Fixes

* **server:** a page loads whatever text its facts hold ([4adf3f8](https://github.com/proteinjs/server/commit/4adf3f8e823f6a6a45a1a2607f3f228c3b5466d6))





## [3.12.1](https://github.com/proteinjs/server/compare/@proteinjs/server@3.12.0...@proteinjs/server@3.12.1) (2026-10-16)


### Bug Fixes

* **server:** a request that fails outside its route is answered 500 and never reaches the fatal boundary ([4b83fca](https://github.com/proteinjs/server/commit/4b83fca5e233bdb9114370f56a0175ef55ac6d22))





# [3.12.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.11.0...@proteinjs/server@3.12.0) (2026-10-14)


### Features

* **server:** compress composed responses, echo the request id, time the Finished line ([bfe1b78](https://github.com/proteinjs/server/commit/bfe1b7870ac1edbeaf98e39b9815b83d0d996344))





# [3.11.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.10.1...@proteinjs/server@3.11.0) (2026-10-10)


### Features

* **server:** a declared bundles URL — the page names its bundles there in CORS mode and the server redirects its own bundles path to it ([2ea9eb2](https://github.com/proteinjs/server/commit/2ea9eb2164ce71ba9802e6c0c9803927617ff444))





## [3.10.1](https://github.com/proteinjs/server/compare/@proteinjs/server@3.10.0...@proteinjs/server@3.10.1) (2026-10-01)


### Bug Fixes

* **server:** the dev page injects only the entrypoints' scripts, never a hot-update chunk ([906952f](https://github.com/proteinjs/server/commit/906952f9d608ac5d553832d74778c1fa08591e64))





# [3.10.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.9.0...@proteinjs/server@3.10.0) (2026-09-29)


### Features

* **server:** the socket transport's message limit is declared, not inherited ([4cdaca0](https://github.com/proteinjs/server/commit/4cdaca024bf62ef03c54ee9ed7df7a81c1c43ba1))





# [3.9.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.8.5...@proteinjs/server@3.9.0) (2026-09-25)


### Bug Fixes

* **server:** a url's fragment never prints — RedactedUrl marks it `#<redacted>`, with or without a query ([540fc4c](https://github.com/proteinjs/server/commit/540fc4ca0d0600f2435defa1288fa3c3228903da))
* **server:** an uncaught exception or unhandled rejection prints through the logger, never Node's fatal printer ([b43a6f0](https://github.com/proteinjs/server/commit/b43a6f07815c6e70ae722799a027c5ec288c9392))


### Features

* a route declares rawBody and receives the request body's exact bytes beside the parsed body ([f49957c](https://github.com/proteinjs/server/commit/f49957c31fe703cd24efa3a7d3f2a3cee6ce6b23))
* **server:** a handshake refused for want of a session carries the NO_SESSION code ([14a1f0e](https://github.com/proteinjs/server/commit/14a1f0e619304b032dd0ea6e643c4155f8614a62))





## [3.8.5](https://github.com/proteinjs/server/compare/@proteinjs/server@3.8.4...@proteinjs/server@3.8.5) (2026-09-24)


### Bug Fixes

* **server:** a refused socket handshake leaves one WARN line with the device's hash ([c54fdef](https://github.com/proteinjs/server/commit/c54fdef371e50c63b8a4f1217a8a750ac73b1938))
* **server:** each request on a reused keep-alive connection carries its own request metadata ([b72ec38](https://github.com/proteinjs/server/commit/b72ec382f7c99d14fae0a3a3f0563012f53e600c))
* **server:** each routed request runs in its own async scope, so no line reads another request's metadata ([5786007](https://github.com/proteinjs/server/commit/57860073000166580f4e5428ef78aaaa317455cb))





## [3.8.4](https://github.com/proteinjs/server/compare/@proteinjs/server@3.8.3...@proteinjs/server@3.8.4) (2026-09-24)


### Bug Fixes

* **server:** the request log prints the query's keys, never their values ([cd8f67c](https://github.com/proteinjs/server/commit/cd8f67c04b752409ebcfc26465f8ccc76a9f2de6))





## [3.8.3](https://github.com/proteinjs/server/compare/@proteinjs/server@3.8.2...@proteinjs/server@3.8.3) (2026-09-23)


### Bug Fixes

* **server:** the request log skips /health-check ([9951c97](https://github.com/proteinjs/server/commit/9951c97b4683788e308edb097bcd577fd35d219a))





## [3.8.2](https://github.com/proteinjs/server/compare/@proteinjs/server@3.8.1...@proteinjs/server@3.8.2) (2026-09-20)

**Note:** Version bump only for package @proteinjs/server





## [3.8.1](https://github.com/proteinjs/server/compare/@proteinjs/server@3.8.0...@proteinjs/server@3.8.1) (2026-09-19)


### Bug Fixes

* a credential check never ends the process ([f936cb7](https://github.com/proteinjs/server/commit/f936cb7cde2e7aace1fd287f0c12cf06aa543a0b))





# [3.8.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.7.0...@proteinjs/server@3.8.0) (2026-09-17)


### Features

* **server-api:** server-rendered head tags — a ServerRenderedHeadTag loadable rendered into the page's <head> ([816b92e](https://github.com/proteinjs/server/commit/816b92ee1595681db1a9e92a364e0997e82081ad))





# [3.7.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.6.0...@proteinjs/server@3.7.0) (2026-09-12)


### Features

* **server:** the react app page boots in one round — the server-rendered scripts render concurrently (emitted in registration order), the bundles are deferred and preloaded from the head, and the dev page renders the compile's own entrypoint files (DevClientBuild.assets) stamped ?v=<hash> instead of a hard-coded app.js + vendor.js pair ([206412a](https://github.com/proteinjs/server/commit/206412a0f4176d0052d3ed95b24c4ce5c08c5e06))





# [3.6.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.5.3...@proteinjs/server@3.6.0) (2026-09-10)


### Features

* **server:** GracefulShutdown holds — the SIGTERM drain waits for work no connection represents (a detached chat turn), bounded by shutdown.turnDrainMs ([b534d68](https://github.com/proteinjs/server/commit/b534d68ab14f925a686cb338466ebabd4b40ef75))





## [3.5.3](https://github.com/proteinjs/server/compare/@proteinjs/server@3.5.2...@proteinjs/server@3.5.3) (2026-09-01)


### Bug Fixes

* **server:** the react-app HTML response says Cache-Control: no-cache — the page always revalidates (found live 2026-09-01, the mobile-app stale-page investigation). The '*' route sent HTML with an ETag but NO Cache-Control: with no explicit policy, HTTP heuristic caching applies (RFC 9111 §4.2.2) and WKWebView in particular can serve the cached page without revalidating — across app force-quits — pinning stale bundle POINTERS long after a deploy. The hashed bundles under /static keep their long cache (a fresh page always points at fresh hashes); the PAGE must always revalidate. no-cache + the ETag express already stamps = a cheap 304 on every load, never a stale page. Red-before-green: htmlCacheControl.test.ts (front door — a real spawned server, the LB's X-Forwarded-Proto topology) read cache-control undefined at the pre-fix dist (2 red), green after; / and /chat both pinned (the catch-all is the one HTML owner). Fixture gains a bundlePaths pointer so the react-app route serves its page; full estate 5 suites / 11 green (9 pre-existing). ([076536f](https://github.com/proteinjs/server/commit/076536f158ce1c91b073061345fe7aae802b4f38))





## [3.5.2](https://github.com/proteinjs/server/compare/@proteinjs/server@3.5.1...@proteinjs/server@3.5.2) (2026-08-27)


### Bug Fixes

* a request always seeds its OWN session context — kills the keep-alive session-bag bleed ([24f84e3](https://github.com/proteinjs/server/commit/24f84e38cdc4317e5e2c5ef819ed8d58289cfc5b))





## [3.5.1](https://github.com/proteinjs/server/compare/@proteinjs/server@3.5.0...@proteinjs/server@3.5.1) (2026-08-19)


### Bug Fixes

* passport 0.4.1 -> 0.6.0 + explicit SameSite=Lax on the session cookie ([6fd866c](https://github.com/proteinjs/server/commit/6fd866cb5a55d74602497f80cc04ca8c5c1f893b))





# [3.5.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.4.1...@proteinjs/server@3.5.0) (2026-08-19)


### Features

* white canvas — light meta theme-color tracks the new white ground ([537fc84](https://github.com/proteinjs/server/commit/537fc8486e981c13ccd1c82744ebd5cadfc97f3e)), closes [#202020](https://github.com/proteinjs/server/issues/202020)





## [3.4.1](https://github.com/proteinjs/server/compare/@proteinjs/server@3.4.0...@proteinjs/server@3.4.1) (2026-08-15)


### Bug Fixes

* server keep-alive must outlive the LB idle timeout (sporadic 502s) ([049f6df](https://github.com/proteinjs/server/commit/049f6dfc88d8a1725162e5d44b36b01d0f25d8b4))





# [3.4.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.3.1...@proteinjs/server@3.4.0) (2026-08-14)


### Bug Fixes

* maximum-scale=1 in the viewport meta — iOS auto-zoom on sub-16px input focus left the page zoomed and pannable ([5cef4bb](https://github.com/proteinjs/server/commit/5cef4bbdc633d147ea06385b816fc79115dda708))


### Features

* mobile meta tags in the react app shell ([1baa8e1](https://github.com/proteinjs/server/commit/1baa8e10028e5ca71e8b7e6098e29e0207e523bc))





## [3.3.1](https://github.com/proteinjs/server/compare/@proteinjs/server@3.3.0...@proteinjs/server@3.3.1) (2026-08-13)

**Note:** Version bump only for package @proteinjs/server





# [3.3.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.2.1...@proteinjs/server@3.3.0) (2026-08-12)


### Features

* graceful shutdown — SIGTERM drains (readiness 503, bounded, exit 0) ([e98b8bc](https://github.com/proteinjs/server/commit/e98b8bc563d41f6b2cec9d1064c41d27859e98dd))





# [3.2.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.1.14...@proteinjs/server@3.2.0) (2026-08-11)


### Features

* re-export the socket.io namespace and socket types ([a6ed703](https://github.com/proteinjs/server/commit/a6ed703c273b311c61c95bbf9ae3fc934364fbad))





## [3.1.14](https://github.com/proteinjs/server/compare/@proteinjs/server@3.1.13...@proteinjs/server@3.1.14) (2026-08-05)


### Bug Fixes

* HMR slot hygiene — +100 port scheme and visibility-gated connections ([8409a69](https://github.com/proteinjs/server/commit/8409a693aac3dfed5e2ddf7f024ff717f4affd35))





## [3.1.13](https://github.com/proteinjs/server/compare/@proteinjs/server@3.1.12...@proteinjs/server@3.1.13) (2026-08-05)


### Bug Fixes

* HMR event stream serves from its own origin — dev tabs no longer exhaust the app origin's connection pool ([128bf23](https://github.com/proteinjs/server/commit/128bf2370c6840acc15a94c3f8a2891b05c920df))





## [3.1.10](https://github.com/proteinjs/server/compare/@proteinjs/server@3.1.9...@proteinjs/server@3.1.10) (2026-07-21)

**Note:** Version bump only for package @proteinjs/server





## [3.1.9](https://github.com/proteinjs/server/compare/@proteinjs/server@3.1.8...@proteinjs/server@3.1.9) (2026-07-21)


### Bug Fixes

* listen() must stay in the seeded boot async context — gate only the ready LOG on the first compile ([7eb9b2e](https://github.com/proteinjs/server/commit/7eb9b2e3a032098dfdda0558dcb0070b360102f8))





## [3.1.8](https://github.com/proteinjs/server/compare/@proteinjs/server@3.1.7...@proteinjs/server@3.1.8) (2026-07-13)


### Bug Fixes

* dev server bundle freshness — gate listen() on first compile, log compile hashes, expose /dev/build-info + ?v= script-tag stamps ([613da1c](https://github.com/proteinjs/server/commit/613da1c86b9901696ac4384784cd4a7b46bb1f9b))





## [3.1.7](https://github.com/proteinjs/server/compare/@proteinjs/server@3.1.6...@proteinjs/server@3.1.7) (2026-07-10)

**Note:** Version bump only for package @proteinjs/server





## [3.1.6](https://github.com/proteinjs/server/compare/@proteinjs/server@3.1.5...@proteinjs/server@3.1.6) (2026-07-02)


### Bug Fixes

* serve dev bundles with Cache-Control no-cache ([803a5c6](https://github.com/proteinjs/server/commit/803a5c6ae132389e494ffdef66fef413ef1d6a7f))





# [3.1.0](https://github.com/proteinjs/server/compare/@proteinjs/server@3.0.2...@proteinjs/server@3.1.0) (2026-03-06)


### Features

* server now accepts (and prioritizes) a `SERVER_PORT` env var. ([735695b](https://github.com/proteinjs/server/commit/735695b9e4473724921eb7ddbd5ed889d03f0fb8))





## [3.0.1](https://github.com/proteinjs/server/compare/@proteinjs/server@3.0.0...@proteinjs/server@3.0.1) (2025-11-16)


### Bug Fixes

* `startServer` should resolve all dependencies used in webpack hot client builds to the consuming ui package's node_modules. Was grabbing some (ie. webpack-hot-middleware) from the consuming server package. ([e128e83](https://github.com/proteinjs/server/commit/e128e83e6cb8c57bf972ef86c41805b8ab852a56))





# [3.0.0](https://github.com/proteinjs/server/compare/@proteinjs/server@2.1.10...@proteinjs/server@3.0.0) (2025-11-16)


* feat!: Server now constructs hot client builds entirely from the consumer's webpack config and node_modules. ([bf9a7dd](https://github.com/proteinjs/server/commit/bf9a7dddbbfa2d0f3b9ad6b4a54fb706dd0dab2b))


### BREAKING CHANGES

* Added required `ServerConfig.hotClientBuilds.webpackConfigPath` prop to enable hot client builds.





## [2.1.10](https://github.com/proteinjs/server/compare/@proteinjs/server@2.1.9...@proteinjs/server@2.1.10) (2025-11-15)


### Bug Fixes

* Add `vm-browserify` ([be37a17](https://github.com/proteinjs/server/commit/be37a17e17b730dd8915d93e1b9c679894744d69))





## [2.1.7](https://github.com/proteinjs/server/compare/@proteinjs/server@2.1.6...@proteinjs/server@2.1.7) (2025-08-13)

**Note:** Version bump only for package @proteinjs/server





## [2.1.6](https://github.com/proteinjs/server/compare/@proteinjs/server@2.1.5...@proteinjs/server@2.1.6) (2025-06-04)


### Bug Fixes

* Alias `node:process`, `node:path`, `node:url` in hot builds ([047e6c6](https://github.com/proteinjs/server/commit/047e6c6d043687513467eccb38d8bbefbddfd3b5))





## [2.1.1](https://github.com/proteinjs/server/compare/@proteinjs/server@2.1.0...@proteinjs/server@2.1.1) (2024-10-19)


### Bug Fixes

* add new dependencies for react router ([9d850a8](https://github.com/proteinjs/server/commit/9d850a892eb27fc42335a26cc57513255971e8ac))





# [2.1.0](https://github.com/proteinjs/server/compare/@proteinjs/server@2.0.1...@proteinjs/server@2.1.0) (2024-09-07)


### Features

* added `SocketIOServerRepo.getSocketIOServerIfExists` so the app can choose where and how it handles errors. useful for automated testing when you don't want events to send, but don't want errors to be thrown. ([861d092](https://github.com/proteinjs/server/commit/861d092011d17ddb4f8a8246c57ef2cec99966ac))





## [2.0.1](https://github.com/proteinjs/server/compare/@proteinjs/server@2.0.0...@proteinjs/server@2.0.1) (2024-08-31)


### Bug Fixes

* `DefaultSocketIOServerFactory.createSocketIOServer` and `SocketIOServerRepo.createSocketIOServer` to return a Promise ([19d947e](https://github.com/proteinjs/server/commit/19d947eef68d0957d8db1117d958acef05a42874))





# [2.0.0](https://github.com/proteinjs/server/compare/@proteinjs/server@1.8.2...@proteinjs/server@2.0.0) (2024-08-30)


### Features

* added `SocketIOServerRepo` to get access to the socket.io server. It enables the socket.io server to be provided by the app's server via `@proteinjs/event/DefaultSocketIOServerFactory`. ([88613af](https://github.com/proteinjs/server/commit/88613af3b8f149675f4b1547f5bbbd9e262e0c0b))


### BREAKING CHANGES

* we used to initialize the socket.io server in `startServer` and export as a const.





## [1.8.2](https://github.com/proteinjs/server/compare/@proteinjs/server@1.8.1...@proteinjs/server@1.8.2) (2024-08-28)


### Bug Fixes

* stripping down socketio `connection_error` logging some more ([e4f29ee](https://github.com/proteinjs/server/commit/e4f29ee14b293474ae57e189e29dae452ad87a03))





# [1.8.0](https://github.com/proteinjs/server/compare/@proteinjs/server@1.7.2...@proteinjs/server@1.8.0) (2024-08-26)


### Features

* add static options to server config ([d00ef75](https://github.com/proteinjs/server/commit/d00ef753af82cdca466d6bf8b273633283a7a20a))





## [1.7.2](https://github.com/proteinjs/server/compare/@proteinjs/server@1.7.1...@proteinjs/server@1.7.2) (2024-08-18)


### Bug Fixes

* use different file type for favicon ([2897442](https://github.com/proteinjs/server/commit/28974421fc89def80062f60b4a3f58bbedc0dda3))





# [1.7.0](https://github.com/proteinjs/server/compare/@proteinjs/server@1.6.1...@proteinjs/server@1.7.0) (2024-08-16)


### Features

* added `Request` to track request metadata in an async_hook ([c87cb0a](https://github.com/proteinjs/server/commit/c87cb0aaf1da85f36ca560e8e2c5e062bb98bf1c))





# [1.6.0](https://github.com/proteinjs/server/compare/@proteinjs/server@1.5.3...@proteinjs/server@1.6.0) (2024-08-02)


### Features

* added `StartupTask` ([d66616a](https://github.com/proteinjs/server/commit/d66616a2696c001c8ebef6828d319af6aeba245c))





## [1.5.2](https://github.com/proteinjs/server/compare/@proteinjs/server@1.5.1...@proteinjs/server@1.5.2) (2024-07-28)


### Bug Fixes

* no longer compress responses by default; compression should be handled explicitly within services/routes when needed. ([a33f5fb](https://github.com/proteinjs/server/commit/a33f5fb537943424f71072cf5f93d1edaa2c610c))





# [1.5.0](https://github.com/proteinjs/server/compare/@proteinjs/server@1.4.5...@proteinjs/server@1.5.0) (2024-07-20)


### Features

* added support for Socket.IO ([77c29a4](https://github.com/proteinjs/server/commit/77c29a4ddfd190f50ee38a0f80e118700eb417e0))





# [1.4.0](https://github.com/proteinjs/server/compare/@proteinjs/server@1.3.7...@proteinjs/server@1.4.0) (2024-07-06)


### Features

* resolve path for node modules react query ([70a75b2](https://github.com/proteinjs/server/commit/70a75b22130c5a81b120856006435461690748de))





## [1.3.4](https://github.com/proteinjs/server/compare/@proteinjs/server@1.3.3...@proteinjs/server@1.3.4) (2024-06-26)


### Bug Fixes

* add shim for `path` in webpack.config for hot builds ([1a0ec62](https://github.com/proteinjs/server/commit/1a0ec62c2bfb235979f251da851ca24908c916bd))





# [1.3.0](https://github.com/proteinjs/server/compare/@proteinjs/server@1.2.6...@proteinjs/server@1.3.0) (2024-06-15)


### Features

* add css loader to webpack.config used in hot builds ([37ae9bd](https://github.com/proteinjs/server/commit/37ae9bdc99602b59aed8544cf7f3eb68cd3d29cd))





## [1.2.4](https://github.com/proteinjs/server/compare/@proteinjs/server@1.2.3...@proteinjs/server@1.2.4) (2024-05-25)

**Note:** Version bump only for package @proteinjs/server





## [1.2.2](https://github.com/proteinjs/server/compare/@proteinjs/server@1.2.1...@proteinjs/server@1.2.2) (2024-05-18)


### Bug Fixes

* global getDataByKey using wrong object to get cache ([31d9c2a](https://github.com/proteinjs/server/commit/31d9c2ae4ffa6d4b12559a091e52c68482d3d4c6))





# [1.2.0](https://github.com/proteinjs/server/compare/@proteinjs/server@1.1.8...@proteinjs/server@1.2.0) (2024-05-18)


### Features

* create global data storage and cache ([52725b5](https://github.com/proteinjs/server/commit/52725b52820ae51022ef5a8132e44104e63193a9))





## [1.1.6](https://github.com/proteinjs/server/compare/@proteinjs/server@1.1.5...@proteinjs/server@1.1.6) (2024-05-16)


### Bug Fixes

* `reactApp` adds hot client build bundle names explicitly as script tags when hot client builds are enabled ([a585f90](https://github.com/proteinjs/server/commit/a585f9040587dae550c76c24827dfefc4af55127))





## [1.1.4](https://github.com/proteinjs/server/compare/@proteinjs/server@1.1.3...@proteinjs/server@1.1.4) (2024-05-10)


### Bug Fixes

* add .md file type to lint ignore files ([38899a8](https://github.com/proteinjs/server/commit/38899a83c80b3d6dc61049dc48916168985acf87))





## [1.1.3](https://github.com/proteinjs/server/compare/@proteinjs/server@1.1.2...@proteinjs/server@1.1.3) (2024-05-10)


### Bug Fixes

* add linting and lint all files ([2b4e1e6](https://github.com/proteinjs/server/commit/2b4e1e6332e16328c3a3d3c846def74f819bbf39))





# [1.1.0](https://github.com/proteinjs/server/compare/@proteinjs/server@1.0.17...@proteinjs/server@1.1.0) (2024-05-06)

### Features

- `ServerConfig` now accepts a bundles directory instead of bundle paths (deprecated) so the server can support dynamic bundle names (ie. when you generate a hash as part of the bundle name for cache busting) ([f3d7cef](https://github.com/proteinjs/server/commit/f3d7cefd58cb0b220470e886e161fbc028ca2df9))

## [1.0.11](https://github.com/proteinjs/server/compare/@proteinjs/server@1.0.10...@proteinjs/server@1.0.11) (2024-04-24)

### Bug Fixes

- `ServerConfig` now requires a node_modules path to use hot client builds ([d0d14bd](https://github.com/proteinjs/server/commit/d0d14bda27e391ddb6493c714f5cf5220c1976fc))

## [1.0.9](https://github.com/proteinjs/server/compare/@proteinjs/server@1.0.8...@proteinjs/server@1.0.9) (2024-04-20)

**Note:** Version bump only for package @proteinjs/server

## [1.0.8](https://github.com/proteinjs/server/compare/@proteinjs/server@1.0.7...@proteinjs/server@1.0.8) (2024-04-19)

**Note:** Version bump only for package @proteinjs/server

## [1.0.7](https://github.com/brentbahry/server/compare/@proteinjs/server@1.0.6...@proteinjs/server@1.0.7) (2024-04-19)

### Bug Fixes

- fixed server version ([dcea65a](https://github.com/brentbahry/server/commit/dcea65a231c894ff7872f48b9b6d36b44d28b72e))

## [1.0.6](https://github.com/brentbahry/server/compare/@proteinjs/server@1.0.5...@proteinjs/server@1.0.6) (2024-04-19)

**Note:** Version bump only for package @proteinjs/server

## [1.0.5](https://github.com/brentbahry/server/compare/@proteinjs/server@1.0.4...@proteinjs/server@1.0.5) (2024-04-19)

**Note:** Version bump only for package @proteinjs/server

## [1.0.4](https://github.com/brentbahry/server/compare/@proteinjs/server@1.0.3...@proteinjs/server@1.0.4) (2024-04-19)

**Note:** Version bump only for package @proteinjs/server

## [1.0.3](https://github.com/brentbahry/server/compare/@proteinjs/server@1.0.2...@proteinjs/server@1.0.3) (2024-04-19)

**Note:** Version bump only for package @proteinjs/server

## [1.0.2](https://github.com/brentbahry/server/compare/@proteinjs/server@1.0.1...@proteinjs/server@1.0.2) (2024-04-19)

### Bug Fixes

- [server] added dep (was devDep) @pmmmwh/react-refresh-webpack-plugin ([49479d1](https://github.com/brentbahry/server/commit/49479d1b23e0d767bb0d00731002a2bf77ede892))

## 1.0.1 (2024-04-19)

**Note:** Version bump only for package @proteinjs/server
