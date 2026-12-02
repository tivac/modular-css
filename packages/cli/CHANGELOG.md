# Change Log

## 29.0.10

### Patch Changes

- Updated dependencies [[`c2145e6`](https://github.com/tivac/modular-css/commit/c2145e6c9111f00c9e64884e163a18479b131794)]:
  - @modular-css/processor@29.3.3
  - @modular-css/glob@29.0.10

## 29.0.9

### Patch Changes

- [#1177](https://github.com/tivac/modular-css/pull/1177) [`c04459f`](https://github.com/tivac/modular-css/commit/c04459f969b38f53eb4b918b3a334266d7d0a9b8) Thanks [@tivac](https://github.com/tivac)! - Fix: vite not refreshing output when `.mcss` files have a composed class removed

- Updated dependencies [[`c04459f`](https://github.com/tivac/modular-css/commit/c04459f969b38f53eb4b918b3a334266d7d0a9b8)]:
  - @modular-css/glob@29.0.9
  - @modular-css/processor@29.3.2

## 29.0.8

### Patch Changes

- Updated dependencies [[`277e660`](https://github.com/tivac/modular-css/commit/277e660850a862dc3bb04cf433d75f11b299e269)]:
  - @modular-css/processor@29.3.1
  - @modular-css/glob@29.0.8

## 29.0.7

### Patch Changes

- Updated dependencies [[`d530d02`](https://github.com/tivac/modular-css/commit/d530d02535ba146cfc92727524e1f6c10eceb090)]:
  - @modular-css/processor@29.3.0
  - @modular-css/glob@29.0.7

## 29.0.6

### Patch Changes

- Updated dependencies [[`4bfb323`](https://github.com/tivac/modular-css/commit/4bfb323396a44a5b85a4af21ffd68edfe448c0a6)]:
  - @modular-css/processor@29.2.0
  - @modular-css/glob@29.0.6

## 29.0.5

### Patch Changes

- Updated dependencies [[`46b1362`](https://github.com/tivac/modular-css/commit/46b136291191166de309193b08ce66ded2d74431)]:
  - @modular-css/processor@29.1.0
  - @modular-css/glob@29.0.5

## 29.0.4

### Patch Changes

- Updated dependencies [[`d9db40b`](https://github.com/tivac/modular-css/commit/d9db40b08355ec13b7929edcb27dd1bc58454513)]:
  - @modular-css/processor@29.0.4
  - @modular-css/glob@29.0.4

## 29.0.3

### Patch Changes

- Updated dependencies [[`63af4ac3`](https://github.com/tivac/modular-css/commit/63af4ac3ee6380ede5396463fb0305bc14274d84)]:
  - @modular-css/processor@29.0.3
  - @modular-css/glob@29.0.3

## 29.0.2

### Patch Changes

- Updated dependencies [[`673df5d3`](https://github.com/tivac/modular-css/commit/673df5d345dead81f68eb6199757cfaf400f09a6)]:
  - @modular-css/processor@29.0.2
  - @modular-css/glob@29.0.2

## 29.0.1

### Patch Changes

- Updated dependencies [[`edbbe96`](https://github.com/tivac/modular-css/commit/edbbe9667fa4333913bb95cd8c7e67f386f57054), [`ffab76d`](https://github.com/tivac/modular-css/commit/ffab76d4428211ba33e6f7a6d518618b5cfdef00)]:
  - @modular-css/processor@29.0.1
  - @modular-css/glob@29.0.1

## 29.0.0

### Major Changes

- [`7488bb1`](https://github.com/tivac/modular-css/commit/7488bb12add1175e8c5a1be59ca97ea8207a9d98) Thanks [@tivac](https://github.com/tivac)! - All the various interfaces to `@modular-css/processor` need to be updated because of the breaking changes to composition rules in #926

### Patch Changes

- Updated dependencies [[`7488bb1`](https://github.com/tivac/modular-css/commit/7488bb12add1175e8c5a1be59ca97ea8207a9d98), [`a61fa35`](https://github.com/tivac/modular-css/commit/a61fa35f81e0c5c181c425e596c27f017acd5096)]:
  - @modular-css/glob@29.0.0
  - @modular-css/processor@29.0.0

## 28.1.5

### Patch Changes

- Updated dependencies [[`8983ec7`](https://github.com/tivac/modular-css/commit/8983ec74fe945f2859c4078e66ef15095a75f9be)]:
  - @modular-css/processor@28.1.5
  - @modular-css/glob@28.1.5

## 28.1.4

### Patch Changes

- Updated dependencies [[`daa9c53`](https://github.com/tivac/modular-css/commit/daa9c535e19f434e651fcbbbaf7cf48fa7b481ae)]:
  - @modular-css/processor@28.1.4
  - @modular-css/glob@28.1.4

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [28.1.3](https://github.com/tivac/modular-css/compare/v28.1.2...v28.1.3) (2022-06-15)

**Note:** Version bump only for package @modular-css/cli

# [28.0.0](https://github.com/tivac/modular-css/compare/v27.2.0...v28.0.0) (2022-02-25)

**Note:** Version bump only for package @modular-css/cli

# [27.1.0](https://github.com/tivac/modular-css/compare/v27.0.3...v27.1.0) (2022-02-03)

**Note:** Version bump only for package @modular-css/cli

## [27.0.3](https://github.com/tivac/modular-css/compare/v26.0.0...v27.0.3) (2021-12-17)

### Code Refactoring

- postcss8 native support ([#795](https://github.com/tivac/modular-css/issues/795)) ([331b833](https://github.com/tivac/modular-css/commit/331b833e8de6a4f952be0735441c5d7589aa2ed0))

### BREAKING CHANGES

- - Only supports `postcss@8` and higher

* `composes` and `@values` that reference other entries will need to be listed in dependency order.

## [27.0.2](https://github.com/tivac/modular-css/compare/v27.0.1...v27.0.2) (2021-07-18)

**Note:** Version bump only for package @modular-css/cli

## [27.0.1](https://github.com/tivac/modular-css/compare/v27.0.0...v27.0.1) (2021-07-18)

**Note:** Version bump only for package @modular-css/cli

# [27.0.0](https://github.com/tivac/modular-css/compare/v26.0.0...v27.0.0) (2021-07-06)

**Note:** Version bump only for package @modular-css/cli

# [26.0.0](https://github.com/tivac/modular-css/compare/v25.8.2...v26.0.0) (2021-02-25)

### Features

- fine-grained dependency tracking ([597ae42](https://github.com/tivac/modular-css/commit/597ae42183b4c15bee368609a84e4e991b497e30))
- postcss@8 support ([#789](https://github.com/tivac/modular-css/issues/789)) ([340a38e](https://github.com/tivac/modular-css/commit/340a38e45bbb64d2e1ee7fc82882995383466bd3))

### BREAKING CHANGES

- postcss@8 drops support for node version 6.x, 8.x, 11.x, and 13.x.

## [25.8.2](https://github.com/tivac/modular-css/compare/v25.8.1...v25.8.2) (2020-09-02)

**Note:** Version bump only for package @modular-css/cli

# [25.8.0](https://github.com/tivac/modular-css/compare/v25.7.0...v25.8.0) (2020-06-29)

**Note:** Version bump only for package @modular-css/cli

# [25.7.0](https://github.com/tivac/modular-css/compare/v25.6.0...v25.7.0) (2020-05-15)

**Note:** Version bump only for package @modular-css/cli

# [25.6.0](https://github.com/tivac/modular-css/compare/v25.4.1...v25.6.0) (2020-04-21)

**Note:** Version bump only for package @modular-css/cli

# [25.5.0](https://github.com/tivac/modular-css/compare/v25.4.1...v25.5.0) (2020-03-09)

**Note:** Version bump only for package @modular-css/cli

## [25.4.1](https://github.com/tivac/modular-css/compare/v25.4.0...v25.4.1) (2020-02-12)

**Note:** Version bump only for package @modular-css/cli

# [25.4.0](https://github.com/tivac/modular-css/compare/v25.3.1...v25.4.0) (2020-02-05)

**Note:** Version bump only for package @modular-css/cli

## [25.3.1](https://github.com/tivac/modular-css/compare/v25.3.0...v25.3.1) (2020-01-23)

**Note:** Version bump only for package @modular-css/cli

# [25.2.0](https://github.com/tivac/modular-css/compare/v25.1.0...v25.2.0) (2019-10-30)

### Features

- exportDefault flag for webpack loader ([#680](https://github.com/tivac/modular-css/issues/680)) ([0179f99](https://github.com/tivac/modular-css/commit/0179f99))

# [25.1.0](https://github.com/tivac/modular-css/compare/v25.0.0...v25.1.0) (2019-09-23)

**Note:** Version bump only for package @modular-css/cli

# [25.0.0](https://github.com/tivac/modular-css/compare/v24.2.2...v25.0.0) (2019-09-16)

**Note:** Version bump only for package @modular-css/cli

## [24.2.2](https://github.com/tivac/modular-css/compare/v24.2.0...v24.2.2) (2019-07-08)

**Note:** Version bump only for package @modular-css/cli

# [24.2.0](https://github.com/tivac/modular-css/compare/v24.1.0...v24.2.0) (2019-07-06)

**Note:** Version bump only for package @modular-css/cli

# [24.1.0](https://github.com/tivac/modular-css/compare/v24.0.1...v24.1.0) (2019-06-17)

**Note:** Version bump only for package @modular-css/cli

## [24.0.1](https://github.com/tivac/modular-css/compare/v24.0.0...v24.0.1) (2019-05-29)

**Note:** Version bump only for package @modular-css/cli

# [24.0.0](https://github.com/tivac/modular-css/compare/v23.0.6...v24.0.0) (2019-05-08)

**Note:** Version bump only for package @modular-css/cli

## [23.0.4](https://github.com/tivac/modular-css/compare/v23.0.3...v23.0.4) (2019-04-03)

**Note:** Version bump only for package @modular-css/cli

# [23.0.0](https://github.com/tivac/modular-css/compare/v22.3.0...v23.0.0) (2019-03-28)

**Note:** Version bump only for package @modular-css/cli

## [22.1.4](https://github.com/tivac/modular-css/compare/v22.1.3...v22.1.4) (2019-02-16)

### Bug Fixes

- add homepage & repo directory fields ([f9c1606](https://github.com/tivac/modular-css/commit/f9c1606))

## [22.1.2](https://github.com/tivac/modular-css/compare/v22.1.1...v22.1.2) (2019-02-09)

**Note:** Version bump only for package @modular-css/cli

# [22.1.0](https://github.com/tivac/modular-css/compare/v22.0.2...v22.1.0) (2019-02-06)

**Note:** Version bump only for package @modular-css/cli

## [22.0.1](https://github.com/tivac/modular-css/compare/v22.0.0...v22.0.1) (2019-01-27)

**Note:** Version bump only for package @modular-css/cli

# [22.0.0](https://github.com/tivac/modular-css/compare/v21.2.1...v22.0.0) (2019-01-25)

**Note:** Version bump only for package @modular-css/cli

# [21.2.0](https://github.com/tivac/modular-css/compare/v21.1.2...v21.2.0) (2019-01-24)

**Note:** Version bump only for package @modular-css/cli

## [21.1.1](https://github.com/tivac/modular-css/compare/v21.1.0...v21.1.1) (2019-01-21)

**Note:** Version bump only for package @modular-css/cli

# [21.0.0](https://github.com/tivac/modular-css/compare/v20.0.1...v21.0.0) (2019-01-18)

**Note:** Version bump only for package @modular-css/cli

# [20.0.0](https://github.com/tivac/modular-css/compare/v19.2.0...v20.0.0) (2019-01-15)

**Note:** Version bump only for package @modular-css/cli

# [19.1.0](https://github.com/tivac/modular-css/compare/v19.0.0...v19.1.0) (2019-01-10)

**Note:** Version bump only for package @modular-css/cli

# [19.0.0](https://github.com/tivac/modular-css/compare/v18.0.0...v19.0.0) (2019-01-01)

**Note:** Version bump only for package @modular-css/cli

# [18.0.0](https://github.com/tivac/modular-css/compare/v17.1.2...v18.0.0) (2018-12-22)

**Note:** Version bump only for package @modular-css/cli

## [17.1.2](https://github.com/tivac/modular-css/compare/v17.1.1...v17.1.2) (2018-11-26)

**Note:** Version bump only for package @modular-css/cli

## [17.1.1](https://github.com/tivac/modular-css/compare/v17.1.0...v17.1.1) (2018-11-08)

**Note:** Version bump only for package @modular-css/cli

# [17.0.0](https://github.com/tivac/modular-css/compare/v16.2.0...v17.0.0) (2018-10-22)

**Note:** Version bump only for package @modular-css/cli

# [16.2.0](https://github.com/tivac/modular-css/compare/v16.1.0...v16.2.0) (2018-10-12)

**Note:** Version bump only for package @modular-css/cli

<a name="16.1.0"></a>

# [16.1.0](https://github.com/tivac/modular-css/compare/v16.0.0...v16.1.0) (2018-09-21)

**Note:** Version bump only for package @modular-css/cli

<a name="16.0.0"></a>

# [16.0.0](https://github.com/tivac/modular-css/compare/v15.0.1...v16.0.0) (2018-09-01)

### Chores

- move all packages under modular-css org ([50341f7](https://github.com/tivac/modular-css/commit/50341f7))

### BREAKING CHANGES

- All package names have changed!

<a name="15.0.0"></a>

# [15.0.0](https://github.com/tivac/modular-css/compare/v14.4.0...v15.0.0) (2018-08-28)

### Bug Fixes

- **deps:** update dependency meow to v5 ([#495](https://github.com/tivac/modular-css/issues/495)) ([e92795f](https://github.com/tivac/modular-css/commit/e92795f))
- run after plugins against files serially ([#508](https://github.com/tivac/modular-css/issues/508)) ([14bae1d](https://github.com/tivac/modular-css/commit/14bae1d))

### BREAKING CHANGES

- `Processor` instances must be instantiated with `new`, they're no longer auto-instantiating

<a name="14.4.0"></a>

# [14.4.0](https://github.com/tivac/modular-css/compare/v14.3.0...v14.4.0) (2018-08-10)

**Note:** Version bump only for package modular-css-cli

<a name="14.3.0"></a>

# [14.3.0](https://github.com/tivac/modular-css/compare/v14.2.1...v14.3.0) (2018-08-09)

**Note:** Version bump only for package modular-css-cli

<a name="14.2.1"></a>

## [14.2.1](https://github.com/tivac/modular-css/compare/v14.2.0...v14.2.1) (2018-08-01)

**Note:** Version bump only for package modular-css-cli

<a name="14.2.0"></a>

# [14.2.0](https://github.com/tivac/modular-css/compare/v14.1.0...v14.2.0) (2018-07-25)

**Note:** Version bump only for package modular-css-cli

<a name="14.1.0"></a>

# [14.1.0](https://github.com/tivac/modular-css/compare/v14.0.1...v14.1.0) (2018-07-18)

**Note:** Version bump only for package modular-css-cli

<a name="14.0.1"></a>

## [14.0.1](https://github.com/tivac/modular-css/compare/v14.0.0...v14.0.1) (2018-07-16)

**Note:** Version bump only for package modular-css-cli

<a name="14.0.0"></a>

# [14.0.0](https://github.com/tivac/modular-css/compare/v13.0.0...v14.0.0) (2018-07-13)

**Note:** Version bump only for package modular-css-cli

<a name="13.0.0"></a>

# [13.0.0](https://github.com/tivac/modular-css/compare/v12.1.3...v13.0.0) (2018-07-13)

### Bug Fixes

- Rollup rebuilds in watch mode ([#449](https://github.com/tivac/modular-css/issues/449)) ([d2eefec](https://github.com/tivac/modular-css/commit/d2eefec))

### BREAKING CHANGES

- `Processor.remove()` no longer removes the specified files AND their dependencies.

<a name="12.1.3"></a>

## [12.1.3](https://github.com/tivac/modular-css/compare/v12.1.2...v12.1.3) (2018-07-05)

**Note:** Version bump only for package modular-css-cli

<a name="12.1.2"></a>

## [12.1.2](https://github.com/tivac/modular-css/compare/v12.1.0...v12.1.2) (2018-07-05)

**Note:** Version bump only for package modular-css-cli

<a name="12.1.1"></a>

## [12.1.1](https://github.com/tivac/modular-css/compare/v12.1.0...v12.1.1) (2018-07-05)

**Note:** Version bump only for package modular-css-cli

<a name="12.1.0"></a>

# [12.1.0](https://github.com/tivac/modular-css/compare/v12.0.2...v12.1.0) (2018-06-26)

**Note:** Version bump only for package modular-css-cli

<a name="12.0.2"></a>

## [12.0.2](https://github.com/tivac/modular-css/compare/v12.0.1...v12.0.2) (2018-06-22)

**Note:** Version bump only for package modular-css-cli

<a name="12.0.1"></a>

## [12.0.1](https://github.com/tivac/modular-css/compare/v12.0.0...v12.0.1) (2018-06-13)

**Note:** Version bump only for package modular-css-cli

<a name="12.0.0"></a>

# [12.0.0](https://github.com/tivac/modular-css/compare/v11.0.0...v12.0.0) (2018-06-08)

**Note:** Version bump only for package modular-css-cli

<a name="11.0.0"></a>

# [11.0.0](https://github.com/tivac/modular-css/compare/v10.1.0...v11.0.0) (2018-06-07)

**Note:** Version bump only for package modular-css-cli

<a name="10.1.0"></a>

# [10.1.0](https://github.com/tivac/modular-css/compare/v10.0.0...v10.1.0) (2018-06-03)

**Note:** Version bump only for package modular-css-cli

<a name="10.0.0"></a>

# [10.0.0](https://github.com/tivac/modular-css/compare/v9.0.0...v10.0.0) (2018-05-02)

### Bug Fixes

- adding new files w/ rollup shouldn't error ([#422](https://github.com/tivac/modular-css/issues/422)) ([67e1707](https://github.com/tivac/modular-css/commit/67e1707)), closes [#421](https://github.com/tivac/modular-css/issues/421)

### BREAKING CHANGES

- Processor.remove now always returns an array. If
  nothing was removed the array will be empty.

<a name="9.0.0"></a>

# [9.0.0](https://github.com/tivac/modular-css/compare/v8.2.0...v9.0.0) (2018-04-25)

**Note:** Version bump only for package modular-css-cli

<a name="8.1.0"></a>

# [8.1.0](https://github.com/tivac/modular-css/compare/v8.0.3...v8.1.0) (2018-02-21)

**Note:** Version bump only for package modular-css-cli

<a name="8.0.0"></a>

# [8.0.0](https://github.com/tivac/modular-css/compare/v7.2.0...v8.0.0) (2018-02-09)

### Features

- External source maps ([#326](https://github.com/tivac/modular-css/issues/326)) ([8df5baa](https://github.com/tivac/modular-css/commit/8df5baa))

<a name="7.2.0"></a>

# [7.2.0](https://github.com/tivac/modular-css/compare/v7.1.0...v7.2.0) (2017-12-13)

**Note:** Version bump only for package modular-css-cli

<a name="7.1.0"></a>

# [7.1.0](https://github.com/tivac/modular-css/compare/v7.0.0...v7.1.0) (2017-12-11)

**Note:** Version bump only for package modular-css-cli

<a name="7.0.0"></a>

# [7.0.0](https://github.com/tivac/modular-css/compare/v6.1.0...v7.0.0) (2017-11-16)

### Bug Fixes

- Overlapping value replacement ([#365](https://github.com/tivac/modular-css/issues/365)) ([1f6fdb5](https://github.com/tivac/modular-css/commit/1f6fdb5)), closes [#363](https://github.com/tivac/modular-css/issues/363)

### Features

- add rewrite option ([#368](https://github.com/tivac/modular-css/issues/368)) ([9bae543](https://github.com/tivac/modular-css/commit/9bae543))

### BREAKING CHANGES

- To prevent `postcss-url` from running you now specify `rewrite: false` instead of defining an `after` segment.
