# Changelog

## [0.4.1](https://github.com/atlowChemi/vite-svg-2-webfont/compare/webfont-browser-generator-v0.4.0...webfont-browser-generator-v0.4.1) (2027-01-02)

### Patch Changes

- Fix dependency automation permissions, adopt existing Renovate pull requests and the dashboard, and report failed runs in CI.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Allow dependency automation to read vulnerability alerts and resolve the prepared Cargo path patch during lockfile updates.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Use same-repository pull request edit events to trigger dependency automation.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Update dependencies and tooling.

- Generate dependency release intents with formatting that passes repository checks.

- Run dependency updates with the repository automation app and generate patch release intents.

## [0.4.0](https://github.com/atlowChemi/vite-svg-2-webfont/compare/webfont-browser-generator-v0.3.0...webfont-browser-generator-v0.4.0) (2026-11-18)


### Features

* **ci:** add dormant native pnpm task graph ([#659](https://github.com/atlowChemi/vite-svg-2-webfont/issues/659)) ([a6418b9](https://github.com/atlowChemi/vite-svg-2-webfont/commit/a6418b90cd1dc16c9400da21933b69731a236cb3))
* **ci:** add Rust filesystem cache auditor ([#660](https://github.com/atlowChemi/vite-svg-2-webfont/issues/660)) ([95bb3b2](https://github.com/atlowChemi/vite-svg-2-webfont/commit/95bb3b236c4ca85e03499d89aebeb47050da5934))
* **ci:** enable validated native pnpm task caches ([#661](https://github.com/atlowChemi/vite-svg-2-webfont/issues/661)) ([84ea6cf](https://github.com/atlowChemi/vite-svg-2-webfont/commit/84ea6cf5452fe5c9552dc88b38b8b91fb1b2c3ce))

## [0.3.0](https://github.com/atlowChemi/vite-svg-2-webfont/compare/webfont-browser-generator-v0.2.0...webfont-browser-generator-v0.3.0) (2026-11-13)

### Features

- **webfont-browser:** reuse one worker across results and warm the playground ([#678](https://github.com/atlowChemi/vite-svg-2-webfont/issues/678)) ([f0733d6](https://github.com/atlowChemi/vite-svg-2-webfont/commit/f0733d6ebea26cf4dba8be61bf1b1b55ab20b555))

### Bug Fixes

- **deps:** update rust-wasm-bindgen monorepo ([#704](https://github.com/atlowChemi/vite-svg-2-webfont/issues/704)) ([3926c5e](https://github.com/atlowChemi/vite-svg-2-webfont/commit/3926c5e29732bcb2280efe22b56f2d43d5a83f31))
- **docs:** serve the docs site from fonte.atlow.dev ([#663](https://github.com/atlowChemi/vite-svg-2-webfont/issues/663)) ([3e565f0](https://github.com/atlowChemi/vite-svg-2-webfont/commit/3e565f04c8f49c3879e6eebb39916276c36c2c1e))
- **webfont-browser:** regenerate bindings for wasm-bindgen 0.2.130 ([#710](https://github.com/atlowChemi/vite-svg-2-webfont/issues/710)) ([1a7a7e6](https://github.com/atlowChemi/vite-svg-2-webfont/commit/1a7a7e67b3a49b90c2829ac0ed1af024befd68e8))

## [0.2.0](https://github.com/atlowChemi/vite-svg-2-webfont/compare/webfont-browser-generator-v0.1.0...webfont-browser-generator-v0.2.0) (2026-10-28)

### Features

- **webfont-browser:** expose TypeScript metadata and playground output ([#641](https://github.com/atlowChemi/vite-svg-2-webfont/issues/641)) ([4a8d8b2](https://github.com/atlowChemi/vite-svg-2-webfont/commit/4a8d8b2af61bd1ea6b5df4dc8b537133091b5612))
- **webfont-generator:** add fixed TypeScript output to the engine and CLI ([#640](https://github.com/atlowChemi/vite-svg-2-webfont/issues/640)) ([689530e](https://github.com/atlowChemi/vite-svg-2-webfont/commit/689530ed524f083e9303d0b84f43a42d718a4771))
- **webfont-generator:** cache color glyphs ([#618](https://github.com/atlowChemi/vite-svg-2-webfont/issues/618)) ([565d9f1](https://github.com/atlowChemi/vite-svg-2-webfont/commit/565d9f159a34c6461afb9f4dedd13a95ce1fb3c9))
- **webfont-generator:** cache variant families ([#614](https://github.com/atlowChemi/vite-svg-2-webfont/issues/614)) ([8b813a2](https://github.com/atlowChemi/vite-svg-2-webfont/commit/8b813a2dca51ed78df1be9d4c13c0d72d09f6504))
- **webfont-generator:** reuse cache bytes in in-memory and browser generation ([#612](https://github.com/atlowChemi/vite-svg-2-webfont/issues/612)) ([327b1a8](https://github.com/atlowChemi/vite-svg-2-webfont/commit/327b1a86a3a719e73063ad23b6354528c4f0de13))

## 0.1.0 (2026-10-18)

### Features

- **webfont-generator:** add browser WASM generator ([#568](https://github.com/atlowChemi/vite-svg-2-webfont/issues/568)) ([50450c6](https://github.com/atlowChemi/vite-svg-2-webfont/commit/50450c69d8b2d261ebeaa7e0e3eac59354d59772))
- **webfont-generator:** add incremental source helpers ([#573](https://github.com/atlowChemi/vite-svg-2-webfont/issues/573)) ([040e808](https://github.com/atlowChemi/vite-svg-2-webfont/commit/040e8084e5cb54d72c1ea02a6699d57991a45ae7))
- **webfont-generator:** add named color slots for theme palettes ([#591](https://github.com/atlowChemi/vite-svg-2-webfont/issues/591)) ([75faee6](https://github.com/atlowChemi/vite-svg-2-webfont/commit/75faee6a178614f4c7e3710a36ab736064894934))

### Bug Fixes

- **deps:** update rust-wasm-bindgen monorepo ([#571](https://github.com/atlowChemi/vite-svg-2-webfont/issues/571)) ([58d8635](https://github.com/atlowChemi/vite-svg-2-webfont/commit/58d8635d20cd363929b79b0a11441c5b8a33eba5))
