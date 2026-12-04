# Change Log

## 4.1.0

### Minor Changes

- [#4195](https://github.com/scaleway/scaleway-lib/pull/4195) [`d3fb37d`](https://github.com/scaleway/scaleway-lib/commit/d3fb37d79a5634c7034115a00b3aa4c94898cefb) Thanks [@chambo-e](https://github.com/chambo-e)! - New `APOSTROPHE_ESCAPES_PLACEHOLDER` check: a single apostrophe directly before a placeholder (`l'{count}`) escapes it in ICU, rendering the literal text and never substituting the variable. The validator now reports it; doubling the apostrophe (`l''{count}`) keeps it a real apostrophe with a live placeholder.

### Patch Changes

- [#4195](https://github.com/scaleway/scaleway-lib/pull/4195) [`d3fb37d`](https://github.com/scaleway/scaleway-lib/commit/d3fb37d79a5634c7034115a00b3aa4c94898cefb) Thanks [@chambo-e](https://github.com/chambo-e)! - Malformed locale files now fail the run instead of being silently skipped with exit code 0: broken JSON reports `INVALID_JSON`, modules that fail to import report `IMPORT_FAILED`, missing default exports report `MISSING_DEFAULT_EXPORT`, and default exports that are not objects of string values — arrays included — report `INVALID_LOCALES_FILE`. Non-string values no longer surface as bogus ICU parser errors.

## 4.0.15

### Patch Changes

- [#4112](https://github.com/scaleway/scaleway-lib/pull/4112) [`e93d0e7`](https://github.com/scaleway/scaleway-lib/commit/e93d0e7efe81bf39c1d59952694be4564e597f79) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.23`.
  Updated dependency `intl-messageformat` to `12.1.5`.

## 4.0.14

### Patch Changes

- [#4032](https://github.com/scaleway/scaleway-lib/pull/4032) [`214b8fc`](https://github.com/scaleway/scaleway-lib/commit/214b8fc9bbc2c0f109520e577415e35eca5f30f0) Thanks [@chambo-e](https://github.com/chambo-e)! - Replace `tinyglobby` with Node's native `fs.glob`/`fsSync.glob` and drop the dependency.
  
  Performance recap (measured on the scaleway-lib tree: ~40k files, 96 gitignored entries; glob step only, median). File lists are identical to `tinyglobby` in every tested scenario, including symlinked files, gitignored directories with special characters and non-git fallbacks.
  
  - **validate-icu-locales**: broad pattern `4.3ms → 20.8ms`, literal directory argument `3.9ms → 34.6ms` (includes one `stat()` per symlink, needed to follow symlinks like `tinyglobby` did). Full glob step including the shared `git ls-files` call: `~62ms → ~78ms`.
  - **changesets-renovate**: `2.1ms → 6.9ms` — negligible next to the `git` subprocesses the CLI already runs.
  - **sync-peer-deps**: unchanged (`~7ms`).
  - **Cold start**: importing the glob library drops from `~5.5ms` (`tinyglobby` + `fdir` + `picomatch`) to `~0.7ms` (native), for every CLI invocation.
  
  Also measured end-to-end in the console (77 packages run `validate-icu` in CI; full CLI wall time, medians of 7 runs). Outputs were byte-identical to the published `tinyglobby` versions in every case, including the extglob pattern `{,!(node_modules)/**/}locales/{en,en-GB,fr,fr-FR}.{ts,json}`.
  
  - **validate-icu-locales**: `179.9ms → 186.7ms` per package run (`+4%`).
  - **sync-peer-deps**: `556.5ms → 528.6ms` across the whole repo, 117 `package.json` files (`−5%`).
  - **changesets-renovate**: `261.2ms → 253.7ms` on its no-changes path (`−3%`).

- [#4048](https://github.com/scaleway/scaleway-lib/pull/4048) [`0195c75`](https://github.com/scaleway/scaleway-lib/commit/0195c75a4ca15df8ec823a1b882b541c75d44c92) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.22`.
  Updated dependency `intl-messageformat` to `12.1.4`.

## 4.0.13

### Patch Changes

- [#3984](https://github.com/scaleway/scaleway-lib/pull/3984) [`041163d`](https://github.com/scaleway/scaleway-lib/commit/041163d90458a473f599a7060597427c1868c7b0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.21`.

## 4.0.12

### Patch Changes

- [#3909](https://github.com/scaleway/scaleway-lib/pull/3909) [`751ebf6`](https://github.com/scaleway/scaleway-lib/commit/751ebf64407c11c22d79b9931cc3f462bf7c6aa2) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.20`.
  Updated dependency `intl-messageformat` to `12.1.2`.

## 4.0.11

### Patch Changes

- [#3877](https://github.com/scaleway/scaleway-lib/pull/3877) [`8d6e79a`](https://github.com/scaleway/scaleway-lib/commit/8d6e79ac98d5d9cb544aefe6fbff4d5b42962105) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.19`.

## 4.0.10

### Patch Changes

- [#3855](https://github.com/scaleway/scaleway-lib/pull/3855) [`fb0d13c`](https://github.com/scaleway/scaleway-lib/commit/fb0d13cc97a04324cb571615a15e17a2d88338e8) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.18`.
  Updated dependency `intl-messageformat` to `11.2.15`.

## 4.0.9

### Patch Changes

- [#3639](https://github.com/scaleway/scaleway-lib/pull/3639) [`9ec0e82`](https://github.com/scaleway/scaleway-lib/commit/9ec0e828a0e6c17208711e4e3c4fff87d1c3f167) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.17`.
  Updated dependency `intl-messageformat` to `11.2.14`.

## 4.0.8

### Patch Changes

- [#3600](https://github.com/scaleway/scaleway-lib/pull/3600) [`a7a5cd1`](https://github.com/scaleway/scaleway-lib/commit/a7a5cd1fbcd8db44419250b86996b2788cc3b827) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.16`.
  Updated dependency `intl-messageformat` to `11.2.13`.

## 4.0.7

### Patch Changes

- [#3524](https://github.com/scaleway/scaleway-lib/pull/3524) [`cf830ff`](https://github.com/scaleway/scaleway-lib/commit/cf830ff88cac81929b8e7a57e2976de26c5ce32e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.14`.
  Updated dependency `intl-messageformat` to `11.2.11`.

- [#3539](https://github.com/scaleway/scaleway-lib/pull/3539) [`74ad954`](https://github.com/scaleway/scaleway-lib/commit/74ad954b48217b0d54d884d6788e3bc39f4d20fb) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.15`.
  Updated dependency `intl-messageformat` to `11.2.12`.

## 4.0.6

### Patch Changes

- [#3517](https://github.com/scaleway/scaleway-lib/pull/3517) [`5f9a713`](https://github.com/scaleway/scaleway-lib/commit/5f9a713fc373b72c7334b4234f1261f1236f27c2) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.13`.
  Updated dependency `intl-messageformat` to `11.2.10`.

## 4.0.5

### Patch Changes

- [#3480](https://github.com/scaleway/scaleway-lib/pull/3480) [`38aa6c5`](https://github.com/scaleway/scaleway-lib/commit/38aa6c553423bd74fb2e405f53fcf5a4808d8493) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.12`.
  Updated dependency `intl-messageformat` to `11.2.9`.

## 4.0.4

### Patch Changes

- [#3390](https://github.com/scaleway/scaleway-lib/pull/3390) [`9ce828c`](https://github.com/scaleway/scaleway-lib/commit/9ce828c01119eda5975605eaa7ae685b74c060ff) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `tinyglobby` to `0.2.17`.

- [#3407](https://github.com/scaleway/scaleway-lib/pull/3407) [`a0d698b`](https://github.com/scaleway/scaleway-lib/commit/a0d698b67ff92ebccd0bd5ea30cf4dbaff9c3c8e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `3.1.6`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.11`.
  Updated dependency `intl-messageformat` to `11.2.8`.

## 4.0.3

### Patch Changes

- [#3362](https://github.com/scaleway/scaleway-lib/pull/3362) [`86ad1b6`](https://github.com/scaleway/scaleway-lib/commit/86ad1b69c134f0db9403cf57c668ce59e2096c1e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.10`.
  Updated dependency `intl-messageformat` to `11.2.7`.

## 4.0.2

### Patch Changes

- [`9d4b8e1`](https://github.com/scaleway/scaleway-lib/commit/9d4b8e112f867c049c2bff339fa837ea3893bf58) Thanks [@chambo-e](https://github.com/chambo-e)! - properly set pnpm provenance

## 4.0.1

### Patch Changes

- [`df7a292`](https://github.com/scaleway/scaleway-lib/commit/df7a2925fafd5a7795ad915055b3a4c3bfd86ec5) Thanks [@chambo-e](https://github.com/chambo-e)! - add npm provenance

## 4.0.0

### Major Changes

- [#3257](https://github.com/scaleway/scaleway-lib/pull/3257) [`c39a555`](https://github.com/scaleway/scaleway-lib/commit/c39a555d8053446417687df398fc91ebbef29e73) Thanks [@chambo-e](https://github.com/chambo-e)! - Node.js 24+ required

  Support for older versions is dropped

### Patch Changes

- [#3302](https://github.com/scaleway/scaleway-lib/pull/3302) [`b12ff9a`](https://github.com/scaleway/scaleway-lib/commit/b12ff9a7469f65d3d6f025dd7e848436a85c2b1b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `3.1.5`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.8`.
  Updated dependency `intl-messageformat` to `11.2.5`.

- [#3311](https://github.com/scaleway/scaleway-lib/pull/3311) [`277b9e8`](https://github.com/scaleway/scaleway-lib/commit/277b9e8c255ba2113226059836b9e21ad4c812a6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.9`.
  Updated dependency `intl-messageformat` to `11.2.6`.

## 3.3.0

### Minor Changes

- [#3279](https://github.com/scaleway/scaleway-lib/pull/3279) [`ccb42b8`](https://github.com/scaleway/scaleway-lib/commit/ccb42b8b9f7aebf9bb3c4b09eadc98c94bab61a3) Thanks [@chambo-e](https://github.com/chambo-e)! - use native dynamic import instead of module-from-string

## 3.2.0

### Minor Changes

- [#3278](https://github.com/scaleway/scaleway-lib/pull/3278) [`fb88180`](https://github.com/scaleway/scaleway-lib/commit/fb881802fa4fb458c8c16c0d685d32a6d49a52c5) Thanks [@chambo-e](https://github.com/chambo-e)! - transparent gitignore support

## 3.1.24

### Patch Changes

- [#3272](https://github.com/scaleway/scaleway-lib/pull/3272) [`04e92f8`](https://github.com/scaleway/scaleway-lib/commit/04e92f8b165e1e4bc8a063cbe199ee3090771f74) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `3.1.4`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.7`.
  Updated dependency `intl-messageformat` to `11.2.4`.

## 3.1.23

### Patch Changes

- [#3261](https://github.com/scaleway/scaleway-lib/pull/3261) [`de9697e`](https://github.com/scaleway/scaleway-lib/commit/de9697eaf1d2ad3a42f3c467e387bebda18c6a28) Thanks [@chambo-e](https://github.com/chambo-e)! - replace globby with tinyglobby

## 3.1.22

### Patch Changes

- [#3233](https://github.com/scaleway/scaleway-lib/pull/3233) [`47bfd46`](https://github.com/scaleway/scaleway-lib/commit/47bfd46f809f60543c27968c3d058908413ee54a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `3.1.3`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.6`.
  Updated dependency `intl-messageformat` to `11.2.3`.

- [#3222](https://github.com/scaleway/scaleway-lib/pull/3222) [`7368e4f`](https://github.com/scaleway/scaleway-lib/commit/7368e4fcf9efaf0df221282163b93fedfda9efbd) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.5`.
  Updated dependency `intl-messageformat` to `11.2.2`.

## 3.1.21

### Patch Changes

- [#3158](https://github.com/scaleway/scaleway-lib/pull/3158) [`63d882a`](https://github.com/scaleway/scaleway-lib/commit/63d882a280651f1853b8a0ff68d86247a5a3289f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `globby` to `16.2.0`.

## 3.1.20

### Patch Changes

- [#3107](https://github.com/scaleway/scaleway-lib/pull/3107) [`b923270`](https://github.com/scaleway/scaleway-lib/commit/b92327078e4f580b232f758d8e19be979f14661e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.1.2`.
  Updated dependency `@formatjs/fast-memoize` to `3.1.1`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.3`.
  Updated dependency `intl-messageformat` to `11.1.3`.

## 3.1.19

### Patch Changes

- [#3024](https://github.com/scaleway/scaleway-lib/pull/3024) [`7fb782b`](https://github.com/scaleway/scaleway-lib/commit/7fb782b6217d6d2763fd66c7feaf2c87ee90b168) Thanks [@philibea](https://github.com/philibea)! - migrate from rollup to rolldown

## 3.1.18

### Patch Changes

- [#2997](https://github.com/scaleway/scaleway-lib/pull/2997) [`07d5052`](https://github.com/scaleway/scaleway-lib/commit/07d5052aade500f209b44c48008d91dc687b5ccd) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.1.1`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.1`.
  Updated dependency `intl-messageformat` to `11.1.2`.

## 3.1.17

### Patch Changes

- [#2953](https://github.com/scaleway/scaleway-lib/pull/2953) [`6318cd9`](https://github.com/scaleway/scaleway-lib/commit/6318cd9cc402799c0827a59e34f73e7c75815ab3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.1.0`.
  Updated dependency `@formatjs/fast-memoize` to `3.1.0`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.0`.
  Updated dependency `intl-messageformat` to `11.1.1`.

## 3.1.16

### Patch Changes

- [#2944](https://github.com/scaleway/scaleway-lib/pull/2944) [`dd3f26b`](https://github.com/scaleway/scaleway-lib/commit/dd3f26b5bdc5c35dd640ec673f97673249735183) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.3.0`.

- [#2909](https://github.com/scaleway/scaleway-lib/pull/2909) [`075ee9d`](https://github.com/scaleway/scaleway-lib/commit/075ee9d7cf2c9c8f184f0542b709c5cc6e1a18c0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.0.8`.
  Updated dependency `@formatjs/fast-memoize` to `3.0.3`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.2.1`.
  Updated dependency `intl-messageformat` to `11.0.9`.

## 3.1.15

### Patch Changes

- [#2872](https://github.com/scaleway/scaleway-lib/pull/2872) [`5a4a5dc`](https://github.com/scaleway/scaleway-lib/commit/5a4a5dc80a8404abb7e76ed54082f5c0c8de3b0b) Thanks [@philibea](https://github.com/philibea)! - Isolated modules, better export of types generated by typescript

## 3.1.14

### Patch Changes

- [#2639](https://github.com/scaleway/scaleway-lib/pull/2639) [`305b084`](https://github.com/scaleway/scaleway-lib/commit/305b0840229836dd77298a5ed4f48937e6e97245) Thanks [@philibea](https://github.com/philibea)! - update packages

## 3.1.13

### Patch Changes

- [#2459](https://github.com/scaleway/scaleway-lib/pull/2459) [`344e381`](https://github.com/scaleway/scaleway-lib/commit/344e381c33b5149befbe7f32f976a86864ae6fa2) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `globby` to `14.1.0`.

## 3.1.12

### Patch Changes

- [#2454](https://github.com/scaleway/scaleway-lib/pull/2454) [`4b5252f`](https://github.com/scaleway/scaleway-lib/commit/4b5252faee2fdeae339b5946b2aa23baf97084bd) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.3.3`.
  Updated dependency `intl-messageformat` to `10.7.15`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.11.1`.

## 3.1.11

### Patch Changes

- [#2451](https://github.com/scaleway/scaleway-lib/pull/2451) [`f2365ce`](https://github.com/scaleway/scaleway-lib/commit/f2365ceb4d099f760e5ceb555684aa7543febc2c) Thanks [@philibea](https://github.com/philibea)! - Add ignore tag option to validate icu

## 3.1.10

### Patch Changes

- [#2425](https://github.com/scaleway/scaleway-lib/pull/2425) [`56c7f16`](https://github.com/scaleway/scaleway-lib/commit/56c7f16a92041ebee1e98c3e447ae071e55e1bda) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.7.14`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.11.0`.

- [#2386](https://github.com/scaleway/scaleway-lib/pull/2386) [`dc5e97e`](https://github.com/scaleway/scaleway-lib/commit/dc5e97e8090feb46d8c52d5174441aa90f95e146) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.3.2`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.6`.
  Updated dependency `intl-messageformat` to `10.7.11`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.8`.

- [#2404](https://github.com/scaleway/scaleway-lib/pull/2404) [`09478d8`](https://github.com/scaleway/scaleway-lib/commit/09478d8d64e5b5ac049d44461e6108784833c088) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `2.10.0`.
  Updated dependency `intl-messageformat` to `10.7.12`.

## 3.1.9

### Patch Changes

- [#2376](https://github.com/scaleway/scaleway-lib/pull/2376) [`3d90660`](https://github.com/scaleway/scaleway-lib/commit/3d90660ed13e552f4bbe349def70fc8326dea49b) Thanks [@philibea](https://github.com/philibea)! - update package json export dist file only

## 3.1.8

### Patch Changes

- [#2348](https://github.com/scaleway/scaleway-lib/pull/2348) [`5c36ff0`](https://github.com/scaleway/scaleway-lib/commit/5c36ff03a279a5a1a34a8c898906cb2146eebd56) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `2.2.5`.
  Updated dependency `intl-messageformat` to `10.7.10`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.7`.

## 3.1.7

### Patch Changes

- [#2340](https://github.com/scaleway/scaleway-lib/pull/2340) [`ad362e6`](https://github.com/scaleway/scaleway-lib/commit/ad362e698734d631d89433bb01d6763a271f1fb5) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.5`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.4`.
  Updated dependency `intl-messageformat` to `10.7.8`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.5`.

## 3.1.6

### Patch Changes

- [#2303](https://github.com/scaleway/scaleway-lib/pull/2303) [`ed13d8d`](https://github.com/scaleway/scaleway-lib/commit/ed13d8df7edf32f3636d0e43dc5cf8025d87d959) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.4`.
  Updated dependency `intl-messageformat` to `10.7.7`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.4`.

## 3.1.5

### Patch Changes

- [#2285](https://github.com/scaleway/scaleway-lib/pull/2285) [`67d4b79`](https://github.com/scaleway/scaleway-lib/commit/67d4b7990c1d0b7e853a93e65ac5d4c032b6fd31) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.3`.
  Updated dependency `intl-messageformat` to `10.7.5`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.3`.

- [#2272](https://github.com/scaleway/scaleway-lib/pull/2272) [`f48a9a1`](https://github.com/scaleway/scaleway-lib/commit/f48a9a107dbec8ece5d965158a4fdb0f87c57fff) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.1`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.2`.
  Updated dependency `intl-messageformat` to `10.7.3`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.1`.

- [#2279](https://github.com/scaleway/scaleway-lib/pull/2279) [`7a70e95`](https://github.com/scaleway/scaleway-lib/commit/7a70e9539b9b1d637bb948f4b58ecc42e0750b0b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.2`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.3`.
  Updated dependency `intl-messageformat` to `10.7.4`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.2`.

## 3.1.4

### Patch Changes

- [#2234](https://github.com/scaleway/scaleway-lib/pull/2234) [`03e557f`](https://github.com/scaleway/scaleway-lib/commit/03e557f1c5e52788ef12d90a7f45c117315a2ce9) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.9`.

- [#2242](https://github.com/scaleway/scaleway-lib/pull/2242) [`7710793`](https://github.com/scaleway/scaleway-lib/commit/77107936aab553757f332b3b5dd8515089947788) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.0`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.1`.
  Updated dependency `intl-messageformat` to `10.7.0`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.10`.

## 3.1.3

### Patch Changes

- [#2117](https://github.com/scaleway/scaleway-lib/pull/2117) [`6cc5a2e`](https://github.com/scaleway/scaleway-lib/commit/6cc5a2ed7bc631d5621524d60865336dfdc21dfe) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `module-from-string` to `3.3.1`.

## 3.1.2

### Patch Changes

- [#2077](https://github.com/scaleway/scaleway-lib/pull/2077) [`1a3c508`](https://github.com/scaleway/scaleway-lib/commit/1a3c508e1de16eead83229437b9ec5514cb7c31d) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `globby` to `14.0.2`.

## 3.1.1

### Patch Changes

- [#1996](https://github.com/scaleway/scaleway-lib/pull/1996) [`3b13549`](https://github.com/scaleway/scaleway-lib/commit/3b13549905dd8a034a75b82f638088df3d54538b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.5.14`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.8`.

## 3.1.0

### Minor Changes

- [#1960](https://github.com/scaleway/scaleway-lib/pull/1960) [`d034b3c`](https://github.com/scaleway/scaleway-lib/commit/d034b3cda1cac30ce2ed4e95be5a2c79642f8ca4) Thanks [@Slashgear](https://github.com/Slashgear)! - add legacy main attribut for CommonJS export usage

## 3.0.1

### Patch Changes

- [#1943](https://github.com/scaleway/scaleway-lib/pull/1943) [`e726def`](https://github.com/scaleway/scaleway-lib/commit/e726def8e0cb4593f800f9acecca51b173ae907a) Thanks [@philibea](https://github.com/philibea)! - Migration from rollup to vite

## 3.0.0

### Major Changes

- [#1837](https://github.com/scaleway/scaleway-lib/pull/1837) [`5404963`](https://github.com/scaleway/scaleway-lib/commit/5404963ddd01fafe6ed9753d8324fb19849065ca) Thanks [@philibea](https://github.com/philibea)! - upgrade node version from 14 to 20

### Patch Changes

- [#1821](https://github.com/scaleway/scaleway-lib/pull/1821) [`177cee2`](https://github.com/scaleway/scaleway-lib/commit/177cee2fb57aeff90aadb2c384deb3b964d01931) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `globby` to `14.0.1`.

## 2.0.15

### Patch Changes

- [#1797](https://github.com/scaleway/scaleway-lib/pull/1797) [`8dbb01a`](https://github.com/scaleway/scaleway-lib/commit/8dbb01a0c42010898bc07e16cd438ac8353944a4) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.18.2`.
  Updated dependency `intl-messageformat` to `10.5.10`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.5`.

- [#1807](https://github.com/scaleway/scaleway-lib/pull/1807) [`8ff6609`](https://github.com/scaleway/scaleway-lib/commit/8ff6609881b5b7b8178e1634e137bcc65a41a570) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.5.11`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.6`.

- [#1790](https://github.com/scaleway/scaleway-lib/pull/1790) [`e4459c5`](https://github.com/scaleway/scaleway-lib/commit/e4459c55d3fb9ef9fdd9a1f3b03bd28300728379) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.18.1`.
  Updated dependency `intl-messageformat` to `10.5.9`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.4`.

## 2.0.14

### Patch Changes

- [#1678](https://github.com/scaleway/scaleway-lib/pull/1678) [`ef4a40b`](https://github.com/scaleway/scaleway-lib/commit/ef4a40bd34654b196ee0130e8801565283377b9c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `globby` to `14.0.0`.

## 2.0.13

### Patch Changes

- [#1649](https://github.com/scaleway/scaleway-lib/pull/1649) [`a8705fa`](https://github.com/scaleway/scaleway-lib/commit/a8705fafe768f515d685847caa01b71c646f1783) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.5.8`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.3`.

## 2.0.12

### Patch Changes

- [#1630](https://github.com/scaleway/scaleway-lib/pull/1630) [`56cf7ab`](https://github.com/scaleway/scaleway-lib/commit/56cf7ab634a193a8c53596fc54d77f722ea73460) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.17.3`.
  Updated dependency `intl-messageformat` to `10.5.5`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.1`.

- [#1643](https://github.com/scaleway/scaleway-lib/pull/1643) [`439dca4`](https://github.com/scaleway/scaleway-lib/commit/439dca4a9ca875a758f708a757dccf2f3eab2766) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.17.4`.
  Updated dependency `intl-messageformat` to `10.5.7`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.2`.

## 2.0.11

### Patch Changes

- [#1595](https://github.com/scaleway/scaleway-lib/pull/1595) [`a66f572`](https://github.com/scaleway/scaleway-lib/commit/a66f572af51254328407e3bd3da9f8a6fcd1dd31) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.0`.

## 2.0.10

### Patch Changes

- [#1511](https://github.com/scaleway/scaleway-lib/pull/1511) [`27667a9`](https://github.com/scaleway/scaleway-lib/commit/27667a99f3b116f2804cce32a9659a351fd16005) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.17.2`.
  Updated dependency `intl-messageformat` to `10.5.2`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.6.2`.

- [#1506](https://github.com/scaleway/scaleway-lib/pull/1506) [`380cbcb`](https://github.com/scaleway/scaleway-lib/commit/380cbcba0a819ba9b2d578d282248d3a9ed5dad9) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.17.1`.
  Updated dependency `intl-messageformat` to `10.5.1`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.6.1`.

## 2.0.9

### Patch Changes

- [#1380](https://github.com/scaleway/scaleway-lib/pull/1380) [`c0e0d51`](https://github.com/scaleway/scaleway-lib/commit/c0e0d5104680149f9b38ae509b17d14a66c4d733) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Add `exports` field & fix package lint errors

- [#1362](https://github.com/scaleway/scaleway-lib/pull/1362) [`5efa9c0`](https://github.com/scaleway/scaleway-lib/commit/5efa9c0faea32c201485819837a75dbe6dabc63e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `globby` to `13.2.1`.

- [#1371](https://github.com/scaleway/scaleway-lib/pull/1371) [`a348001`](https://github.com/scaleway/scaleway-lib/commit/a348001b5ee97119f33fb08bb016952f2f756a62) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `globby` to `13.2.2`.

## 2.0.8

### Patch Changes

- [#1336](https://github.com/scaleway/scaleway-lib/pull/1336) [`5565d32`](https://github.com/scaleway/scaleway-lib/commit/5565d32777fe65eebcd8f505c30e55c6b4b3890a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `packageManager` to `pnpm@8.6.0`.
  Updated dependency `globby` to `13.2.0`.

## 2.0.7

### Patch Changes

- [#1334](https://github.com/scaleway/scaleway-lib/pull/1334) [`eb658c0`](https://github.com/scaleway/scaleway-lib/commit/eb658c04c70a2a0917ee687a53226dd097521979) Thanks [@chambo-e](https://github.com/chambo-e)! - Update dependecies

## 2.0.6

### Patch Changes

- [#1330](https://github.com/scaleway/scaleway-lib/pull/1330) [`915cfb1`](https://github.com/scaleway/scaleway-lib/commit/915cfb19b6490a29c7a512ad84fb3ef72b91d959) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.16.0`.
  Updated dependency `@formatjs/fast-memoize` to `2.1.0`.
  Updated dependency `intl-messageformat` to `10.4.0`.
  Updated dependency `@rollup/plugin-node-resolve` to `15.0.2`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.5.0`.

## 2.0.5

### Patch Changes

- [#1306](https://github.com/scaleway/scaleway-lib/pull/1306) [`03505bd`](https://github.com/scaleway/scaleway-lib/commit/03505bdaccc301ff04e5bc04207c3d8e2b02c6e7) Thanks [@chambo-e](https://github.com/chambo-e)! - Update dependencies

## 2.0.4

### Patch Changes

- [#1295](https://github.com/scaleway/scaleway-lib/pull/1295) [`d3ef5a4`](https://github.com/scaleway/scaleway-lib/commit/d3ef5a460fa496d23d3e376128e88042d52baed8) Thanks [@chambo-e](https://github.com/chambo-e)! - Update dependencies

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 2.0.3 (2023-02-20)

### :package: Chore

- **release:** publish ([b76e45d](https://github.com/scaleway/scaleway-lib/commit/b76e45dff6602c566e69343c1ddddfc304d20f92))

### :bug: Bug Fixes

- **deps:** update formatjs monorepo ([#1208](https://github.com/scaleway/scaleway-lib/issues/1208)) ([390bc75](https://github.com/scaleway/scaleway-lib/commit/390bc75dfa2833b30c7ac85d76e0832b8aead5b6))

## 2.0.2 (2023-02-06)

### :package: Chore

- **release:** publish ([d766621](https://github.com/scaleway/scaleway-lib/commit/d766621aa3de6d5eaa102d111556d838563f5dd9))

### :bug: Bug Fixes

- **deps:** update formatjs monorepo ([#1185](https://github.com/scaleway/scaleway-lib/issues/1185)) ([76b6cc0](https://github.com/scaleway/scaleway-lib/commit/76b6cc00c39aee23a576f92487065eae5ad0cb6c))

## 2.0.1 (2023-01-13)

### :package: Chore

- **release:** publish ([9d6de7b](https://github.com/scaleway/scaleway-lib/commit/9d6de7b63065f53774cb64b0e5a46a868dc9933a))

### :bug: Bug Fixes

- harden ts code ([#1158](https://github.com/scaleway/scaleway-lib/issues/1158)) ([7e2130e](https://github.com/scaleway/scaleway-lib/commit/7e2130ea4c2a079c69ec49b27444daa8f6076d03))

## 2.0.0 (2023-01-06)

### ⚠ BREAKING CHANGES

- packages are ESM only

### :package: Chore

- **release:** publish ([20c9d4f](https://github.com/scaleway/scaleway-lib/commit/20c9d4fb39822245252bf362bc7a8d26127e511d))

### :gear: Features

- publish packages as ESM only ([#1145](https://github.com/scaleway/scaleway-lib/issues/1145)) ([4c25097](https://github.com/scaleway/scaleway-lib/commit/4c25097254a5ba7f0a5dbb6fdf5d6578a75f777a))

## 1.1.3 (2022-12-14)

### Bug Fixes

- **deps:** update dependency globby to v13.1.3 ([#1116](https://github.com/scaleway/scaleway-lib/issues/1116)) ([93a38b3](https://github.com/scaleway/scaleway-lib/commit/93a38b37611e9e94c71b0f1a3a2067a53127a488))

## 1.1.2 (2022-12-09)

**Note:** Version bump only for package @scaleway/validate-icu-locales

## 1.1.1 (2022-12-07)

### Bug Fixes

- **deps:** update formatjs monorepo ([#1096](https://github.com/scaleway/scaleway-lib/issues/1096)) ([775cacd](https://github.com/scaleway/scaleway-lib/commit/775cacd387257768d90f27419769f3034abb7ce0))

## 1.1.0 (2022-10-27)

### Features

- **validate-icu:** add a cli to validates icu locales files ([#1046](https://github.com/scaleway/scaleway-lib/issues/1046)) ([fad30a2](https://github.com/scaleway/scaleway-lib/commit/fad30a22e76dbc7614544da373cb7856113b4d38))

### Bug Fixes

- **deps:** pin dependencies ([#1056](https://github.com/scaleway/scaleway-lib/issues/1056)) ([39bbad0](https://github.com/scaleway/scaleway-lib/commit/39bbad0917edae566272231b7a25facd27066be0))
