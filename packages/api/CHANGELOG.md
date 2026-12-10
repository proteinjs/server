# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [3.7.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.6.0...@proteinjs/server-api@3.7.0) (2026-12-10)


### Features

* **server:** every response carries its security headers from one owner on the http server itself — the socket transport's answers and the WebSocket upgrade included; the https redirect names the declared origin ([720f8ae](https://github.com/brentbahry/server/commit/720f8ae7a9363b02ead55e7d306708fe7199bb42))





# [3.6.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.5.0...@proteinjs/server-api@3.6.0) (2026-10-10)


### Features

* **server:** a declared bundles URL — the page names its bundles there in CORS mode and the server redirects its own bundles path to it ([2ea9eb2](https://github.com/brentbahry/server/commit/2ea9eb2164ce71ba9802e6c0c9803927617ff444))





# [3.5.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.4.0...@proteinjs/server-api@3.5.0) (2026-09-29)


### Features

* **server:** the socket transport's message limit is declared, not inherited ([4cdaca0](https://github.com/brentbahry/server/commit/4cdaca024bf62ef03c54ee9ed7df7a81c1c43ba1))





# [3.4.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.3.0...@proteinjs/server-api@3.4.0) (2026-09-25)


### Features

* a route declares rawBody and receives the request body's exact bytes beside the parsed body ([f49957c](https://github.com/brentbahry/server/commit/f49957c31fe703cd24efa3a7d3f2a3cee6ce6b23))
* **server:** a handshake refused for want of a session carries the NO_SESSION code ([14a1f0e](https://github.com/brentbahry/server/commit/14a1f0e619304b032dd0ea6e643c4155f8614a62))





# [3.3.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.2.0...@proteinjs/server-api@3.3.0) (2026-09-17)


### Features

* **server-api:** server-rendered head tags — a ServerRenderedHeadTag loadable rendered into the page's <head> ([816b92e](https://github.com/brentbahry/server/commit/816b92ee1595681db1a9e92a364e0997e82081ad))





# [3.2.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.1.2...@proteinjs/server-api@3.2.0) (2026-09-10)


### Features

* **server:** GracefulShutdown holds — the SIGTERM drain waits for work no connection represents (a detached chat turn), bounded by shutdown.turnDrainMs ([b534d68](https://github.com/brentbahry/server/commit/b534d68ab14f925a686cb338466ebabd4b40ef75))





## [3.1.2](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.1.1...@proteinjs/server-api@3.1.2) (2026-08-27)


### Bug Fixes

* a request always seeds its OWN session context — kills the keep-alive session-bag bleed ([24f84e3](https://github.com/brentbahry/server/commit/24f84e38cdc4317e5e2c5ef819ed8d58289cfc5b))





## [3.1.1](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.1.0...@proteinjs/server-api@3.1.1) (2026-08-13)

**Note:** Version bump only for package @proteinjs/server-api





# [3.1.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.0.11...@proteinjs/server-api@3.1.0) (2026-08-12)


### Features

* graceful shutdown — SIGTERM drains (readiness 503, bounded, exit 0) ([e98b8bc](https://github.com/brentbahry/server/commit/e98b8bc563d41f6b2cec9d1064c41d27859e98dd))





## [3.0.8](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.0.7...@proteinjs/server-api@3.0.8) (2026-07-21)


### Bug Fixes

* session/global data storage lookup honors priority so test storages deterministically win ([e157e53](https://github.com/brentbahry/server/commit/e157e530846f60cfd53c6dca4ad04e2fce31cbd1))





## [3.0.7](https://github.com/brentbahry/server/compare/@proteinjs/server-api@3.0.6...@proteinjs/server-api@3.0.7) (2026-07-10)

**Note:** Version bump only for package @proteinjs/server-api





# [3.0.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@2.0.2...@proteinjs/server-api@3.0.0) (2025-11-16)


* feat!: Server now constructs hot client builds entirely from the consumer's webpack config and node_modules. ([bf9a7dd](https://github.com/brentbahry/server/commit/bf9a7dddbbfa2d0f3b9ad6b4a54fb706dd0dab2b))


### BREAKING CHANGES

* Added required `ServerConfig.hotClientBuilds.webpackConfigPath` prop to enable hot client builds.





# [2.0.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.5.4...@proteinjs/server-api@2.0.0) (2025-08-13)


* feat!: Moved `FeatureFlag` into `@proteinjs/feature-flag-*` packages. ([d778c19](https://github.com/brentbahry/server/commit/d778c1917e978572ed64e20a7d757970ba80ca1b))


### BREAKING CHANGES

* Removed legacy `FeatureFlag` API.





# [1.5.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.4.3...@proteinjs/server-api@1.5.0) (2024-08-26)


### Features

* add static options to server config ([d00ef75](https://github.com/brentbahry/server/commit/d00ef753af82cdca466d6bf8b273633283a7a20a))





## [1.4.2](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.4.1...@proteinjs/server-api@1.4.2) (2024-08-16)

**Note:** Version bump only for package @proteinjs/server-api





# [1.4.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.3.5...@proteinjs/server-api@1.4.0) (2024-08-02)


### Features

* added `StartupTask` ([d66616a](https://github.com/brentbahry/server/commit/d66616a2696c001c8ebef6828d319af6aeba245c))





## [1.3.5](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.3.4...@proteinjs/server-api@1.3.5) (2024-07-20)

**Note:** Version bump only for package @proteinjs/server-api





## [1.3.2](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.3.1...@proteinjs/server-api@1.3.2) (2024-07-06)

**Note:** Version bump only for package @proteinjs/server-api





# [1.3.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.2.1...@proteinjs/server-api@1.3.0) (2024-05-25)


### Features

* add feature flag abstract class ([addc243](https://github.com/brentbahry/server/commit/addc243c5f0ea4b3191f5af609cf7b34a6a9f2d6))





## [1.2.1](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.2.0...@proteinjs/server-api@1.2.1) (2024-05-18)


### Bug Fixes

* global getDataByKey using wrong object to get cache ([31d9c2a](https://github.com/brentbahry/server/commit/31d9c2ae4ffa6d4b12559a091e52c68482d3d4c6))





# [1.2.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.1.5...@proteinjs/server-api@1.2.0) (2024-05-18)


### Features

* create global data storage and cache ([52725b5](https://github.com/brentbahry/server/commit/52725b52820ae51022ef5a8132e44104e63193a9))





## [1.1.5](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.1.4...@proteinjs/server-api@1.1.5) (2024-05-16)

**Note:** Version bump only for package @proteinjs/server-api





## [1.1.3](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.1.2...@proteinjs/server-api@1.1.3) (2024-05-10)


### Bug Fixes

* add .md file type to lint ignore files ([38899a8](https://github.com/brentbahry/server/commit/38899a83c80b3d6dc61049dc48916168985acf87))





## [1.1.2](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.1.1...@proteinjs/server-api@1.1.2) (2024-05-10)


### Bug Fixes

* add linting and lint all files ([2b4e1e6](https://github.com/brentbahry/server/commit/2b4e1e6332e16328c3a3d3c846def74f819bbf39))





# [1.1.0](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.0.8...@proteinjs/server-api@1.1.0) (2024-05-06)

### Features

- `ServerConfig` now accepts a bundles directory instead of bundle paths (deprecated) so the server can support dynamic bundle names (ie. when you generate a hash as part of the bundle name for cache busting) ([f3d7cef](https://github.com/brentbahry/server/commit/f3d7cefd58cb0b220470e886e161fbc028ca2df9))

## [1.0.5](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.0.4...@proteinjs/server-api@1.0.5) (2024-04-24)

### Bug Fixes

- `ServerConfig` now requires a node_modules path to use hot client builds ([d0d14bd](https://github.com/brentbahry/server/commit/d0d14bda27e391ddb6493c714f5cf5220c1976fc))

## [1.0.2](https://github.com/brentbahry/server/compare/@proteinjs/server-api@1.0.1...@proteinjs/server-api@1.0.2) (2024-04-19)

**Note:** Version bump only for package @proteinjs/server-api

## 1.0.1 (2024-04-19)

**Note:** Version bump only for package @proteinjs/server-api
