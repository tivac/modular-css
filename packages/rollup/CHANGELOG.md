# Change Log

## 29.1.8

### Patch Changes

- Updated dependencies [[`c2145e6`](https://github.com/tivac/modular-css/commit/c2145e6c9111f00c9e64884e163a18479b131794)]:
  - @modular-css/processor@29.3.3
  - @modular-css/css-to-js@29.1.8

## 29.1.7

### Patch Changes

- Updated dependencies [[`c04459f`](https://github.com/tivac/modular-css/commit/c04459f969b38f53eb4b918b3a334266d7d0a9b8)]:
  - @modular-css/css-to-js@29.1.7
  - @modular-css/processor@29.3.2

## 29.1.6

### Patch Changes

- Updated dependencies [[`277e660`](https://github.com/tivac/modular-css/commit/277e660850a862dc3bb04cf433d75f11b299e269)]:
  - @modular-css/processor@29.3.1
  - @modular-css/css-to-js@29.1.6

## 29.1.5

### Patch Changes

- Updated dependencies [[`d530d02`](https://github.com/tivac/modular-css/commit/d530d02535ba146cfc92727524e1f6c10eceb090)]:
  - @modular-css/processor@29.3.0
  - @modular-css/css-to-js@29.1.5

## 29.1.4

### Patch Changes

- Updated dependencies [[`4bfb323`](https://github.com/tivac/modular-css/commit/4bfb323396a44a5b85a4af21ffd68edfe448c0a6)]:
  - @modular-css/processor@29.2.0
  - @modular-css/css-to-js@29.1.4

## 29.1.3

### Patch Changes

- Updated dependencies [[`c84470f`](https://github.com/tivac/modular-css/commit/c84470fc390ce20b45bd17a7d778a3dd2fea4f5c)]:
  - @modular-css/css-to-js@29.1.3

## 29.1.2

### Patch Changes

- [#1059](https://github.com/tivac/modular-css/pull/1059) [`46b1362`](https://github.com/tivac/modular-css/commit/46b136291191166de309193b08ce66ded2d74431) Thanks [@tivac](https://github.com/tivac)! - feat: Enable v8 compiler caching on node v22.8.0+

  ESLint saw a big uplift in startup perf: https://bsky.app/profile/humanwhocodes.com/post/3lnvcvv5p6a25

- Updated dependencies [[`46b1362`](https://github.com/tivac/modular-css/commit/46b136291191166de309193b08ce66ded2d74431)]:
  - @modular-css/processor@29.1.0
  - @modular-css/css-to-js@29.1.2

## 29.1.1

### Patch Changes

- Updated dependencies [[`21ac173`](https://github.com/tivac/modular-css/commit/21ac173110efaaac2aad503a1d5b6079b820000e)]:
  - @modular-css/css-to-js@29.1.1

## 29.1.0

### Minor Changes

- [#1040](https://github.com/tivac/modular-css/pull/1040) [`17b6ae2`](https://github.com/tivac/modular-css/commit/17b6ae2a4e8dcd2d3a6a3e01364dd55d3ac7b0ec) Thanks [@tivac](https://github.com/tivac)! - ## CSS coverage & warnings on unused classes

  Added `dev.warn` and `dev.coverage` as supported options for `@modular-css/css-to-js` package, and by extension `@modular-css/rollup`, `@modular-css/vite`, and `@modular-css/webpack`.

  `dev.warn` will cause unknown classes requested from JS to log a warning to the console, instead of the current errors that are thrown.

  `dev.coverage` will cause a global named `mcssCoverage` to be created which will track accesses of all exported classes per file and allow you to identify unused styles.

  Example of a `mcssCoverage` object

  ```js
  {
      "packages/vite/tests/specimens/shared/static-c.mcss" : { c : 0 },
      "packages/vite/tests/specimens/static/a.mcss" : { a : 1 },
      "packages/vite/tests/specimens/static/b.mcss" : { b : 1 },
  }
  ```

### Patch Changes

- Updated dependencies [[`17b6ae2`](https://github.com/tivac/modular-css/commit/17b6ae2a4e8dcd2d3a6a3e01364dd55d3ac7b0ec)]:
  - @modular-css/css-to-js@29.1.0

## 29.0.7

### Patch Changes

- Updated dependencies [[`d9db40b`](https://github.com/tivac/modular-css/commit/d9db40b08355ec13b7929edcb27dd1bc58454513)]:
  - @modular-css/processor@29.0.4
  - @modular-css/css-to-js@29.0.6

## 29.0.6

### Patch Changes

- Updated dependencies [[`e7e8249`](https://github.com/tivac/modular-css/commit/e7e8249b780320ace068b854fbd9dd8e2591de2c)]:
  - @modular-css/css-to-js@29.0.5

## 29.0.5

### Patch Changes

- [#998](https://github.com/tivac/modular-css/pull/998) [`5fa92ea`](https://github.com/tivac/modular-css/commit/5fa92ea620a698fa7238b67f7f604da00be8b776) Thanks [@tivac](https://github.com/tivac)! - Update `peerDependencies` to add `rollup@4` support

## 29.0.4

### Patch Changes

- Updated dependencies [[`63af4ac3`](https://github.com/tivac/modular-css/commit/63af4ac3ee6380ede5396463fb0305bc14274d84)]:
  - @modular-css/css-to-js@29.0.3
  - @modular-css/processor@29.0.3

## 29.0.3

### Patch Changes

- Updated dependencies [[`673df5d3`](https://github.com/tivac/modular-css/commit/673df5d345dead81f68eb6199757cfaf400f09a6)]:
  - @modular-css/processor@29.0.2
  - @modular-css/css-to-js@29.0.2

## 29.0.2

### Patch Changes

- Updated dependencies [[`edbbe96`](https://github.com/tivac/modular-css/commit/edbbe9667fa4333913bb95cd8c7e67f386f57054), [`ffab76d`](https://github.com/tivac/modular-css/commit/ffab76d4428211ba33e6f7a6d518618b5cfdef00)]:
  - @modular-css/processor@29.0.1
  - @modular-css/css-to-js@29.0.1

## 29.0.1

### Patch Changes

- [`6287269`](https://github.com/tivac/modular-css/commit/628726920af5c2c0ac1db8c886c41050f4f65b32) Thanks [@tivac](https://github.com/tivac)! - Add rollup@3 to peerDependencies range. Fixes #940

## 29.0.0

### Major Changes

- [`7488bb1`](https://github.com/tivac/modular-css/commit/7488bb12add1175e8c5a1be59ca97ea8207a9d98) Thanks [@tivac](https://github.com/tivac)! - All the various interfaces to `@modular-css/processor` need to be updated because of the breaking changes to composition rules in #926

### Patch Changes

- Updated dependencies [[`7488bb1`](https://github.com/tivac/modular-css/commit/7488bb12add1175e8c5a1be59ca97ea8207a9d98), [`a61fa35`](https://github.com/tivac/modular-css/commit/a61fa35f81e0c5c181c425e596c27f017acd5096)]:
  - @modular-css/css-to-js@29.0.0
  - @modular-css/processor@29.0.0

## 28.3.2

### Patch Changes

- Updated dependencies [[`8983ec7`](https://github.com/tivac/modular-css/commit/8983ec74fe945f2859c4078e66ef15095a75f9be)]:
  - @modular-css/processor@28.1.5
  - @modular-css/css-to-js@28.4.1

## 28.3.1

### Patch Changes

- Updated dependencies [[`6211b85`](https://github.com/tivac/modular-css/commit/6211b859abf83f95ffcce0d741d9e82628f97eb5)]:
  - @modular-css/css-to-js@28.4.0

## 28.3.0

### Minor Changes

- [#901](https://github.com/tivac/modular-css/pull/901) [`02bc885`](https://github.com/tivac/modular-css/commit/02bc88570045be3e6e23adff5411b6ad1883d104) Thanks [@plesiecki](https://github.com/plesiecki)! - New option to change type of variable declaration — `variableDeclaration` which defaults to `const`. Can be set to `var` if necessary, e.g. ES5 support.

### Patch Changes

- Updated dependencies [[`02bc885`](https://github.com/tivac/modular-css/commit/02bc88570045be3e6e23adff5411b6ad1883d104)]:
  - @modular-css/css-to-js@28.3.0

## 28.2.4

### Patch Changes

- Updated dependencies [[`b1af909`](https://github.com/tivac/modular-css/commit/b1af909ceaa2dbc4b54c376b9ed5a14a824c6e89)]:
  - @modular-css/css-to-js@28.2.4

## 28.2.3

### Patch Changes

- Updated dependencies [[`daa9c53`](https://github.com/tivac/modular-css/commit/daa9c535e19f434e651fcbbbaf7cf48fa7b481ae)]:
  - @modular-css/processor@28.1.4
  - @modular-css/css-to-js@28.2.3

## 28.2.2

### Patch Changes

- Updated dependencies [[`2a20cd5`](https://github.com/tivac/modular-css/commit/2a20cd528d3a1dd34d2f034400ce334aeffa09ec)]:
  - @modular-css/css-to-js@28.2.2

## 28.2.1

### Patch Changes

- Updated dependencies [[`c19671f`](https://github.com/tivac/modular-css/commit/c19671fb8c4798d98a79e6f1d09cfc26e8a12eb7), [`c19671f`](https://github.com/tivac/modular-css/commit/c19671fb8c4798d98a79e6f1d09cfc26e8a12eb7), [`c19671f`](https://github.com/tivac/modular-css/commit/c19671fb8c4798d98a79e6f1d09cfc26e8a12eb7)]:
  - @modular-css/css-to-js@28.2.1

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [28.2.0](https://github.com/tivac/modular-css/compare/v28.1.4...v28.2.0) (2022-06-20)

**Note:** Version bump only for package @modular-css/rollup

## [28.1.4](https://github.com/tivac/modular-css/compare/v28.1.3...v28.1.4) (2022-06-16)

### Bug Fixes

- only include direct deps in compositions ([#857](https://github.com/tivac/modular-css/issues/857)) ([58f65c4](https://github.com/tivac/modular-css/commit/58f65c4d45f447407ae4a6193aeb10b368398897))

## [28.1.3](https://github.com/tivac/modular-css/compare/v28.1.2...v28.1.3) (2022-06-15)

### Bug Fixes

- don't move composed classes early ([#856](https://github.com/tivac/modular-css/issues/856)) ([00e84c8](https://github.com/tivac/modular-css/commit/00e84c87b63e392a22b4ffe7d98cb38ecd9161a5))

## [28.1.2](https://github.com/tivac/modular-css/compare/v28.1.1...v28.1.2) (2022-05-25)

### Bug Fixes

- **rollup:** generated JS always uses clean names ([#847](https://github.com/tivac/modular-css/issues/847)) ([3bf231d](https://github.com/tivac/modular-css/commit/3bf231de19e4b2a332796e6282e586142f717075)), closes [#846](https://github.com/tivac/modular-css/issues/846)

## [28.1.1](https://github.com/tivac/modular-css/compare/v28.1.0...v28.1.1) (2022-04-08)

### Bug Fixes

- rename & deconflict together ([#820](https://github.com/tivac/modular-css/issues/820)) ([ea6a0e9](https://github.com/tivac/modular-css/commit/ea6a0e9c92cb720fd64f5b3b67042233b0bd85b7))

# [28.0.0](https://github.com/tivac/modular-css/compare/v27.2.0...v28.0.0) (2022-02-25)

**Note:** Version bump only for package @modular-css/rollup

# [27.1.0](https://github.com/tivac/modular-css/compare/v27.0.3...v27.1.0) (2022-02-03)

### Features

- **css-to-js:** extract css-to-js from rollup ([85aac89](https://github.com/tivac/modular-css/commit/85aac8966adf73f22ed599fa3884db97530c208d))
- **vite:** vite plugin ([46c80da](https://github.com/tivac/modular-css/commit/46c80dab3c552b5ddf2c43683984d6c9112ecd39))

## [27.0.3](https://github.com/tivac/modular-css/compare/v26.0.0...v27.0.3) (2021-12-17)

### Bug Fixes

- **www:** get REPL working again ([#797](https://github.com/tivac/modular-css/issues/797)) ([c6ffbb5](https://github.com/tivac/modular-css/commit/c6ffbb54a025f4809c7a6a9d12606e54fa1d2d28))

### Code Refactoring

- postcss8 native support ([#795](https://github.com/tivac/modular-css/issues/795)) ([331b833](https://github.com/tivac/modular-css/commit/331b833e8de6a4f952be0735441c5d7589aa2ed0))

### BREAKING CHANGES

- - Only supports `postcss@8` and higher

* `composes` and `@values` that reference other entries will need to be listed in dependency order.

## [27.0.2](https://github.com/tivac/modular-css/compare/v27.0.1...v27.0.2) (2021-07-18)

**Note:** Version bump only for package @modular-css/rollup

## [27.0.1](https://github.com/tivac/modular-css/compare/v27.0.0...v27.0.1) (2021-07-18)

**Note:** Version bump only for package @modular-css/rollup

# [27.0.0](https://github.com/tivac/modular-css/compare/v26.0.0...v27.0.0) (2021-07-06)

**Note:** Version bump only for package @modular-css/rollup

# [26.0.0](https://github.com/tivac/modular-css/compare/v25.8.2...v26.0.0) (2021-02-25)

### Features

- fine-grained dependency tracking ([597ae42](https://github.com/tivac/modular-css/commit/597ae42183b4c15bee368609a84e4e991b497e30))

## [25.8.2](https://github.com/tivac/modular-css/compare/v25.8.1...v25.8.2) (2020-09-02)

**Note:** Version bump only for package @modular-css/rollup

## [25.8.1](https://github.com/tivac/modular-css/compare/v25.8.0...v25.8.1) (2020-07-30)

### Bug Fixes

- **rollup:** update peerDep to rollup@2 ([#777](https://github.com/tivac/modular-css/issues/777)) ([69ee5c4](https://github.com/tivac/modular-css/commit/69ee5c455f4583d72bbb02ce4435c4625c1e31d6))

# [25.8.0](https://github.com/tivac/modular-css/compare/v25.7.0...v25.8.0) (2020-06-29)

### Features

- **svelte:** warn on non ".css" <link href> ([#766](https://github.com/tivac/modular-css/issues/766)) ([1ac0e4d](https://github.com/tivac/modular-css/commit/1ac0e4dde2f995f3b422d1d14bbece066c2704f9))

# [25.7.0](https://github.com/tivac/modular-css/compare/v25.6.0...v25.7.0) (2020-05-15)

**Note:** Version bump only for package @modular-css/rollup

# [25.6.0](https://github.com/tivac/modular-css/compare/v25.4.1...v25.6.0) (2020-04-21)

### Bug Fixes

- **rollup:** walk full tree for dependencies ([#748](https://github.com/tivac/modular-css/issues/748)) ([3ba7c3e](https://github.com/tivac/modular-css/commit/3ba7c3e0b5f717e2a29357cc00a9617a63142d34))

### Features

- **rollup:** rollup@2 compat ([#733](https://github.com/tivac/modular-css/issues/733)) ([361bd4e](https://github.com/tivac/modular-css/commit/361bd4e457050b76d94d5ab7193780666e786727))
- **website:** port site to svelte3 ([35e7a96](https://github.com/tivac/modular-css/commit/35e7a9677d700772cb6f9a06e35d2b14b0283494))

# [25.5.0](https://github.com/tivac/modular-css/compare/v25.4.1...v25.5.0) (2020-03-09)

### Features

- **website:** port site to svelte3 ([35e7a96](https://github.com/tivac/modular-css/commit/35e7a9677d700772cb6f9a06e35d2b14b0283494))

## [25.4.1](https://github.com/tivac/modular-css/compare/v25.4.0...v25.4.1) (2020-02-12)

**Note:** Version bump only for package @modular-css/rollup

# [25.4.0](https://github.com/tivac/modular-css/compare/v25.3.1...v25.4.0) (2020-02-05)

**Note:** Version bump only for package @modular-css/rollup

## [25.3.1](https://github.com/tivac/modular-css/compare/v25.3.0...v25.3.1) (2020-01-23)

**Note:** Version bump only for package @modular-css/rollup

# [25.2.0](https://github.com/tivac/modular-css/compare/v25.1.0...v25.2.0) (2019-10-30)

**Note:** Version bump only for package @modular-css/rollup

# [25.1.0](https://github.com/tivac/modular-css/compare/v25.0.0...v25.1.0) (2019-09-23)

**Note:** Version bump only for package @modular-css/rollup

# [25.0.0](https://github.com/tivac/modular-css/compare/v24.2.2...v25.0.0) (2019-09-16)

### Bug Fixes

- use this.emitFile() API from rollup ([#666](https://github.com/tivac/modular-css/issues/666)) ([108a4a1](https://github.com/tivac/modular-css/commit/108a4a1))
- **www:** trying this again... ([b3d9221](https://github.com/tivac/modular-css/commit/b3d9221))

## [24.2.2](https://github.com/tivac/modular-css/compare/v24.2.0...v24.2.2) (2019-07-08)

**Note:** Version bump only for package @modular-css/rollup

# [24.2.0](https://github.com/tivac/modular-css/compare/v24.1.0...v24.2.0) (2019-07-06)

**Note:** Version bump only for package @modular-css/rollup

# [24.1.0](https://github.com/tivac/modular-css/compare/v24.0.1...v24.1.0) (2019-06-17)

**Note:** Version bump only for package @modular-css/rollup

## [24.0.1](https://github.com/tivac/modular-css/compare/v24.0.0...v24.0.1) (2019-05-29)

### Bug Fixes

- **rollup:** properly include dependencies ([#602](https://github.com/tivac/modular-css/issues/602)) ([c581e3d](https://github.com/tivac/modular-css/commit/c581e3d))

# [24.0.0](https://github.com/tivac/modular-css/compare/v23.0.6...v24.0.0) (2019-05-08)

### Code Refactoring

- **processor:** add dupewarn option and no longer resolve path case ([#582](https://github.com/tivac/modular-css/issues/582)) ([01581f9](https://github.com/tivac/modular-css/commit/01581f9)), closes [#581](https://github.com/tivac/modular-css/issues/581)

### BREAKING CHANGES

- **processor:**

## [23.0.6](https://github.com/tivac/modular-css/compare/v23.0.5...v23.0.6) (2019-04-30)

### Bug Fixes

- **svelte:** properly trigger components to re-render on change ([#580](https://github.com/tivac/modular-css/issues/580)) ([831ed50](https://github.com/tivac/modular-css/commit/831ed50))

## [23.0.5](https://github.com/tivac/modular-css/compare/v23.0.4...v23.0.5) (2019-04-09)

### Bug Fixes

- **rollup:** better error details ([#579](https://github.com/tivac/modular-css/issues/579)) ([15da7ff](https://github.com/tivac/modular-css/commit/15da7ff)), closes [#578](https://github.com/tivac/modular-css/issues/578)

## [23.0.4](https://github.com/tivac/modular-css/compare/v23.0.3...v23.0.4) (2019-04-03)

**Note:** Version bump only for package @modular-css/rollup

## [23.0.3](https://github.com/tivac/modular-css/compare/v23.0.2...v23.0.3) (2019-03-29)

### Bug Fixes

- don't mutate arrays while iterating ([0f63ea2](https://github.com/tivac/modular-css/commit/0f63ea2))

# [23.0.0](https://github.com/tivac/modular-css/compare/v22.3.0...v23.0.0) (2019-03-28)

**Note:** Version bump only for package @modular-css/rollup

# [22.3.0](https://github.com/tivac/modular-css/compare/v22.2.0...v22.3.0) (2019-03-20)

### Features

- support supressing empty CSS files in rollup plugin ([#569](https://github.com/tivac/modular-css/issues/569)) ([f9240a3](https://github.com/tivac/modular-css/commit/f9240a3))

# [22.2.0](https://github.com/tivac/modular-css/compare/v22.1.4...v22.2.0) (2019-03-07)

**Note:** Version bump only for package @modular-css/rollup

## [22.1.4](https://github.com/tivac/modular-css/compare/v22.1.3...v22.1.4) (2019-02-16)

### Bug Fixes

- add homepage & repo directory fields ([f9c1606](https://github.com/tivac/modular-css/commit/f9c1606))

## [22.1.2](https://github.com/tivac/modular-css/compare/v22.1.1...v22.1.2) (2019-02-09)

**Note:** Version bump only for package @modular-css/rollup

## [22.1.1](https://github.com/tivac/modular-css/compare/v22.1.0...v22.1.1) (2019-02-06)

### Bug Fixes

- force rollup output to use .css ([#563](https://github.com/tivac/modular-css/issues/563)) ([8f4348e](https://github.com/tivac/modular-css/commit/8f4348e))
- work around rollup-pluginutils globbing cwd ([4c0bdd8](https://github.com/tivac/modular-css/commit/4c0bdd8))

# [22.1.0](https://github.com/tivac/modular-css/compare/v22.0.2...v22.1.0) (2019-02-06)

### Bug Fixes

- invalidate files when they're changed ([cb34c08](https://github.com/tivac/modular-css/commit/cb34c08))
- remove newlines after composes ([#561](https://github.com/tivac/modular-css/issues/561)) ([23569dc](https://github.com/tivac/modular-css/commit/23569dc))

### Features

- processor.normalize() & corrected chunking logic ([#562](https://github.com/tivac/modular-css/issues/562)) ([e0c5eee](https://github.com/tivac/modular-css/commit/e0c5eee)), closes [#559](https://github.com/tivac/modular-css/issues/559) [#560](https://github.com/tivac/modular-css/issues/560)

## [22.0.2](https://github.com/tivac/modular-css/compare/v22.0.1...v22.0.2) (2019-01-28)

### Bug Fixes

- metadata output breaks when common.css is output ([#556](https://github.com/tivac/modular-css/issues/556)) ([bf50079](https://github.com/tivac/modular-css/commit/bf50079))

## [22.0.1](https://github.com/tivac/modular-css/compare/v22.0.0...v22.0.1) (2019-01-27)

### Bug Fixes

- ignore external modules ([#555](https://github.com/tivac/modular-css/issues/555)) ([5a6fcd9](https://github.com/tivac/modular-css/commit/5a6fcd9))

# [22.0.0](https://github.com/tivac/modular-css/compare/v21.2.1...v22.0.0) (2019-01-25)

### Bug Fixes

- proper asset attribution ([#554](https://github.com/tivac/modular-css/issues/554)) ([16fc758](https://github.com/tivac/modular-css/commit/16fc758))

### BREAKING CHANGES

- Bundles will now have a `assets` and `dynamicAssets` array on them, and the metadata file will now contain an `assets` and `dynamicAssets` keys on them as well.

Both `assets` and `dynamicAssets` will only contain assets **directly** required by the bundle, instead of the bundle and all its dependencies.

# [21.2.0](https://github.com/tivac/modular-css/compare/v21.1.2...v21.2.0) (2019-01-24)

**Note:** Version bump only for package @modular-css/rollup

## [21.1.2](https://github.com/tivac/modular-css/compare/v21.1.1...v21.1.2) (2019-01-23)

**Note:** Version bump only for package @modular-css/rollup

## [21.1.1](https://github.com/tivac/modular-css/compare/v21.1.0...v21.1.1) (2019-01-21)

### Bug Fixes

- move bundle asset tagging later ([#546](https://github.com/tivac/modular-css/issues/546)) ([2fef785](https://github.com/tivac/modular-css/commit/2fef785))

# [21.1.0](https://github.com/tivac/modular-css/compare/v21.0.1...v21.1.0) (2019-01-21)

### Features

- add rollup-rewriter package ([#545](https://github.com/tivac/modular-css/issues/545)) ([b483ed6](https://github.com/tivac/modular-css/commit/b483ed6))

## [21.0.1](https://github.com/tivac/modular-css/compare/v21.0.0...v21.0.1) (2019-01-18)

### Bug Fixes

- support chunks that don't depend on css ([#544](https://github.com/tivac/modular-css/issues/544)) ([10074e3](https://github.com/tivac/modular-css/commit/10074e3)), closes [#543](https://github.com/tivac/modular-css/issues/543)

# [21.0.0](https://github.com/tivac/modular-css/compare/v20.0.1...v21.0.0) (2019-01-18)

### Bug Fixes

- support circular dependencies ([#541](https://github.com/tivac/modular-css/issues/541)) ([b8dce99](https://github.com/tivac/modular-css/commit/b8dce99)), closes [#539](https://github.com/tivac/modular-css/issues/539)

### Features

- add metadata output option ([#542](https://github.com/tivac/modular-css/issues/542)) ([e42e997](https://github.com/tivac/modular-css/commit/e42e997))

### BREAKING CHANGES

- The previous release would stick all unreferenced CSS at the beginning of the first bundle. This was a mistake, and has been rectified.

## [20.0.1](https://github.com/tivac/modular-css/compare/v20.0.0...v20.0.1) (2019-01-16)

### Bug Fixes

- handle dynamic imports removed by tree-shaking ([#538](https://github.com/tivac/modular-css/issues/538)) ([c2a09e1](https://github.com/tivac/modular-css/commit/c2a09e1))

# [20.0.0](https://github.com/tivac/modular-css/compare/v19.2.0...v20.0.0) (2019-01-15)

### Bug Fixes

- clean up rollup chunk naming & source maps ([#537](https://github.com/tivac/modular-css/issues/537)) ([dfef6ba](https://github.com/tivac/modular-css/commit/dfef6ba)), closes [#536](https://github.com/tivac/modular-css/issues/536)
- package fixes ([e03d3b7](https://github.com/tivac/modular-css/commit/e03d3b7))

### BREAKING CHANGES

- Source maps are written directly to the filesystem now, instead of going through rollup's asset pipeline. This is due to some limitations inherent in how the asset pipeline works and may be changed back once those can be resolved.

# [19.1.0](https://github.com/tivac/modular-css/compare/v19.0.0...v19.1.0) (2019-01-10)

### Bug Fixes

- check for files via processor.has() ([b5a539b](https://github.com/tivac/modular-css/commit/b5a539b)), closes [#533](https://github.com/tivac/modular-css/issues/533)
- rollup outputs non .css files in the correct order ([2b8fec6](https://github.com/tivac/modular-css/commit/2b8fec6))

# [19.0.0](https://github.com/tivac/modular-css/compare/v18.0.0...v19.0.0) (2019-01-01)

### Features

- Rollup@1.0 support ([#532](https://github.com/tivac/modular-css/issues/532)) ([1fab777](https://github.com/tivac/modular-css/commit/1fab777))

### BREAKING CHANGES

- requires rollup@1.0

# [18.0.0](https://github.com/tivac/modular-css/compare/v17.1.2...v18.0.0) (2018-12-22)

### Features

- Rework rollup support ([#531](https://github.com/tivac/modular-css/issues/531)) ([fce87fe](https://github.com/tivac/modular-css/commit/fce87fe))

### BREAKING CHANGES

- changed rollup plugin CSS output so it better matches rollup output chunk format & bumped minimum rollup version to 0.68.0

## [17.1.2](https://github.com/tivac/modular-css/compare/v17.1.1...v17.1.2) (2018-11-26)

### Bug Fixes

- path casing ([#528](https://github.com/tivac/modular-css/issues/528)) ([2d4af90](https://github.com/tivac/modular-css/commit/2d4af90))

## [17.1.1](https://github.com/tivac/modular-css/compare/v17.1.0...v17.1.1) (2018-11-08)

**Note:** Version bump only for package @modular-css/rollup

# [17.0.0](https://github.com/tivac/modular-css/compare/v16.2.0...v17.0.0) (2018-10-22)

**Note:** Version bump only for package @modular-css/rollup

# [16.2.0](https://github.com/tivac/modular-css/compare/v16.1.0...v16.2.0) (2018-10-12)

### Features

- Add verbose option to rollup & svelte ([#521](https://github.com/tivac/modular-css/issues/521)) ([0706e3d](https://github.com/tivac/modular-css/commit/0706e3d)), closes [#520](https://github.com/tivac/modular-css/issues/520)

<a name="16.1.0"></a>

# [16.1.0](https://github.com/tivac/modular-css/compare/v16.0.0...v16.1.0) (2018-09-21)

### Features

- dev mode for rollup ([#518](https://github.com/tivac/modular-css/issues/518)) ([979e26d](https://github.com/tivac/modular-css/commit/979e26d))

<a name="16.0.0"></a>

# [16.0.0](https://github.com/tivac/modular-css/compare/v15.0.1...v16.0.0) (2018-09-01)

### Chores

- move all packages under modular-css org ([50341f7](https://github.com/tivac/modular-css/commit/50341f7))

### BREAKING CHANGES

- All package names have changed!

<a name="15.0.0"></a>

# [15.0.0](https://github.com/tivac/modular-css/compare/v14.4.0...v15.0.0) (2018-08-28)

### Features

- Named json output ([#509](https://github.com/tivac/modular-css/issues/509)) ([e32a4b3](https://github.com/tivac/modular-css/commit/e32a4b3)), closes [#485](https://github.com/tivac/modular-css/issues/485)
- Use rollup@0.65.0's watchChange event ([#511](https://github.com/tivac/modular-css/issues/511)) ([510b662](https://github.com/tivac/modular-css/commit/510b662))

### BREAKING CHANGES

- The default file name when `json : true` has changed from whatever the CSS file was called to `exports.json`

<a name="14.4.0"></a>

# [14.4.0](https://github.com/tivac/modular-css/compare/v14.3.0...v14.4.0) (2018-08-10)

### Features

- bundle specific ref-counting ([#467](https://github.com/tivac/modular-css/issues/467)) ([3d38d46](https://github.com/tivac/modular-css/commit/3d38d46)), closes [#466](https://github.com/tivac/modular-css/issues/466)

<a name="14.3.0"></a>

# [14.3.0](https://github.com/tivac/modular-css/compare/v14.2.1...v14.3.0) (2018-08-09)

### Features

- verbose logging option ([#465](https://github.com/tivac/modular-css/issues/465)) ([5238ade](https://github.com/tivac/modular-css/commit/5238ade))

<a name="14.2.1"></a>

## [14.2.1](https://github.com/tivac/modular-css/compare/v14.2.0...v14.2.1) (2018-08-01)

**Note:** Version bump only for package modular-css-rollup

<a name="14.2.0"></a>

# [14.2.0](https://github.com/tivac/modular-css/compare/v14.1.0...v14.2.0) (2018-07-25)

### Bug Fixes

- External map references ([#457](https://github.com/tivac/modular-css/issues/457)) ([2d3257e](https://github.com/tivac/modular-css/commit/2d3257e)), closes [#455](https://github.com/tivac/modular-css/issues/455)

<a name="14.1.0"></a>

# [14.1.0](https://github.com/tivac/modular-css/compare/v14.0.1...v14.1.0) (2018-07-18)

### Features

- add rollup option to export styles ([#453](https://github.com/tivac/modular-css/issues/453)) ([f0d4e43](https://github.com/tivac/modular-css/commit/f0d4e43))

<a name="14.0.1"></a>

## [14.0.1](https://github.com/tivac/modular-css/compare/v14.0.0...v14.0.1) (2018-07-16)

**Note:** Version bump only for package modular-css-rollup

<a name="14.0.0"></a>

# [14.0.0](https://github.com/tivac/modular-css/compare/v13.0.0...v14.0.0) (2018-07-13)

### Bug Fixes

- tighten up rollup bundles ([#450](https://github.com/tivac/modular-css/issues/450)) ([e7170d1](https://github.com/tivac/modular-css/commit/e7170d1))

### BREAKING CHANGES

- Common chunks will only be created if necessary now.

<a name="13.0.0"></a>

# [13.0.0](https://github.com/tivac/modular-css/compare/v12.1.3...v13.0.0) (2018-07-13)

### Bug Fixes

- Rollup rebuilds in watch mode ([#449](https://github.com/tivac/modular-css/issues/449)) ([d2eefec](https://github.com/tivac/modular-css/commit/d2eefec))
- support no assetFileNames configuration ([#448](https://github.com/tivac/modular-css/issues/448)) ([9e495dc](https://github.com/tivac/modular-css/commit/9e495dc)), closes [#447](https://github.com/tivac/modular-css/issues/447)

### BREAKING CHANGES

- `Processor.remove()` no longer removes the specified files AND their dependencies.

<a name="12.1.3"></a>

## [12.1.3](https://github.com/tivac/modular-css/compare/v12.1.2...v12.1.3) (2018-07-05)

### Bug Fixes

- Actually fix erroneous deletes from rollup ([caee07d](https://github.com/tivac/modular-css/commit/caee07d))

<a name="12.1.2"></a>

## [12.1.2](https://github.com/tivac/modular-css/compare/v12.1.0...v12.1.2) (2018-07-05)

### Bug Fixes

- Improve rollup dependency removal ([#442](https://github.com/tivac/modular-css/issues/442)) ([fb6c61a](https://github.com/tivac/modular-css/commit/fb6c61a)), closes [#441](https://github.com/tivac/modular-css/issues/441)

<a name="12.1.1"></a>

## [12.1.1](https://github.com/tivac/modular-css/compare/v12.1.0...v12.1.1) (2018-07-05)

### Bug Fixes

- Improve rollup dependency removal ([#442](https://github.com/tivac/modular-css/issues/442)) ([fb6c61a](https://github.com/tivac/modular-css/commit/fb6c61a)), closes [#441](https://github.com/tivac/modular-css/issues/441)

<a name="12.1.0"></a>

# [12.1.0](https://github.com/tivac/modular-css/compare/v12.0.2...v12.1.0) (2018-06-26)

### Features

- rollup transform dependencies support ([#438](https://github.com/tivac/modular-css/issues/438)) ([7347d8f](https://github.com/tivac/modular-css/commit/7347d8f))

<a name="12.0.2"></a>

## [12.0.2](https://github.com/tivac/modular-css/compare/v12.0.1...v12.0.2) (2018-06-22)

**Note:** Version bump only for package modular-css-rollup

<a name="12.0.1"></a>

## [12.0.1](https://github.com/tivac/modular-css/compare/v12.0.0...v12.0.1) (2018-06-13)

### Bug Fixes

- .emitAsset() can't be called twice now ([24e6562](https://github.com/tivac/modular-css/commit/24e6562))

<a name="12.0.0"></a>

# [12.0.0](https://github.com/tivac/modular-css/compare/v11.0.0...v12.0.0) (2018-06-08)

### Features

- rework svelte & rollup ([#430](https://github.com/tivac/modular-css/issues/430)) ([c80dafe](https://github.com/tivac/modular-css/commit/c80dafe))

### BREAKING CHANGES

- - `modular-css-svelte` no longer has a custom rollup integration, use `modular-css-rollup` instead

* `modular-css-rollup` now supports a `common` option that will handle outputting any CSS that was removed from chunks due to treeshaking.
* `modular-css-rollup` accepts a new `processor` option that is expected to be a fully-configured & instantiated instance of `Processor` from `modular-css-core`.

<a name="11.0.0"></a>

# [11.0.0](https://github.com/tivac/modular-css/compare/v10.1.0...v11.0.0) (2018-06-07)

### Features

- support for rollup@0.60.0 api ([#429](https://github.com/tivac/modular-css/issues/429)) ([f731e9b](https://github.com/tivac/modular-css/commit/f731e9b))

### BREAKING CHANGES

- This will break compatibility with all versions of rollup < 0.60.0

<a name="10.1.0"></a>

# [10.1.0](https://github.com/tivac/modular-css/compare/v10.0.0...v10.1.0) (2018-06-03)

**Note:** Version bump only for package modular-css-rollup

<a name="10.0.0"></a>

# [10.0.0](https://github.com/tivac/modular-css/compare/v9.0.0...v10.0.0) (2018-05-02)

### Bug Fixes

- adding new files w/ rollup shouldn't error ([#422](https://github.com/tivac/modular-css/issues/422)) ([67e1707](https://github.com/tivac/modular-css/commit/67e1707)), closes [#421](https://github.com/tivac/modular-css/issues/421)

### BREAKING CHANGES

- Processor.remove now always returns an array. If
  nothing was removed the array will be empty.

<a name="9.0.0"></a>

# [9.0.0](https://github.com/tivac/modular-css/compare/v8.2.0...v9.0.0) (2018-04-25)

### Features

- svelte v2 support ([9c48aef](https://github.com/tivac/modular-css/commit/9c48aef))

### BREAKING CHANGES

- svelte template syntax changed in v2, and it is now the only supported syntax.

<a name="8.1.0"></a>

# [8.1.0](https://github.com/tivac/modular-css/compare/v8.0.3...v8.1.0) (2018-02-21)

**Note:** Version bump only for package modular-css-rollup

<a name="8.0.2"></a>

## [8.0.2](https://github.com/tivac/modular-css/compare/v8.0.0...v8.0.2) (2018-02-16)

### Bug Fixes

- Correctly support named exports of [@value](https://github.com/value) ([#399](https://github.com/tivac/modular-css/issues/399)) ([166bfb2](https://github.com/tivac/modular-css/commit/166bfb2))

<a name="8.0.0"></a>

# [8.0.0](https://github.com/tivac/modular-css/compare/v7.2.0...v8.0.0) (2018-02-09)

### Features

- External source maps ([#326](https://github.com/tivac/modular-css/issues/326)) ([8df5baa](https://github.com/tivac/modular-css/commit/8df5baa))

<a name="7.2.0"></a>

# [7.2.0](https://github.com/tivac/modular-css/compare/v7.1.0...v7.2.0) (2017-12-13)

### Bug Fixes

- rollup watching loses file contents ([#377](https://github.com/tivac/modular-css/issues/377)) ([347ee8d](https://github.com/tivac/modular-css/commit/347ee8d))

<a name="7.1.0"></a>

# [7.1.0](https://github.com/tivac/modular-css/compare/v7.0.0...v7.1.0) (2017-12-11)

### Bug Fixes

- onwrite not returning the promise ([9ab15de](https://github.com/tivac/modular-css/commit/9ab15de))

### Features

- Svelte preprocess support ([#374](https://github.com/tivac/modular-css/issues/374)) ([0216a0c](https://github.com/tivac/modular-css/commit/0216a0c))

<a name="7.0.0"></a>

# [7.0.0](https://github.com/tivac/modular-css/compare/v6.1.0...v7.0.0) (2017-11-16)

**Note:** Version bump only for package modular-css-rollup

# 5.2.0

- feat: Option to disable named exports (#304)

# 4.1.4

- fix: avoid dependencies going missing with rollup (#266)

# 4.0.0

- refactor: convert to separate packages using lerna (#253)
