# Changelog

## [2.0.0](https://github.com/bitkey-oss/oxlint-plugin-import-access/compare/v1.3.0...v2.0.0) (2026-12-21)


### ⚠ BREAKING CHANGES

* support TypeScript 7.1 and drop TypeScript 7.0 ([#18](https://github.com/bitkey-oss/oxlint-plugin-import-access/issues/18))

### Features

* support TypeScript 7.1 and drop TypeScript 7.0 ([#18](https://github.com/bitkey-oss/oxlint-plugin-import-access/issues/18)) ([18077ee](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/18077eed84fe4ee0d588a1a5f3bf811d9de00810))

## [1.3.0](https://github.com/bitkey-oss/oxlint-plugin-import-access/compare/v1.2.0...v1.3.0) (2026-11-30)


### Features

* prefer tsrs when installed ([#14](https://github.com/bitkey-oss/oxlint-plugin-import-access/issues/14)) ([20a8dd3](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/20a8dd3ec39f885b29074309e2fe419128857b74))


### Bug Fixes

* avoid panic on re-exporting default with export from ([#16](https://github.com/bitkey-oss/oxlint-plugin-import-access/issues/16)) ([c63fc74](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/c63fc7439067e602c334dd91d4515066924ea8f0))

## [1.2.0](https://github.com/bitkey-oss/oxlint-plugin-import-access/compare/v1.1.2...v1.2.0) (2026-11-30)


### Features

* allow choosing the TypeScript backend explicitly and test each in CI ([#11](https://github.com/bitkey-oss/oxlint-plugin-import-access/issues/11)) ([1bc4488](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/1bc4488cd438786e6ba814b125283c407e3858be))
* support tsrs ([#10](https://github.com/bitkey-oss/oxlint-plugin-import-access/issues/10)) ([570dd62](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/570dd62c7fbedbdde0f38da2ee6ab6e4ae306811))
* support TypeScript 7 installed as @typescript/native ([#8](https://github.com/bitkey-oss/oxlint-plugin-import-access/issues/8)) ([0064863](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/0064863576aebbdf08bb0c13b35c64fb567d5e87))

## [1.1.2](https://github.com/bitkey-oss/oxlint-plugin-import-access/compare/v1.1.1...v1.1.2) (2026-07-17)


### Bug Fixes

* improve stability for Oxlint LSP ([d9d903a](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/d9d903a24c55aa3f18cf3ace5fd019ed600148c4))

## [1.1.1](https://github.com/bitkey-oss/oxlint-plugin-import-access/compare/v1.1.0...v1.1.1) (2026-07-17)


### Performance Improvements

* cache package.json lookups ([ab74479](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/ab74479a4bc184f8e00cdac1b9732f43b54b99bf))

## [1.1.0](https://github.com/bitkey-oss/oxlint-plugin-import-access/compare/v1.0.0...v1.1.0) (2026-07-16)


### Features

* introduce `projects` option to filter tsconfig files ([58f7942](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/58f794259e2693ba8f0efb70b59def1dd1ef80fa))


### Performance Improvements

* find TypeScript project without RPC ([0c1690f](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/0c1690fca9669e51cbe721fcedcab0e34655851c))
* use position to get symbol ([0bf8817](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/0bf8817c034cb13dd71b1f3d8dd61eb7aa81fa9b))

## [1.0.0](https://github.com/bitkey-oss/oxlint-plugin-import-access/compare/v0.0.2...v1.0.0) (2026-07-16)


### Miscellaneous Chores

* initial release ([455e39d](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/455e39db84304a9785b9ce51e9ec03aae316d323))

## [0.0.2](https://github.com/bitkey-oss/oxlint-plugin-import-access/compare/v0.0.1...v0.0.2) (2026-07-16)


### Tests

* suppress stderr output ([5bf5f10](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/5bf5f103290ddd399aac98007431e953f9581f85))


### Continuous Integration

* setup provenance ([7e5e51b](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/7e5e51b22339bbbdabba5704cf05f13504626d37))

## 0.0.1 (2026-07-16)


### Features

* implement import-access/jsdoc rule ([b4556f2](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/b4556f2d5a380ca7af8fd74c9be21f71b06360bf))
* initialise project ([929716f](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/929716fada3fda9e9c7af1c0cf30e32495473865))
* reimplement with the official API ([76d9a0b](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/76d9a0b451caf49591cae505b542fc42f566c146))


### Performance Improvements

* use createOnce() API for faster linting ([55f6d36](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/55f6d363cbfbb8cd6cb90809ed4e0b4fa64990c6))


### Miscellaneous Chores

* ignore CHANGELOG.md ([0079b95](https://github.com/bitkey-oss/oxlint-plugin-import-access/commit/0079b955f92a69c23e88b31f952543d94c41080c))
