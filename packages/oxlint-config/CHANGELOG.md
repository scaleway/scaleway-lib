# Changelog

## 1.2.1

### Patch Changes

- [#4233](https://github.com/scaleway/scaleway-lib/pull/4233) [`29e1d36`](https://github.com/scaleway/scaleway-lib/commit/29e1d36e8c177f1ef4e6d4921f829cdfa35ce449) Thanks [@chambo-e](https://github.com/chambo-e)! - correct peerDeps to oxlint to >= 1.96.0

## 1.2.0

### Minor Changes

- [#4231](https://github.com/scaleway/scaleway-lib/pull/4231) [`734e5a7`](https://github.com/scaleway/scaleway-lib/commit/734e5a7af63df800af05a0dbecd37e57f801ee1b) Thanks [@chambo-e](https://github.com/chambo-e)! - Enable new rules:
  
  - `typescript/no-generated-empty-object-type`
  - `typescript/no-unsafe-class-instance-assignment`
  - `typescript/no-unsafe-enum-assignment`
  - `vitest/padding-around-after-each-blocks`
  - `vitest/padding-around-all`
  - `vitest/padding-around-before-all-blocks`
  - `vitest/padding-around-before-each-blocks`
  - `vitest/padding-around-describe-blocks`
  - `vitest/padding-around-expect-groups`
  
  All are set to `error`, so code that previously passed may now fail lint until fixed.

## 1.1.5

### Patch Changes

- [#3921](https://github.com/scaleway/scaleway-lib/pull/3921) [`02cafa7`](https://github.com/scaleway/scaleway-lib/commit/02cafa79c4cd93870f3188171b624bd3327bacce) Thanks [@chambo-e](https://github.com/chambo-e)! - disable import/unambiguous as it's useless with ts

- [#3916](https://github.com/scaleway/scaleway-lib/pull/3916) [`c4e4bea`](https://github.com/scaleway/scaleway-lib/commit/c4e4bea56e79804bd3bfcc4a15d0b6f309ef6cc1) Thanks [@alexandre-combemorel](https://github.com/alexandre-combemorel)! - change option nested call allowed to 4

- [#3922](https://github.com/scaleway/scaleway-lib/pull/3922) [`524a48b`](https://github.com/scaleway/scaleway-lib/commit/524a48b72ac19555a54f2827dab24c51aded2d32) Thanks [@chambo-e](https://github.com/chambo-e)! - set allowExpressions to true in react/jsx-no-useless-fragment

## 1.1.4

### Patch Changes

- [#3866](https://github.com/scaleway/scaleway-lib/pull/3866) [`1b2c027`](https://github.com/scaleway/scaleway-lib/commit/1b2c027b04b4cd511d8e1fabecbaa86241b82312) Thanks [@chambo-e](https://github.com/chambo-e)! - increase react/jsx-max-depth to 8

## 1.1.3

### Patch Changes

- [#3852](https://github.com/scaleway/scaleway-lib/pull/3852) [`2de0308`](https://github.com/scaleway/scaleway-lib/commit/2de0308deef8faceb6d6eac37b23f79555b0133f) Thanks [@chambo-e](https://github.com/chambo-e)! - disable jsx-no-literals and scope vitest to test files only

## 1.1.2

### Patch Changes

- [#3822](https://github.com/scaleway/scaleway-lib/pull/3822) [`83410fe`](https://github.com/scaleway/scaleway-lib/commit/83410fed2c42da5898dcc3ecdcb1ab37d456df9b) Thanks [@chambo-e](https://github.com/chambo-e)! - disable react/jsx-no-literals in tests files

- [#3829](https://github.com/scaleway/scaleway-lib/pull/3829) [`52cab65`](https://github.com/scaleway/scaleway-lib/commit/52cab65f3d1f2620eec1ae270c2fc489694c68b3) Thanks [@chambo-e](https://github.com/chambo-e)! - typescript/strict-boolean-expressions is now more flexible and only checks for bool/any/enums

## 1.1.1

### Patch Changes

- [#3820](https://github.com/scaleway/scaleway-lib/pull/3820) [`384bce4`](https://github.com/scaleway/scaleway-lib/commit/384bce4a5fc1a007e3df2dcdcd1733ef4cc72f7a) Thanks [@chambo-e](https://github.com/chambo-e)! - disable unicorn/number-literal-case due to https://github.com/oxc-project/oxc/issues/21949

- [#3814](https://github.com/scaleway/scaleway-lib/pull/3814) [`72e5433`](https://github.com/scaleway/scaleway-lib/commit/72e543325c6a074854d1c27b022c68cd1aa88607) Thanks [@chambo-e](https://github.com/chambo-e)! - add { "requireFlag": "v" } on eslint/require-unicode-regexp

- [#3786](https://github.com/scaleway/scaleway-lib/pull/3786) [`c2435b3`](https://github.com/scaleway/scaleway-lib/commit/c2435b3c5f533a250e70cb51b9a32e8ab67ce8d0) Thanks [@renovate](https://github.com/apps/renovate)! - oxlint peerDeps >= 1.80

## 1.1.0

### Minor Changes

- [#3767](https://github.com/scaleway/scaleway-lib/pull/3767) [`b007acf`](https://github.com/scaleway/scaleway-lib/commit/b007acf8d5cafaf41dee0ceedf91b8492286c4e0) Thanks [@chambo-e](https://github.com/chambo-e)! - add react configs

## 1.0.1

### Patch Changes

- [#3700](https://github.com/scaleway/scaleway-lib/pull/3700) [`f548ce5`](https://github.com/scaleway/scaleway-lib/commit/f548ce546b17c688b76b42d30e2f8531d70f8301) Thanks [@chambo-e](https://github.com/chambo-e)! - disable vitest/warn-todo

- [#3702](https://github.com/scaleway/scaleway-lib/pull/3702) [`14fa445`](https://github.com/scaleway/scaleway-lib/commit/14fa4454485e6a1e5a368901a57d20c85620f758) Thanks [@chambo-e](https://github.com/chambo-e)! - Disable `checkUsedVariables` for the `unicorn/prefer-export-from` rule so it no longer flags re-exported used variables
  
  Disable vitest/prefer-lowercase-title
  
  Enforce unicorn/numeric-separators-style on decimals too

- [#3700](https://github.com/scaleway/scaleway-lib/pull/3700) [`f548ce5`](https://github.com/scaleway/scaleway-lib/commit/f548ce546b17c688b76b42d30e2f8531d70f8301) Thanks [@chambo-e](https://github.com/chambo-e)! - disable react-perf error

- [#3701](https://github.com/scaleway/scaleway-lib/pull/3701) [`8a95f7f`](https://github.com/scaleway/scaleway-lib/commit/8a95f7fbf074a969c1232a98feef56a63b1a9d66) Thanks [@chambo-e](https://github.com/chambo-e)! - set allowArgument: true for vitest/valid-title
  set multi for vitest/prefer-snapshot-hint

## 1.0.0

### Major Changes

- [#3634](https://github.com/scaleway/scaleway-lib/pull/3634) [`e77088b`](https://github.com/scaleway/scaleway-lib/commit/e77088ba9653469c2d7d78bd8ec45707ef16fe24) Thanks [@chambo-e](https://github.com/chambo-e)! - Reworked the package around a programmatic flat-config API. The legacy pre-built JSON configs (`configs/index.json`, `configs/react.json`, `configs/vitest.json`) and the previous `configs/` exports have been removed.

  The package now ships a compiled JavaScript API (`dist/index.js`) that you compose with oxlint's `defineConfig`:

  ```ts
  import { defineConfig } from "oxlint";
  import { base, ignorePatterns, react, vitest } from "@scaleway/oxlint-config";

  export default defineConfig({
    extends: [base, react, vitest],
    ignorePatterns,
  });
  ```

  New exports:

  - `base` — core rules for JavaScript/TypeScript projects (ESLint, import, Node.js, oxc, TypeScript, unicorn) with type-aware/type-checked linting enabled by default.
  - `react` — React, React performance, and jsx-a11y rules.
  - `vitest` — Vitest rules, scoped to test files.
  - `ignorePatterns` — default list of paths to ignore.

  This is a breaking change: the previous JSON-based configuration must be migrated to the new programmatic API. The `oxlint` peer dependency requirement has also been raised to `>=1.78.0`.

## 0.2.3

### Patch Changes

- [#3545](https://github.com/scaleway/scaleway-lib/pull/3545) [`b3d53ef`](https://github.com/scaleway/scaleway-lib/commit/b3d53ef217149b495fcb0a2b17a1e17acaf3cc71) Thanks [@philibea](https://github.com/philibea)! - chore update to 1.74.0

## 0.2.2

### Patch Changes

- [#3512](https://github.com/scaleway/scaleway-lib/pull/3512) [`7ce38db`](https://github.com/scaleway/scaleway-lib/commit/7ce38db7fee524c756bda673b8cf78ff1c39ffff) Thanks [@chambo-e](https://github.com/chambo-e)! - enable react/rules-of-hooks

## 0.2.1

### Patch Changes

- [#3501](https://github.com/scaleway/scaleway-lib/pull/3501) [`2e5a80e`](https://github.com/scaleway/scaleway-lib/commit/2e5a80e330c3573120d8b717b5761288c4d0301e) Thanks [@chambo-e](https://github.com/chambo-e)! - enable no-duplicate-imports

## 0.2.0

### Minor Changes

- [#3382](https://github.com/scaleway/scaleway-lib/pull/3382) [`09d9038`](https://github.com/scaleway/scaleway-lib/commit/09d9038c3f97b5ecfd850d51be130e9a90f71df2) Thanks [@chambo-e](https://github.com/chambo-e)! - do not enable whole oxlint categories

  typescript config has been merged with the main one

## 0.1.17

### Patch Changes

- [`9d4b8e1`](https://github.com/scaleway/scaleway-lib/commit/9d4b8e112f867c049c2bff339fa837ea3893bf58) Thanks [@chambo-e](https://github.com/chambo-e)! - properly set pnpm provenance

## 0.1.16

### Patch Changes

- [`df7a292`](https://github.com/scaleway/scaleway-lib/commit/df7a2925fafd5a7795ad915055b3a4c3bfd86ec5) Thanks [@chambo-e](https://github.com/chambo-e)! - add npm provenance

## 0.1.15

### Patch Changes

- [#3292](https://github.com/scaleway/scaleway-lib/pull/3292) [`d2fe16d`](https://github.com/scaleway/scaleway-lib/commit/d2fe16df1d846ec7eaed2a0a5503d0be1ae7214c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.63.0`.

## 0.1.14

### Patch Changes

- [#3244](https://github.com/scaleway/scaleway-lib/pull/3244) [`c80e11a`](https://github.com/scaleway/scaleway-lib/commit/c80e11a72054619f5cc03fc28f7fd55aa1b2f541) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.62.0`.

## 0.1.13

### Patch Changes

- [#3223](https://github.com/scaleway/scaleway-lib/pull/3223) [`53890b9`](https://github.com/scaleway/scaleway-lib/commit/53890b9b94cbaf8c95b2f9154830ddabad758e8e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.61.0`.

## 0.1.12

### Patch Changes

- [#3169](https://github.com/scaleway/scaleway-lib/pull/3169) [`eb7f247`](https://github.com/scaleway/scaleway-lib/commit/eb7f24724368e2f692063169d414f9596a9e9cfb) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.58.0`.

## 0.1.11

### Patch Changes

- [#3124](https://github.com/scaleway/scaleway-lib/pull/3124) [`d1ec785`](https://github.com/scaleway/scaleway-lib/commit/d1ec7856adbbc7516d6e6d519508f8569202a3f1) Thanks [@philibea](https://github.com/philibea)! - fix peer deps

- [#3109](https://github.com/scaleway/scaleway-lib/pull/3109) [`450896e`](https://github.com/scaleway/scaleway-lib/commit/450896eae627e01df6b0289217f6609282eff519) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.55.0`.

- [#3122](https://github.com/scaleway/scaleway-lib/pull/3122) [`9540562`](https://github.com/scaleway/scaleway-lib/commit/9540562b35b373d0f9461a857582aae4a8cd4850) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.56.0`.

## 0.1.10

### Patch Changes

- [#3094](https://github.com/scaleway/scaleway-lib/pull/3094) [`9a160bf`](https://github.com/scaleway/scaleway-lib/commit/9a160bfaea0e6b1ada10e13a87a86bde3f297ce0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.53.0`.

## 0.1.9

### Patch Changes

- [#3071](https://github.com/scaleway/scaleway-lib/pull/3071) [`52668c7`](https://github.com/scaleway/scaleway-lib/commit/52668c786553bc0d059d2e89d5e70f97bcf23d2c) Thanks [@renovate](https://github.com/apps/renovate)! - new config

## 0.1.8

### Patch Changes

- [#3023](https://github.com/scaleway/scaleway-lib/pull/3023) [`67b82c2`](https://github.com/scaleway/scaleway-lib/commit/67b82c2c9505790ecb14c0a78f921b71bb7ff803) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.42.0`.

## 0.1.7

### Patch Changes

- [#2990](https://github.com/scaleway/scaleway-lib/pull/2990) [`863d800`](https://github.com/scaleway/scaleway-lib/commit/863d8008306abea38c9fe1226b0fa978021067cb) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.42.0`.

## 0.1.6

### Patch Changes

- [#2948](https://github.com/scaleway/scaleway-lib/pull/2948) [`4e4b73a`](https://github.com/scaleway/scaleway-lib/commit/4e4b73a653c41e083eaec3aca61a1ba67bc327d7) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `eslint-plugin-oxlint` to `1.41.0`.
  Updated dependency `oxlint` to `1.41.0`.

## 0.1.5

### Patch Changes

- [#2931](https://github.com/scaleway/scaleway-lib/pull/2931) [`a05c487`](https://github.com/scaleway/scaleway-lib/commit/a05c48711c5804ae1f197c50e0b8418d29251564) Thanks [@philibea](https://github.com/philibea)! - Updated dependency `version` to `0.1.4`.

## 0.1.4

### Patch Changes

- [#2926](https://github.com/scaleway/scaleway-lib/pull/2926) [`00cc731`](https://github.com/scaleway/scaleway-lib/commit/00cc73137f24777fb20664c8a67fb9c9b61bc6a1) Thanks [@philibea](https://github.com/philibea)! - Release config of biome and oxlint

## 0.1.3

### Patch Changes

- [#2911](https://github.com/scaleway/scaleway-lib/pull/2911) [`691cff3`](https://github.com/scaleway/scaleway-lib/commit/691cff39d270edb211d7a1a7daa0db35224dfad6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `oxlint` to `1.36.0`.

## 0.1.2

### Patch Changes

- [`aba524c`](https://github.com/scaleway/scaleway-lib/commit/aba524c19b887ea924fb46d0a1227b6a04e371a9) Thanks [@renovate[bot]](https://github.com/renovate%5Bbot%5D)! - issue with repository git config package

## 0.1.1

### Patch Changes

- [#2893](https://github.com/scaleway/scaleway-lib/pull/2893) [`ddf5dec`](https://github.com/scaleway/scaleway-lib/commit/ddf5decd030deca4fcb3112529ca3b301adb224e) Thanks [@philibea](https://github.com/philibea)! - Add rules

## 0.1.0 (2025-12-24)

- Initial release
- Base configuration with core rules
- React-specific configuration
- TypeScript-specific configuration
