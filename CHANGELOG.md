# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [0.5.14](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.13...v0.5.14) (2026-12-31)


### Bug Fixes

* **syntax:** highlight interpolations in Nix paths ([#554](https://github.com/nix-community/vscode-nix-ide/issues/554)) ([efc8f0c](https://github.com/nix-community/vscode-nix-ide/commit/efc8f0c5a3908d6cf20154aa7eb8a6894da8d088))

### [0.5.13](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.12...v0.5.13) (2026-07-24)


### Bug Fixes

* linter errors ([ca59674](https://github.com/nix-community/vscode-nix-ide/commit/ca596749efa44a769a588acbccade7d058ae9cc3))
* regression caused by client update ([5048d72](https://github.com/nix-community/vscode-nix-ide/commit/5048d72705afae8ed54c04f1e9f2172d2f437330)), closes [#545](https://github.com/nix-community/vscode-nix-ide/issues/545)
* remove angle brackets from language configuration brackets list ([#544](https://github.com/nix-community/vscode-nix-ide/issues/544)) ([a17c266](https://github.com/nix-community/vscode-nix-ide/commit/a17c266c354facf13be7036775482a4ce0f94773))

### [0.5.12](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.11...v0.5.12) (2026-07-22)

### [0.5.11](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.10...v0.5.11) (2026-07-21)


### Bug Fixes

* formatter {file} stripping ([#542](https://github.com/nix-community/vscode-nix-ide/issues/542)) ([1a322da](https://github.com/nix-community/vscode-nix-ide/commit/1a322dadd90d5c98a5c1d9290e8a8ad8c4d296a5))
* preserve extension context when restarting language server ([#541](https://github.com/nix-community/vscode-nix-ide/issues/541)) ([66b62cc](https://github.com/nix-community/vscode-nix-ide/commit/66b62cc11d7bb2335c2ceae7fc6057c4accbf0aa))

### [0.5.10](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.9...v0.5.10) (2026-07-14)


### Bug Fixes

* reinit of same diagnostic collection twice in case of server-restart command ([f03c82c](https://github.com/nix-community/vscode-nix-ide/commit/f03c82caf7c6d59f0965585a4bcc88a261863b62))

### [0.5.9](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.8...v0.5.9) (2026-05-14)


### Bug Fixes

* do not attempt to find nixd unless configured ([0ef06e3](https://github.com/nix-community/vscode-nix-ide/commit/0ef06e3374caa2ff5f4a1d5b929ddf70ecf6b0ac)), closes [#529](https://github.com/nix-community/vscode-nix-ide/issues/529)

### [0.5.8](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.7...v0.5.8) (2026-05-12)

### [0.5.7](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.6...v0.5.7) (2026-05-12)

### [0.5.6](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.5...v0.5.6) (2026-05-11)


### Bug Fixes

* array concatenation ([#526](https://github.com/nix-community/vscode-nix-ide/issues/526)) ([a23e198](https://github.com/nix-community/vscode-nix-ide/commit/a23e1987d7cbbdb63a7799f0201e139786a3ee00))

### [0.5.5](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.4...v0.5.5) (2025-12-27)


### Bug Fixes

* restore display name to fix conflict ([36d0e50](https://github.com/nix-community/vscode-nix-ide/commit/36d0e501ccc8563c88f2df94bd01ce2211735952))

### [0.5.4](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.3...v0.5.4) (2025-12-27)

### [0.5.3](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.2...v0.5.3) (2025-12-27)

### [0.5.2](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.1...v0.5.2) (2025-12-27)

### [0.5.1](https://github.com/nix-community/vscode-nix-ide/compare/v0.5.0...v0.5.1) (2025-11-08)


### Features

* commit generated syntax to repo ([effbf34](https://github.com/nix-community/vscode-nix-ide/commit/effbf3494a43250a537834805b305793994b9ca8)), closes [#512](https://github.com/nix-community/vscode-nix-ide/issues/512)
* warn if nis-instantiate is not available in PATH ([28e38ab](https://github.com/nix-community/vscode-nix-ide/commit/28e38ab1c9377016f0669e06d1f1866d6c4a7502))

## [0.5.0](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.24...v0.5.0) (2025-10-10)


### ⚠ BREAKING CHANGES

* remove special highlight of comment remarks like todo/fixme

### Features

* allow "serverPath" to be a list of arguments ([#509](https://github.com/nix-community/vscode-nix-ide/issues/509)) ([6a1835a](https://github.com/nix-community/vscode-nix-ide/commit/6a1835a5b5c85b1d9de4fbf2480b315095a19a30))
* **manifest:** provide `flake.lock` format ([#507](https://github.com/nix-community/vscode-nix-ide/issues/507)) ([79876a0](https://github.com/nix-community/vscode-nix-ide/commit/79876a0fa762968a9816235f0bcf88c91a7640dd))


### Bug Fixes

* **syntax:** syntax highlighting issue with colon after interpolation in nested attrset ([aa8a59d](https://github.com/nix-community/vscode-nix-ide/commit/aa8a59d845efa5bbe69713dfddadd345611e632b)), closes [#355](https://github.com/nix-community/vscode-nix-ide/issues/355)


* remove special highlight of comment remarks like todo/fixme ([fe0a576](https://github.com/nix-community/vscode-nix-ide/commit/fe0a5763cbe937ffcb00846b053b9928fc919f7e)), closes [#476](https://github.com/nix-community/vscode-nix-ide/issues/476)

### [0.4.24](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.23...v0.4.24) (2025-09-29)


### Features

* set explorer.fileNesting for flake.lock ([#498](https://github.com/nix-community/vscode-nix-ide/issues/498)) ([05b33f2](https://github.com/nix-community/vscode-nix-ide/commit/05b33f2c4c8ca266b02b99fa2771810c7393e649))


### Bug Fixes

* vscode debug launch ([#500](https://github.com/nix-community/vscode-nix-ide/issues/500)) ([620cb85](https://github.com/nix-community/vscode-nix-ide/commit/620cb855221e4f310dc8e470ac366139ad243e1c))

### [0.4.23](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.22...v0.4.23) (2025-09-16)


### Bug Fixes

* nix file icon off center in VS code ([#495](https://github.com/nix-community/vscode-nix-ide/issues/495)) ([fc62423](https://github.com/nix-community/vscode-nix-ide/commit/fc62423d9f8f92dace4b6e70b0d83b9f0e728131))

### [0.4.22](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.21...v0.4.22) (2025-06-29)


### Features

* add backticks to surroundingPairs ([#491](https://github.com/nix-community/vscode-nix-ide/issues/491)) ([b8744ab](https://github.com/nix-community/vscode-nix-ide/commit/b8744ab40ca31a2012a9238d063a3d4bacfbde7c))

### [0.4.21](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.20...v0.4.21) (2025-06-20)

### [0.4.20](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.19...v0.4.20) (2025-06-20)

### [0.4.19](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.18...v0.4.19) (2025-06-20)


### Features

* add semantic token default scopes for nil ([#487](https://github.com/nix-community/vscode-nix-ide/issues/487)) ([48d4934](https://github.com/nix-community/vscode-nix-ide/commit/48d493465c67890a035090ea861548a49f6108dd))

### [0.4.18](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.17...v0.4.18) (2025-05-19)


### Bug Fixes

* add auto-indent for multi-line strings ([#480](https://github.com/nix-community/vscode-nix-ide/issues/480)) ([1ff3ff0](https://github.com/nix-community/vscode-nix-ide/commit/1ff3ff0a6c769bffba1308731fb81dbe81a39378))

### [0.4.17](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.16...v0.4.17) (2025-05-19)


### Features

* auto-indent on pressed enter ([#477](https://github.com/nix-community/vscode-nix-ide/issues/477)) ([0c49e90](https://github.com/nix-community/vscode-nix-ide/commit/0c49e907c5537d04adde8e25e94f514adeca20d8))


### Bug Fixes

* clarify descriptions of formatter settings ([#478](https://github.com/nix-community/vscode-nix-ide/issues/478)) ([4afa347](https://github.com/nix-community/vscode-nix-ide/commit/4afa3478570787c1e30cc7bea90543173be7fa21))
* shell.nix with bun instead of yarn (fixes [#473](https://github.com/nix-community/vscode-nix-ide/issues/473)) ([#474](https://github.com/nix-community/vscode-nix-ide/issues/474)) ([62b6e93](https://github.com/nix-community/vscode-nix-ide/commit/62b6e939ddac903a65273d2fc926619a724c86c8))

### [0.4.16](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.15...v0.4.16) (2025-03-18)

### [0.4.15](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.14...v0.4.15) (2025-03-18)

### [0.4.14](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.13...v0.4.14) (2025-03-18)

### [0.4.13](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.12...v0.4.13) (2025-03-18)


### Bug Fixes

* issue warning on missing `nil`/`nixd` ([#465](https://github.com/nix-community/vscode-nix-ide/issues/465)) ([2cb1d94](https://github.com/nix-community/vscode-nix-ide/commit/2cb1d94f6738efced607e772e0ea5c77b9fc7701))

### [0.4.12](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.11...v0.4.12) (2025-02-02)


### Features

* add pipe operators ([#458](https://github.com/nix-community/vscode-nix-ide/issues/458)) ([ac1ed65](https://github.com/nix-community/vscode-nix-ide/commit/ac1ed65aa92655748200cd62bd54e5ca051781bc))

### [0.4.11](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.10...v0.4.11) (2025-01-26)


### Features

* add predefined formatters ([0352918](https://github.com/nix-community/vscode-nix-ide/commit/0352918d9a3dc14af18fd656e11e970c8efd0bf0))


### Bug Fixes

* build as cjs module ([1952078](https://github.com/nix-community/vscode-nix-ide/commit/1952078345ab0e2fedbde694a81c6e194d377545)), closes [#453](https://github.com/nix-community/vscode-nix-ide/issues/453)

### [0.4.10](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.9...v0.4.10) (2025-01-24)

### [0.4.9](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.8...v0.4.9) (2025-01-24)

### [0.4.8](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.7...v0.4.8) (2025-01-24)

### [0.4.7](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.6...v0.4.7) (2025-01-24)


### Bug Fixes

* automated release by PR ([d9d9070](https://github.com/nix-community/vscode-nix-ide/commit/d9d90704701145f350d6f6ed747d95f8dc33d301))

### [0.4.6](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.5...v0.4.6) (2025-01-24)

### [0.4.5](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.3...v0.4.5) (2025-01-24)

### [0.4.4](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.2...v0.4.4) (2025-01-24)


### Features

* do not package syntax *yml files ([ce091fb](https://github.com/nix-community/vscode-nix-ide/commit/ce091fbab288407dfa678dbba8f1b84ce2bfda38))
* replace esbuild with `bun build` ([20c7eb3](https://github.com/nix-community/vscode-nix-ide/commit/20c7eb3174a0d151abee22d9252dbd8ea4d65a54))
* use bun v1.2 text lockfiles ([da6fd4d](https://github.com/nix-community/vscode-nix-ide/commit/da6fd4dfb64b766bca9aaff70bf3cd9a2fb6a5b2))

### [0.4.3](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.2...v0.4.3) (2025-01-24)


### Features

* do not package syntax *yml files ([ce091fb](https://github.com/nix-community/vscode-nix-ide/commit/ce091fbab288407dfa678dbba8f1b84ce2bfda38))
* replace esbuild with `bun build` ([20c7eb3](https://github.com/nix-community/vscode-nix-ide/commit/20c7eb3174a0d151abee22d9252dbd8ea4d65a54))
* use bun v1.2 text lockfiles ([da6fd4d](https://github.com/nix-community/vscode-nix-ide/commit/da6fd4dfb64b766bca9aaff70bf3cd9a2fb6a5b2))

## [0.4.2](https://github.com/nix-community/vscode-nix-ide/compare/v0.4.1...v0.4.2) (2025-01-17)


### Features

* remove unused dependencies ([0a842f6](https://github.com/nix-community/vscode-nix-ide/commit/0a842f6687dedb1a7a1ac0fdfde06e390aab6042))

## [0.4.0](https://github.com/nix-community/vscode-nix-ide/compare/v0.3.7...v0.4.0) (2025-01-17)


### Features

* add grammar test ([018be88](https://github.com/nix-community/vscode-nix-ide/commit/018be88ba0d6d0104e9d57b9250bb36c84ea52ed))
* add initial integration test ([e25320f](https://github.com/nix-community/vscode-nix-ide/commit/e25320f9e6c2979d94b05c7ef09fd5380d74de71))
* add release-please action ([50b5921](https://github.com/nix-community/vscode-nix-ide/commit/50b59213beb401641d8ae17bcd4d6e4ef1e28815))


### Bug Fixes

* default to nixfmt formatter ([#441](https://github.com/nix-community/vscode-nix-ide/issues/441)) ([582c364](https://github.com/nix-community/vscode-nix-ide/commit/582c3642df2188c3096ac646c575e386ae04923e))

## [0.3.7](https://github.com/nix-community/vscode-nix-ide/compare/v0.3.6...v0.3.7) (2025-01-16)


### Bug Fixes

* biome linter fixes ([e5c15ed](https://github.com/nix-community/vscode-nix-ide/commit/e5c15edad557f08f69178d466a42201c753d4e6d))

## [0.3.6](https://github.com/nix-community/vscode-nix-ide/compare/v0.3.5...v0.3.6) (2024-09-20)


### Features

* delay activation ([#424](https://github.com/nix-community/vscode-nix-ide/issues/424)) ([7038804](https://github.com/nix-community/vscode-nix-ide/commit/7038804b9e06d04df254fc4b516363a53a7f063e))

### [0.3.5](https://github.com/nix-community/vscode-nix-ide/compare/v0.3.4...v0.3.5) (2024-09-13)


### Bug Fixes

* reload language server client on restart ([#420](https://github.com/nix-community/vscode-nix-ide/issues/420)) ([4c48cb0](https://github.com/nix-community/vscode-nix-ide/commit/4c48cb06cddf439f65d6ec066f41c6a6432ffa5a)), closes [#419](https://github.com/nix-community/vscode-nix-ide/issues/419)

### [0.3.4](https://github.com/nix-community/vscode-nix-ide/compare/v0.3.3...v0.3.4) (2024-09-10)


### Features

* add setting to suppress error notifications ([4913819](https://github.com/nix-community/vscode-nix-ide/commit/4913819384f2fe70e15ea7c814a739926a5d1280))

### [0.3.3](https://github.com/nix-community/vscode-nix-ide/compare/v0.3.2...v0.3.3) (2024-08-02)


### Bug Fixes

* vsce latest ([cecea30](https://github.com/nix-community/vscode-nix-ide/commit/cecea3041cfdb0aebc6c7e6c02dfeca193c360d6))

### [0.3.2](https://github.com/nix-community/vscode-nix-ide/compare/v0.3.1...v0.3.2) (2024-08-02)


### Features

* add restarting language server command ([#381](https://github.com/nix-community/vscode-nix-ide/issues/381)) ([c52dc29](https://github.com/nix-community/vscode-nix-ide/commit/c52dc292a7d3b356bc1a18d31f9df8395770d679))
* migrate eslint config ([5fd26eb](https://github.com/nix-community/vscode-nix-ide/commit/5fd26eb00f6c3c9fabbf9fce4c43b6259fa6d1ed))
* support use vscode variables in settings ([#399](https://github.com/nix-community/vscode-nix-ide/issues/399)) ([a602050](https://github.com/nix-community/vscode-nix-ide/commit/a6020509005221a0bb885b2d5914fd8f4563f97d))


### Bug Fixes

* dependabot config ([df48657](https://github.com/nix-community/vscode-nix-ide/commit/df4865707169754900a2f609eacd38f82586b8ed))
* eslint errors ([de74fc2](https://github.com/nix-community/vscode-nix-ide/commit/de74fc218d73fbb22fe97708a666798dee35335f))

### [0.3.1](https://github.com/nix-community/vscode-nix-ide/compare/v0.3.0...v0.3.1) (2024-03-12)

## [0.3.0](https://github.com/nix-community/vscode-nix-ide/compare/v0.2.2...v0.3.0) (2024-03-12)


### ⚠ BREAKING CHANGES

* upgrade dependencies

* upgrade dependencies ([3778ed6](https://github.com/nix-community/vscode-nix-ide/commit/3778ed648f1a0f73b8826860f591ab7b9e9bb355))

### [0.2.2](https://github.com/nix-community/vscode-nix-ide/compare/v0.2.1...v0.2.2) (2023-07-26)


### Features

* set file icon ([f7c2244](https://github.com/nix-community/vscode-nix-ide/commit/f7c22449ca7de99a6421a9694c606486eee607a8))

### [0.2.1](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.23...v0.2.1) (2022-10-14)


### Features

* declare support for nil ([#276](https://github.com/nix-community/vscode-nix-ide/issues/276)) ([c19ceba](https://github.com/nix-community/vscode-nix-ide/commit/c19ceba897f4e23aba6bad543a16ee901f4195f6))
* passing settings to lsp ([#294](https://github.com/nix-community/vscode-nix-ide/issues/294)) ([c898347](https://github.com/nix-community/vscode-nix-ide/commit/c89834791c8eb8230cd5d07d3754bdb30ed8b822))

### [0.1.24](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.23...v0.1.24) (2022-10-14)

### [0.1.23](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.22...v0.1.23) (2022-08-16)


### Features

* add nix-shell and direnv support ([#251](https://github.com/nix-community/vscode-nix-ide/issues/251)) ([d78b62d](https://github.com/nix-community/vscode-nix-ide/commit/d78b62ded8e575c01922ff781884af026578c7a4))


### Bug Fixes

* catch error if serverPath doesn't exist ([#267](https://github.com/nix-community/vscode-nix-ide/issues/267)) ([95caf81](https://github.com/nix-community/vscode-nix-ide/commit/95caf810a2f0415103ebc5c3dfde7b78729be4c3))

### [0.1.22](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.20...v0.1.22) (2022-08-14)


### Bug Fixes

* mark interpolation as meta.embedded instead of markup.italic ([cd420d0](https://github.com/nix-community/vscode-nix-ide/commit/cd420d0bcea26cf1cf650f47c738bd1b6658a80c))

### [0.1.21](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.20...v0.1.21) (2022-08-14)


### Bug Fixes

* mark interpolation as meta.embedded instead of markup.italic ([cd420d0](https://github.com/nix-community/vscode-nix-ide/commit/cd420d0bcea26cf1cf650f47c738bd1b6658a80c))

### [0.1.20](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.19...v0.1.20) (2022-02-23)

### [0.1.19](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.18...v0.1.19) (2022-01-02)


### Features

* antiquotation brackets ([55e9258](https://github.com/nix-community/vscode-nix-ide/commit/55e92589b9b73eda3314a7b14e059c0ff77a1bfb))
* path angle brackets ([f79b542](https://github.com/nix-community/vscode-nix-ide/commit/f79b54226f2ad5a6ddbe968c632c4c75b2141974))
* word pattern ([d1389f6](https://github.com/nix-community/vscode-nix-ide/commit/d1389f6c479ceee7813635f793d7d3c02e27329c))


### Bug Fixes

* auto close at end of string ([ae0c981](https://github.com/nix-community/vscode-nix-ide/commit/ae0c981de0a60a5910dca472643bbbf43ef51c63))
* auto close double quotes in comments ([aab9cef](https://github.com/nix-community/vscode-nix-ide/commit/aab9ceffa3e52a4938b5907697b7edadd51069fb))
* don't auto close single quotes ([c912fc8](https://github.com/nix-community/vscode-nix-ide/commit/c912fc8c128c0bc1c4600ae2aa904237cb13e780))
* folding marker comments ([bab9fdf](https://github.com/nix-community/vscode-nix-ide/commit/bab9fdfcbb2ae2fcceb8c11cec2c1e96d6f14c45))
* quotes inside attributes ([b003401](https://github.com/nix-community/vscode-nix-ide/commit/b0034014a1b96ac862e4ff678e2f93917fdd7f91)), closes [#189](https://github.com/nix-community/vscode-nix-ide/issues/189)
* update branch names in ci configs ([66e6991](https://github.com/nix-community/vscode-nix-ide/commit/66e69919cf84fd4465378368a8525a935ce9c81a))

### [0.1.18](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.17...v0.1.18) (2021-10-12)

### [0.1.17](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.16...v0.1.17) (2021-10-12)


### Features

* make the formatter path configurable ([03c25cb](https://github.com/nix-community/vscode-nix-ide/commit/03c25cb57dc36cf23dd2641abe3d34fbec01eb4a))


### Bug Fixes

* release to ovsx registry ([b07688e](https://github.com/nix-community/vscode-nix-ide/commit/b07688ec19d97337be8e8b1371e911b6b908884a))

### [0.1.16](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.15...v0.1.16) (2021-08-20)


### Features

* add esbuild bundling ([2ee7a3f](https://github.com/nix-community/vscode-nix-ide/commit/2ee7a3f99e25c895fa39be3cde210d7a748d4bee))

### [0.1.15](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.14...v0.1.15) (2021-08-16)

### [0.1.14](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.13...v0.1.14) (2021-08-16)


### Features

* upgrade dependencies to latest versions ([072b823](https://github.com/nix-community/vscode-nix-ide/commit/072b823d1f8fa6a55a870a94233e44af6ee14e57))

### [0.1.13](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.12...v0.1.13) (2021-08-16)

### [0.1.12](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.11...v0.1.12) (2021-05-08)

### [0.1.11](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.10...v0.1.11) (2021-05-08)


### Features

* **linter:** Allow symbol errors to show (static analysys) ([041dffc](https://github.com/nix-community/vscode-nix-ide/commit/041dffc92fae798c41ed211ee805ee6ce5772c5f))

### [0.1.10](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.9...v0.1.10) (2021-03-24)

### [0.1.9](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.8...v0.1.9) (2021-03-24)

### [0.1.8](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.7...v0.1.8) (2020-12-23)


### Features

* create vsix artifacts part of release ([6e2c1fe](https://github.com/nix-community/vscode-nix-ide/commit/6e2c1fe962744936669b47a5b42b57f6d19b304c))

### [0.1.7](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.6...v0.1.7) (2020-12-23)

### [0.1.6](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.5...v0.1.6) (2020-12-23)


### Features

* add rnix LSP support ([ec3dee3](https://github.com/nix-community/vscode-nix-ide/commit/ec3dee34ba273d181593e647f305de10d54e5e10)), closes [#10](https://github.com/nix-community/vscode-nix-ide/issues/10)
* check rnix-lsp and suggest if not installed ([e09563f](https://github.com/nix-community/vscode-nix-ide/commit/e09563f849fd7cb9d28c688a1c0c3bd2da890041))


### Bug Fixes

* since update to lsp-client v7 ([e3fa686](https://github.com/nix-community/vscode-nix-ide/commit/e3fa686464dcac5319ddae5a5d23904c4f5bc487))

### [0.1.5](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.3...v0.1.5) (2020-10-24)

### [0.1.3](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.2...v0.1.3) (2020-08-16)

### [0.1.2](https://github.com/nix-community/vscode-nix-ide/compare/v0.1.1...v0.1.2) (2020-08-16)

### 0.1.1 (2020-08-16)


### Features

* add fable to project ([e7b4962](https://github.com/nix-community/vscode-nix-ide/commit/e7b49622ed06a2ad7d9bb7d69ed5a1ef6d0af9e5))
* add license info ([f559fc3](https://github.com/nix-community/vscode-nix-ide/commit/f559fc3cd41980d698fb62a18c5f4b636d32c403))
* add linter for nix files with nix-instantiate ([cbf6abe](https://github.com/nix-community/vscode-nix-ide/commit/cbf6abef33a948bdbc5c9c54019e93d0320ba965))
* adding basic snippets ([02e1995](https://github.com/nix-community/vscode-nix-ide/commit/02e199541e6db1f74c6a2de680957f81a9afa498))
* initial commit ([35d49df](https://github.com/nix-community/vscode-nix-ide/commit/35d49df84975c0f3940173f0be517f5bc94528b3))
* markdown embedded support ([4debbfd](https://github.com/nix-community/vscode-nix-ide/commit/4debbfd90884930c5e7f5d49141fd5017dd23d56))
* update language configuration ([188c9cf](https://github.com/nix-community/vscode-nix-ide/commit/188c9cfecbcf5b8cb73f1c98ba9435eb68c394b6))


### Bug Fixes

* syntax file name ([3113b30](https://github.com/nix-community/vscode-nix-ide/commit/3113b3073f1ec62bed8a4eddc9cb7dab994b97c9))

### 0.0.2 (2020-08-16)


### Features

* add fable to project ([e7b4962](https://github.com/nix-community/vscode-nix-ide/commit/e7b49622ed06a2ad7d9bb7d69ed5a1ef6d0af9e5))
* add license info ([f559fc3](https://github.com/nix-community/vscode-nix-ide/commit/f559fc3cd41980d698fb62a18c5f4b636d32c403))
* add linter for nix files with nix-instantiate ([cbf6abe](https://github.com/nix-community/vscode-nix-ide/commit/cbf6abef33a948bdbc5c9c54019e93d0320ba965))
* adding basic snippets ([02e1995](https://github.com/nix-community/vscode-nix-ide/commit/02e199541e6db1f74c6a2de680957f81a9afa498))
* initial commit ([35d49df](https://github.com/nix-community/vscode-nix-ide/commit/35d49df84975c0f3940173f0be517f5bc94528b3))
* markdown embedded support ([4debbfd](https://github.com/nix-community/vscode-nix-ide/commit/4debbfd90884930c5e7f5d49141fd5017dd23d56))
* update language configuration ([188c9cf](https://github.com/nix-community/vscode-nix-ide/commit/188c9cfecbcf5b8cb73f1c98ba9435eb68c394b6))


### Bug Fixes

* syntax file name ([3113b30](https://github.com/nix-community/vscode-nix-ide/commit/3113b3073f1ec62bed8a4eddc9cb7dab994b97c9))

# Change Log

All notable changes to the "nix" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [Unreleased]

- Initial release
