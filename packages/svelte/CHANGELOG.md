# Change Log

## 29.0.10

### Patch Changes

- Updated dependencies [[`c2145e6`](https://github.com/tivac/modular-css/commit/c2145e6c9111f00c9e64884e163a18479b131794)]:
  - @modular-css/processor@29.3.3

## 29.0.9

### Patch Changes

- Updated dependencies [[`c04459f`](https://github.com/tivac/modular-css/commit/c04459f969b38f53eb4b918b3a334266d7d0a9b8)]:
  - @modular-css/processor@29.3.2

## 29.0.8

### Patch Changes

- Updated dependencies [[`277e660`](https://github.com/tivac/modular-css/commit/277e660850a862dc3bb04cf433d75f11b299e269)]:
  - @modular-css/processor@29.3.1

## 29.0.7

### Patch Changes

- Updated dependencies [[`d530d02`](https://github.com/tivac/modular-css/commit/d530d02535ba146cfc92727524e1f6c10eceb090)]:
  - @modular-css/processor@29.3.0

## 29.0.6

### Patch Changes

- Updated dependencies [[`4bfb323`](https://github.com/tivac/modular-css/commit/4bfb323396a44a5b85a4af21ffd68edfe448c0a6)]:
  - @modular-css/processor@29.2.0

## 29.0.5

### Patch Changes

- Updated dependencies [[`46b1362`](https://github.com/tivac/modular-css/commit/46b136291191166de309193b08ce66ded2d74431)]:
  - @modular-css/processor@29.1.0

## 29.0.4

### Patch Changes

- Updated dependencies [[`d9db40b`](https://github.com/tivac/modular-css/commit/d9db40b08355ec13b7929edcb27dd1bc58454513)]:
  - @modular-css/processor@29.0.4

## 29.0.3

### Patch Changes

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

## 28.2.2

### Patch Changes

- [#892](https://github.com/tivac/modular-css/pull/892) [`8983ec7`](https://github.com/tivac/modular-css/commit/8983ec74fe945f2859c4078e66ef15095a75f9be) Thanks [@plesiecki](https://github.com/plesiecki)! - Fix an issue where composition information could be returned out of order

- Updated dependencies [[`8983ec7`](https://github.com/tivac/modular-css/commit/8983ec74fe945f2859c4078e66ef15095a75f9be)]:
  - @modular-css/processor@28.1.5

## 28.2.1

### Patch Changes

- Updated dependencies [[`daa9c53`](https://github.com/tivac/modular-css/commit/daa9c535e19f434e651fcbbbaf7cf48fa7b481ae)]:
  - @modular-css/processor@28.1.4

## 28.2.0

### Minor Changes

- [#877](https://github.com/tivac/modular-css/pull/877) [`a129f60`](https://github.com/tivac/modular-css/commit/a129f600f2d6277b0d0b704747ca8b6f675867f9) Thanks [@tivac](https://github.com/tivac)! - Finally added support for unquoted `class={css.foo}` references. This had been needed for a long time time and I'm happy it's finally here!

  Quoted `class="{css.foo}"` style conyinues to be supported as well, along with bare references both in template and `<script>` blocks.

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [28.1.3](https://github.com/tivac/modular-css/compare/v28.1.2...v28.1.3) (2022-06-15)

**Note:** Version bump only for package @modular-css/svelte

## [28.1.2](https://github.com/tivac/modular-css/compare/v28.1.1...v28.1.2) (2022-05-25)

### Bug Fixes

- safer </script> regexes ([#835](https://github.com/tivac/modular-css/issues/835)) ([ca589f6](https://github.com/tivac/modular-css/commit/ca589f6ffd5c7219d464a8a7381f32883c6b661f))

# [28.1.0](https://github.com/tivac/modular-css/compare/v28.0.0...v28.1.0) (2022-03-11)

### Features

- **svelte:** check every <script> ([#819](https://github.com/tivac/modular-css/issues/819)) ([e3be450](https://github.com/tivac/modular-css/commit/e3be4503ff737ebf094118d822a4d484006041c0)), closes [#818](https://github.com/tivac/modular-css/issues/818)

# [28.0.0](https://github.com/tivac/modular-css/compare/v27.2.0...v28.0.0) (2022-02-25)

### Code Refactoring

- **svelte:** <style> tags need type="text/m-css" ([713b107](https://github.com/tivac/modular-css/commit/713b10716d33829cdc1a796e557348dcb2f8450f))
- **svelte:** break apart a bit ([5f74c1e](https://github.com/tivac/modular-css/commit/5f74c1eefc38af3627ac19847fa288dff2b1155a))

### Features

- **svelte:** parses imports now ([a4023a1](https://github.com/tivac/modular-css/commit/a4023a1a5f671ffff2d3b420e059860012d5b7f9))

### BREAKING CHANGES

- **svelte:** Having both `<style type="text/m-css">` **and** a `<link>` element in a component will no longer throw. `<style>` takes precedence over `<link>`.
- **svelte:** Previous all `<style>` tags would be transformed, now only ones that have `type="text/m-css"` on them will be transformed.

# [27.2.0](https://github.com/tivac/modular-css/compare/v27.1.1...v27.2.0) (2022-02-13)

### Bug Fixes

- **svelte:** escape regex characters ([9345aed](https://github.com/tivac/modular-css/commit/9345aeddb6147d228fd6c973f7411f29bf2a3730))

# [27.1.0](https://github.com/tivac/modular-css/compare/v27.0.3...v27.1.0) (2022-02-03)

### Bug Fixes

- **svelte:** support non .css extensions ([8bf5a18](https://github.com/tivac/modular-css/commit/8bf5a180caf9f4d8445f5596c9f16833cdcb6783))

## [27.0.3](https://github.com/tivac/modular-css/compare/v26.0.0...v27.0.3) (2021-12-17)

### Bug Fixes

- **www:** get REPL working again ([#797](https://github.com/tivac/modular-css/issues/797)) ([c6ffbb5](https://github.com/tivac/modular-css/commit/c6ffbb54a025f4809c7a6a9d12606e54fa1d2d28))

### Code Refactoring

- postcss8 native support ([#795](https://github.com/tivac/modular-css/issues/795)) ([331b833](https://github.com/tivac/modular-css/commit/331b833e8de6a4f952be0735441c5d7589aa2ed0))

### BREAKING CHANGES

- - Only supports `postcss@8` and higher

* `composes` and `@values` that reference other entries will need to be listed in dependency order.

## [27.0.2](https://github.com/tivac/modular-css/compare/v27.0.1...v27.0.2) (2021-07-18)

**Note:** Version bump only for package @modular-css/svelte

## [27.0.1](https://github.com/tivac/modular-css/compare/v27.0.0...v27.0.1) (2021-07-18)

### Bug Fixes

- **www:** get REPL working again ([#797](https://github.com/tivac/modular-css/issues/797)) ([c6ffbb5](https://github.com/tivac/modular-css/commit/c6ffbb54a025f4809c7a6a9d12606e54fa1d2d28))

# [27.0.0](https://github.com/tivac/modular-css/compare/v26.0.0...v27.0.0) (2021-07-06)

**Note:** Version bump only for package @modular-css/svelte

# [26.0.0](https://github.com/tivac/modular-css/compare/v25.8.2...v26.0.0) (2021-02-25)

### Bug Fixes

- **svelte:** Match missed classes to word boundaries ([#780](https://github.com/tivac/modular-css/issues/780)) ([#783](https://github.com/tivac/modular-css/issues/783)) ([1ac9af5](https://github.com/tivac/modular-css/commit/1ac9af5f1bf679e677b6fd1e7631802d3db56551))

### Features

- fine-grained dependency tracking ([597ae42](https://github.com/tivac/modular-css/commit/597ae42183b4c15bee368609a84e4e991b497e30))

## [25.8.2](https://github.com/tivac/modular-css/compare/v25.8.1...v25.8.2) (2020-09-02)

**Note:** Version bump only for package @modular-css/svelte

# [25.8.0](https://github.com/tivac/modular-css/compare/v25.7.0...v25.8.0) (2020-06-29)

### Features

- **svelte:** warn on non ".css" <link href> ([#766](https://github.com/tivac/modular-css/issues/766)) ([1ac0e4d](https://github.com/tivac/modular-css/commit/1ac0e4dde2f995f3b422d1d14bbece066c2704f9))

# [25.7.0](https://github.com/tivac/modular-css/compare/v25.6.0...v25.7.0) (2020-05-15)

**Note:** Version bump only for package @modular-css/svelte

# [25.6.0](https://github.com/tivac/modular-css/compare/v25.4.1...v25.6.0) (2020-04-21)

### Bug Fixes

- **svelte:** case-sensitive matching on <link> ([#744](https://github.com/tivac/modular-css/issues/744)) ([8577e3f](https://github.com/tivac/modular-css/commit/8577e3f3bf8c151192ad71df940dcafcc58a1dd7)), closes [#711](https://github.com/tivac/modular-css/issues/711)

### Features

- **website:** port site to svelte3 ([35e7a96](https://github.com/tivac/modular-css/commit/35e7a9677d700772cb6f9a06e35d2b14b0283494))

# [25.5.0](https://github.com/tivac/modular-css/compare/v25.4.1...v25.5.0) (2020-03-09)

### Features

- **website:** port site to svelte3 ([35e7a96](https://github.com/tivac/modular-css/commit/35e7a9677d700772cb6f9a06e35d2b14b0283494))

## [25.4.1](https://github.com/tivac/modular-css/compare/v25.4.0...v25.4.1) (2020-02-12)

**Note:** Version bump only for package @modular-css/svelte

# [25.4.0](https://github.com/tivac/modular-css/compare/v25.3.1...v25.4.0) (2020-02-05)

**Note:** Version bump only for package @modular-css/svelte

## [25.3.1](https://github.com/tivac/modular-css/compare/v25.3.0...v25.3.1) (2020-01-23)

**Note:** Version bump only for package @modular-css/svelte

# [25.3.0](https://github.com/tivac/modular-css/compare/v25.2.0...v25.3.0) (2019-11-26)

### Features

- **svelte:** warn on unquoted class attributes ([#690](https://github.com/tivac/modular-css/issues/690)) ([846f4db](https://github.com/tivac/modular-css/commit/846f4db))

# [25.2.0](https://github.com/tivac/modular-css/compare/v25.1.0...v25.2.0) (2019-10-30)

### Features

- Custom file reader api ([#671](https://github.com/tivac/modular-css/issues/671)) ([f1865c9](https://github.com/tivac/modular-css/commit/f1865c9))
- **processor:** add processor.resolve() ([#681](https://github.com/tivac/modular-css/issues/681)) ([2c5a51d](https://github.com/tivac/modular-css/commit/2c5a51d)), closes [#679](https://github.com/tivac/modular-css/issues/679)

# [25.1.0](https://github.com/tivac/modular-css/compare/v25.0.0...v25.1.0) (2019-09-23)

**Note:** Version bump only for package @modular-css/svelte

# [25.0.0](https://github.com/tivac/modular-css/compare/v24.2.2...v25.0.0) (2019-09-16)

**Note:** Version bump only for package @modular-css/svelte

## [24.2.2](https://github.com/tivac/modular-css/compare/v24.2.0...v24.2.2) (2019-07-08)

**Note:** Version bump only for package @modular-css/svelte

# [24.2.0](https://github.com/tivac/modular-css/compare/v24.1.0...v24.2.0) (2019-07-06)

**Note:** Version bump only for package @modular-css/svelte

# [24.1.0](https://github.com/tivac/modular-css/compare/v24.0.1...v24.1.0) (2019-06-17)

**Note:** Version bump only for package @modular-css/svelte

## [24.0.1](https://github.com/tivac/modular-css/compare/v24.0.0...v24.0.1) (2019-05-29)

**Note:** Version bump only for package @modular-css/svelte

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

**Note:** Version bump only for package @modular-css/svelte

## [23.0.2](https://github.com/tivac/modular-css/compare/v23.0.1...v23.0.2) (2019-03-29)

**Note:** Version bump only for package @modular-css/svelte

## [23.0.1](https://github.com/tivac/modular-css/compare/v23.0.0...v23.0.1) (2019-03-29)

### Bug Fixes

- replace multiple missing values ([#576](https://github.com/tivac/modular-css/issues/576)) ([d48ac67](https://github.com/tivac/modular-css/commit/d48ac67)), closes [#575](https://github.com/tivac/modular-css/issues/575) [#575](https://github.com/tivac/modular-css/issues/575)

# [23.0.0](https://github.com/tivac/modular-css/compare/v22.3.0...v23.0.0) (2019-03-28)

### Features

- replacing missing css.fooga with stringified version ([#574](https://github.com/tivac/modular-css/issues/574)) ([2084b62](https://github.com/tivac/modular-css/commit/2084b62))

### BREAKING CHANGES

- Previously missing css.fooga references would be left as-is, now they're wrapped in quotes to prevent them from causing JS errors. If you want missing classes to break things you should enable strict mode. Also no longer injecting a `<script>` block just to import css if there isn't already a `<script>` block defined in the module.

## [22.1.4](https://github.com/tivac/modular-css/compare/v22.1.3...v22.1.4) (2019-02-16)

### Bug Fixes

- add homepage & repo directory fields ([f9c1606](https://github.com/tivac/modular-css/commit/f9c1606))

## [22.1.2](https://github.com/tivac/modular-css/compare/v22.1.1...v22.1.2) (2019-02-09)

### Bug Fixes

- dependency processing race condition ([#565](https://github.com/tivac/modular-css/issues/565)) ([436c1c8](https://github.com/tivac/modular-css/commit/436c1c8))

# [22.1.0](https://github.com/tivac/modular-css/compare/v22.0.2...v22.1.0) (2019-02-06)

### Bug Fixes

- invalidate files when they're changed ([cb34c08](https://github.com/tivac/modular-css/commit/cb34c08))
- remove newlines after composes ([#561](https://github.com/tivac/modular-css/issues/561)) ([23569dc](https://github.com/tivac/modular-css/commit/23569dc))

### Features

- svelte processor arg & improved test coverage ([#558](https://github.com/tivac/modular-css/issues/558)) ([7655d72](https://github.com/tivac/modular-css/commit/7655d72))

## [22.0.1](https://github.com/tivac/modular-css/compare/v22.0.0...v22.0.1) (2019-01-27)

**Note:** Version bump only for package @modular-css/svelte

# [22.0.0](https://github.com/tivac/modular-css/compare/v21.2.1...v22.0.0) (2019-01-25)

**Note:** Version bump only for package @modular-css/svelte

## [21.2.1](https://github.com/tivac/modular-css/compare/v21.2.0...v21.2.1) (2019-01-24)

### Bug Fixes

- ignore URLs in <link href> ([#553](https://github.com/tivac/modular-css/issues/553)) ([16ec1d9](https://github.com/tivac/modular-css/commit/16ec1d9))

# [21.2.0](https://github.com/tivac/modular-css/compare/v21.1.2...v21.2.0) (2019-01-24)

**Note:** Version bump only for package @modular-css/svelte

## [21.1.1](https://github.com/tivac/modular-css/compare/v21.1.0...v21.1.1) (2019-01-21)

**Note:** Version bump only for package @modular-css/svelte

# [21.0.0](https://github.com/tivac/modular-css/compare/v20.0.1...v21.0.0) (2019-01-18)

**Note:** Version bump only for package @modular-css/svelte

# [20.0.0](https://github.com/tivac/modular-css/compare/v19.2.0...v20.0.0) (2019-01-15)

**Note:** Version bump only for package @modular-css/svelte

# [19.1.0](https://github.com/tivac/modular-css/compare/v19.0.0...v19.1.0) (2019-01-10)

**Note:** Version bump only for package @modular-css/svelte

# [19.0.0](https://github.com/tivac/modular-css/compare/v18.0.0...v19.0.0) (2019-01-01)

**Note:** Version bump only for package @modular-css/svelte

# [18.0.0](https://github.com/tivac/modular-css/compare/v17.1.2...v18.0.0) (2018-12-22)

### Features

- Rework rollup support ([#531](https://github.com/tivac/modular-css/issues/531)) ([fce87fe](https://github.com/tivac/modular-css/commit/fce87fe))

### BREAKING CHANGES

- changed rollup plugin CSS output so it better matches rollup output chunk format & bumped minimum rollup version to 0.68.0

## [17.1.2](https://github.com/tivac/modular-css/compare/v17.1.1...v17.1.2) (2018-11-26)

### Bug Fixes

- path casing ([#528](https://github.com/tivac/modular-css/issues/528)) ([2d4af90](https://github.com/tivac/modular-css/commit/2d4af90))

## [17.1.1](https://github.com/tivac/modular-css/compare/v17.1.0...v17.1.1) (2018-11-08)

### Bug Fixes

- tweak value support in svelte preprocessor ([7cc0f22](https://github.com/tivac/modular-css/commit/7cc0f22))

# [17.1.0](https://github.com/tivac/modular-css/compare/v17.0.0...v17.1.0) (2018-10-24)

### Features

- Rework svelte for race-condition fix ([#524](https://github.com/tivac/modular-css/issues/524)) ([9d465db](https://github.com/tivac/modular-css/commit/9d465db))

# [17.0.0](https://github.com/tivac/modular-css/compare/v16.2.0...v17.0.0) (2018-10-22)

### Features

- rework svelte as class, disable default removal ([a6e3ee6](https://github.com/tivac/modular-css/commit/a6e3ee6)), closes [#522](https://github.com/tivac/modular-css/issues/522)

### BREAKING CHANGES

- if you want to remove files as they're re-processed (for standalone usage, for instance), you'll now need to pass `{ clean : true }`.

# [16.2.0](https://github.com/tivac/modular-css/compare/v16.1.0...v16.2.0) (2018-10-12)

### Features

- Add verbose option to rollup & svelte ([#521](https://github.com/tivac/modular-css/issues/521)) ([0706e3d](https://github.com/tivac/modular-css/commit/0706e3d)), closes [#520](https://github.com/tivac/modular-css/issues/520)

<a name="16.1.0"></a>

# [16.1.0](https://github.com/tivac/modular-css/compare/v16.0.0...v16.1.0) (2018-09-21)

**Note:** Version bump only for package @modular-css/svelte

<a name="16.0.0"></a>

# [16.0.0](https://github.com/tivac/modular-css/compare/v15.0.1...v16.0.0) (2018-09-01)

### Chores

- move all packages under modular-css org ([50341f7](https://github.com/tivac/modular-css/commit/50341f7))

### BREAKING CHANGES

- All package names have changed!

<a name="15.0.1"></a>

## [15.0.1](https://github.com/tivac/modular-css/compare/v15.0.0...v15.0.1) (2018-08-29)

### Bug Fixes

- modular-css-svelte handles empty CSS files ([#513](https://github.com/tivac/modular-css/issues/513)) ([78ba84b](https://github.com/tivac/modular-css/commit/78ba84b)), closes [#512](https://github.com/tivac/modular-css/issues/512)

<a name="15.0.0"></a>

# [15.0.0](https://github.com/tivac/modular-css/compare/v14.4.0...v15.0.0) (2018-08-28)

**Note:** Version bump only for package modular-css-svelte

<a name="14.4.0"></a>

# [14.4.0](https://github.com/tivac/modular-css/compare/v14.3.0...v14.4.0) (2018-08-10)

**Note:** Version bump only for package modular-css-svelte

<a name="14.3.0"></a>

# [14.3.0](https://github.com/tivac/modular-css/compare/v14.2.1...v14.3.0) (2018-08-09)

**Note:** Version bump only for package modular-css-svelte

<a name="14.2.1"></a>

## [14.2.1](https://github.com/tivac/modular-css/compare/v14.2.0...v14.2.1) (2018-08-01)

### Bug Fixes

- remove files when re-preprocessing for svelte ([#463](https://github.com/tivac/modular-css/issues/463)) ([113cfa1](https://github.com/tivac/modular-css/commit/113cfa1)), closes [#462](https://github.com/tivac/modular-css/issues/462)

<a name="14.2.0"></a>

# [14.2.0](https://github.com/tivac/modular-css/compare/v14.1.0...v14.2.0) (2018-07-25)

**Note:** Version bump only for package modular-css-svelte

<a name="14.1.0"></a>

# [14.1.0](https://github.com/tivac/modular-css/compare/v14.0.1...v14.1.0) (2018-07-18)

**Note:** Version bump only for package modular-css-svelte

<a name="14.0.1"></a>

## [14.0.1](https://github.com/tivac/modular-css/compare/v14.0.0...v14.0.1) (2018-07-16)

**Note:** Version bump only for package modular-css-svelte

<a name="14.0.0"></a>

# [14.0.0](https://github.com/tivac/modular-css/compare/v13.0.0...v14.0.0) (2018-07-13)

**Note:** Version bump only for package modular-css-svelte

<a name="13.0.0"></a>

# [13.0.0](https://github.com/tivac/modular-css/compare/v12.1.3...v13.0.0) (2018-07-13)

### Bug Fixes

- Rollup rebuilds in watch mode ([#449](https://github.com/tivac/modular-css/issues/449)) ([d2eefec](https://github.com/tivac/modular-css/commit/d2eefec))

### Features

- emit warnings on missing keys ([#445](https://github.com/tivac/modular-css/issues/445)) ([9cc656b](https://github.com/tivac/modular-css/commit/9cc656b))

### BREAKING CHANGES

- `Processor.remove()` no longer removes the specified files AND their dependencies.

<a name="12.1.3"></a>

## [12.1.3](https://github.com/tivac/modular-css/compare/v12.1.2...v12.1.3) (2018-07-05)

**Note:** Version bump only for package modular-css-svelte

<a name="12.1.2"></a>

## [12.1.2](https://github.com/tivac/modular-css/compare/v12.1.0...v12.1.2) (2018-07-05)

**Note:** Version bump only for package modular-css-svelte

<a name="12.1.1"></a>

## [12.1.1](https://github.com/tivac/modular-css/compare/v12.1.0...v12.1.1) (2018-07-05)

**Note:** Version bump only for package modular-css-svelte

<a name="12.1.0"></a>

# [12.1.0](https://github.com/tivac/modular-css/compare/v12.0.2...v12.1.0) (2018-06-26)

**Note:** Version bump only for package modular-css-svelte

<a name="12.0.2"></a>

## [12.0.2](https://github.com/tivac/modular-css/compare/v12.0.1...v12.0.2) (2018-06-22)

### Bug Fixes

- Correct replacements of css.<key> values ([#436](https://github.com/tivac/modular-css/issues/436)) ([b4de308](https://github.com/tivac/modular-css/commit/b4de308))

<a name="12.0.1"></a>

## [12.0.1](https://github.com/tivac/modular-css/compare/v12.0.0...v12.0.1) (2018-06-13)

**Note:** Version bump only for package modular-css-svelte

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

**Note:** Version bump only for package modular-css-svelte

<a name="10.1.0"></a>

# [10.1.0](https://github.com/tivac/modular-css/compare/v10.0.0...v10.1.0) (2018-06-03)

### Features

- support <link> elements in svelte ([#426](https://github.com/tivac/modular-css/issues/426)) ([49f8f0a](https://github.com/tivac/modular-css/commit/49f8f0a))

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

<a name="8.2.0"></a>

# [8.2.0](https://github.com/tivac/modular-css/compare/v8.1.1...v8.2.0) (2018-03-08)

### Bug Fixes

- webpack tests ([#414](https://github.com/tivac/modular-css/issues/414)) ([d240805](https://github.com/tivac/modular-css/commit/d240805)), closes [#413](https://github.com/tivac/modular-css/issues/413)

<a name="8.1.0"></a>

# [8.1.0](https://github.com/tivac/modular-css/compare/v8.0.3...v8.1.0) (2018-02-21)

**Note:** Version bump only for package modular-css-svelte

<a name="8.0.2"></a>

## [8.0.2](https://github.com/tivac/modular-css/compare/v8.0.0...v8.0.2) (2018-02-16)

### Bug Fixes

- Correctly support named exports of [@value](https://github.com/value) ([#399](https://github.com/tivac/modular-css/issues/399)) ([166bfb2](https://github.com/tivac/modular-css/commit/166bfb2))

<a name="8.0.0"></a>

# [8.0.0](https://github.com/tivac/modular-css/compare/v7.2.0...v8.0.0) (2018-02-09)

### Features

- Exporting values. ([#396](https://github.com/tivac/modular-css/issues/396)) ([#398](https://github.com/tivac/modular-css/issues/398)) ([4a15d8f](https://github.com/tivac/modular-css/commit/4a15d8f))
- External source maps ([#326](https://github.com/tivac/modular-css/issues/326)) ([8df5baa](https://github.com/tivac/modular-css/commit/8df5baa))

### BREAKING CHANGES

- Values will now be exported alongside composed classes

<a name="7.2.0"></a>

# [7.2.0](https://github.com/tivac/modular-css/compare/v7.1.0...v7.2.0) (2017-12-13)

**Note:** Version bump only for package modular-css-svelte

<a name="7.1.0"></a>

# [7.1.0](https://github.com/tivac/modular-css/compare/v7.0.0...v7.1.0) (2017-12-11)

### Features

- Svelte preprocess support ([#374](https://github.com/tivac/modular-css/issues/374)) ([0216a0c](https://github.com/tivac/modular-css/commit/0216a0c))
