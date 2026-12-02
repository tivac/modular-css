# Change Log

## 29.1.8

### Patch Changes

- Updated dependencies [[`c2145e6`](https://github.com/tivac/modular-css/commit/c2145e6c9111f00c9e64884e163a18479b131794)]:
  - @modular-css/processor@29.3.3

## 29.1.7

### Patch Changes

- [#1177](https://github.com/tivac/modular-css/pull/1177) [`c04459f`](https://github.com/tivac/modular-css/commit/c04459f969b38f53eb4b918b3a334266d7d0a9b8) Thanks [@tivac](https://github.com/tivac)! - Fix: vite not refreshing output when `.mcss` files have a composed class removed

- Updated dependencies [[`c04459f`](https://github.com/tivac/modular-css/commit/c04459f969b38f53eb4b918b3a334266d7d0a9b8)]:
  - @modular-css/processor@29.3.2

## 29.1.6

### Patch Changes

- Updated dependencies [[`277e660`](https://github.com/tivac/modular-css/commit/277e660850a862dc3bb04cf433d75f11b299e269)]:
  - @modular-css/processor@29.3.1

## 29.1.5

### Patch Changes

- Updated dependencies [[`d530d02`](https://github.com/tivac/modular-css/commit/d530d02535ba146cfc92727524e1f6c10eceb090)]:
  - @modular-css/processor@29.3.0

## 29.1.4

### Patch Changes

- Updated dependencies [[`4bfb323`](https://github.com/tivac/modular-css/commit/4bfb323396a44a5b85a4af21ffd68edfe448c0a6)]:
  - @modular-css/processor@29.2.0

## 29.1.3

### Patch Changes

- [#1109](https://github.com/tivac/modular-css/pull/1109) [`c84470f`](https://github.com/tivac/modular-css/commit/c84470fc390ce20b45bd17a7d778a3dd2fea4f5c) Thanks [@tivac](https://github.com/tivac)! - fix: deconflict variable name for the root classes object in dev mode

  Otherwise if you have a class named `.data {}` in your CSS we output invalid JS

## 29.1.2

### Patch Changes

- Updated dependencies [[`46b1362`](https://github.com/tivac/modular-css/commit/46b136291191166de309193b08ce66ded2d74431)]:
  - @modular-css/processor@29.1.0

## 29.1.1

### Patch Changes

- [#1054](https://github.com/tivac/modular-css/pull/1054) [`21ac173`](https://github.com/tivac/modular-css/commit/21ac173110efaaac2aad503a1d5b6079b820000e) Thanks [@tivac](https://github.com/tivac)! - Corrected output when coverage is enabled so that it is valid JS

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

## 29.0.6

### Patch Changes

- Updated dependencies [[`d9db40b`](https://github.com/tivac/modular-css/commit/d9db40b08355ec13b7929edcb27dd1bc58454513)]:
  - @modular-css/processor@29.0.4

## 29.0.5

### Patch Changes

- [#1018](https://github.com/tivac/modular-css/pull/1018) [`e7e8249`](https://github.com/tivac/modular-css/commit/e7e8249b780320ace068b854fbd9dd8e2591de2c) Thanks [@hjhopp](https://github.com/hjhopp)! - Support `global()` classes in `composes` when converting CSS to JS for bundlers

## 29.0.3

### Patch Changes

- [#983](https://github.com/tivac/modular-css/pull/983) [`63af4ac3`](https://github.com/tivac/modular-css/commit/63af4ac3ee6380ede5396463fb0305bc14274d84) Thanks [@tivac](https://github.com/tivac)! - Ensure that aliased values get exported, fixing #982

  ```
  @value * as values from "./other-file.css";
  @value local: values.somevalue;
  ```

  Previously that `local` value wouldn't exist in the JS exports, it was mistakenly treated like the `values` external value.

  Also adds semi-colons to variable declarations in the generated JS for vite/rollup/webpack.

- Updated dependencies [[`63af4ac3`](https://github.com/tivac/modular-css/commit/63af4ac3ee6380ede5396463fb0305bc14274d84)]:
  - @modular-css/processor@29.0.3

## 29.0.2

### Patch Changes

- Updated dependencies [[`673df5d3`](https://github.com/tivac/modular-css/commit/673df5d345dead81f68eb6199757cfaf400f09a6)]:
  - @modular-css/processor@29.0.2

## 29.0.1

### Patch Changes

- Updated dependencies [[`edbbe96`](https://github.com/tivac/modular-css/commit/edbbe9667fa4333913bb95cd8c7e67f386f57054), [`ffab76d`](https://github.com/tivac/modular-css/commit/ffab76d4428211ba33e6f7a6d518618b5cfdef00)]:
  - @modular-css/processor@29.0.1

## 29.0.0

### Major Changes

- [`7488bb1`](https://github.com/tivac/modular-css/commit/7488bb12add1175e8c5a1be59ca97ea8207a9d98) Thanks [@tivac](https://github.com/tivac)! - All the various interfaces to `@modular-css/processor` need to be updated because of the breaking changes to composition rules in #926

### Patch Changes

- Updated dependencies [[`a61fa35`](https://github.com/tivac/modular-css/commit/a61fa35f81e0c5c181c425e596c27f017acd5096)]:
  - @modular-css/processor@29.0.0

## 28.4.1

### Patch Changes

- Updated dependencies [[`8983ec7`](https://github.com/tivac/modular-css/commit/8983ec74fe945f2859c4078e66ef15095a75f9be)]:
  - @modular-css/processor@28.1.5

## 28.4.0

### Minor Changes

- [#901](https://github.com/tivac/modular-css/pull/901) [`6070a76`](https://github.com/tivac/modular-css/commit/6070a7649a0a15cd47adafc087ddf900230171ca) Thanks [@plesiecki](https://github.com/plesiecki)! - Restore defaultExport support

  `defaultExport` got lost as an available option with the introduction of `@modular-css/css-to-js`, so @plesiecki was kind enough to bring it back.

## 28.3.0

### Minor Changes

- [#901](https://github.com/tivac/modular-css/pull/901) [`02bc885`](https://github.com/tivac/modular-css/commit/02bc88570045be3e6e23adff5411b6ad1883d104) Thanks [@plesiecki](https://github.com/plesiecki)! - New option to change type of variable declaration — `variableDeclaration` which defaults to `const`. Can be set to `var` if necessary, e.g. ES5 support.

## 28.2.4

### Patch Changes

- [#898](https://github.com/tivac/modular-css/pull/898) [`b1af909`](https://github.com/tivac/modular-css/commit/b1af909ceaa2dbc4b54c376b9ed5a14a824c6e89) Thanks [@plesiecki](https://github.com/plesiecki)! - Class ordering in `.css` files could lead to invalid identifiers being created, so always make sure every class defined in the `.css` file has a local JS identifier before building the string concatenation to represent composition.

## 28.2.3

### Patch Changes

- Updated dependencies [[`daa9c53`](https://github.com/tivac/modular-css/commit/daa9c535e19f434e651fcbbbaf7cf48fa7b481ae)]:
  - @modular-css/processor@28.1.4

## 28.2.2

### Patch Changes

- [#862](https://github.com/tivac/modular-css/pull/862) [`2a20cd5`](https://github.com/tivac/modular-css/commit/2a20cd528d3a1dd34d2f034400ce334aeffa09ec) Thanks [@tivac](https://github.com/tivac)! - Always use absolute paths internally

  Previously `@modular-css/css-to-js` would use the path as passed to it, which could cause issues with bundlers that passed relative paths (usually because of the use of aliases). Since the module already had to normalize paths to be absolute it will now use those absolute paths internally when looking up information from the `Processor` instance.

## 28.2.1

### Patch Changes

- [#860](https://github.com/tivac/modular-css/pull/860) [`c19671f`](https://github.com/tivac/modular-css/commit/c19671fb8c4798d98a79e6f1d09cfc26e8a12eb7) Thanks [@tivac](https://github.com/tivac)! - Handle `options.namedExport.warn` correctly

  Previously setting `namedExport.warn` to `false` would still return warnings in some cases. Now if disabled it truly doesn't warn you.

* [#860](https://github.com/tivac/modular-css/pull/860) [`c19671f`](https://github.com/tivac/modular-css/commit/c19671fb8c4798d98a79e6f1d09cfc26e8a12eb7) Thanks [@tivac](https://github.com/tivac)! - Prevent explosions on unknown `id`s

  `@modular-css/css-to-js` would throw an error if it was passed an `id` that didn't exist as a file in the `processor` instance. Now, that'll early out with reasonable-but-still-gross output and a warning.

- [#860](https://github.com/tivac/modular-css/pull/860) [`c19671f`](https://github.com/tivac/modular-css/commit/c19671fb8c4798d98a79e6f1d09cfc26e8a12eb7) Thanks [@tivac](https://github.com/tivac)! - Cleaner output if no named exports

  This package used to output an empty `export { }` block if there were no named exports from a `.css` file. That was silly, and has been rectified. While this does change the output in this case it isn't a breaking change, since there were never any named exports being written out in the first place.

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [28.2.0](https://github.com/tivac/modular-css/compare/v28.1.4...v28.2.0) (2022-06-20)

### Bug Fixes

- **css-to-js:** use const ([18e07f8](https://github.com/tivac/modular-css/commit/18e07f862b1f886e01a948e441f20416442c0e3f))

### Features

- **css-to-js:** abs vs rel imports ([162c0be](https://github.com/tivac/modular-css/commit/162c0be5b8537e1be6363522c298c7bdbbab79a8))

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

**Note:** Version bump only for package @modular-css/css-to-js

# [27.1.0](https://github.com/tivac/modular-css/compare/v27.0.3...v27.1.0) (2022-02-03)

### Features

- **css-to-js:** extract css-to-js from rollup ([85aac89](https://github.com/tivac/modular-css/commit/85aac8966adf73f22ed599fa3884db97530c208d))
- **vite:** vite plugin ([46c80da](https://github.com/tivac/modular-css/commit/46c80dab3c552b5ddf2c43683984d6c9112ecd39))
