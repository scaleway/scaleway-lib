# Change Log

## 4.0.8

### Patch Changes

- [#4215](https://github.com/scaleway/scaleway-lib/pull/4215) [`dfe9144`](https://github.com/scaleway/scaleway-lib/commit/dfe9144da5ffa47575ef163c09e2789287c14c17) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@changesets/config` to `4.1.0`.

## 4.0.7

### Patch Changes

- [#4154](https://github.com/scaleway/scaleway-lib/pull/4154) [`a844552`](https://github.com/scaleway/scaleway-lib/commit/a844552340de0c8ba2ff33efb36eacbf93a32102) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `4.1.0`.

## 4.0.6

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

## 4.0.5

### Patch Changes

- [#3943](https://github.com/scaleway/scaleway-lib/pull/3943) [`3468631`](https://github.com/scaleway/scaleway-lib/commit/3468631aef004e04b7643e8a513b090200a20323) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `4.0.2`.

- [#3935](https://github.com/scaleway/scaleway-lib/pull/3935) [`880cb2a`](https://github.com/scaleway/scaleway-lib/commit/880cb2a6c97fda580de061fc67691cb8e144d16a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `4.0.1`.

## 4.0.4

### Patch Changes

- [#3917](https://github.com/scaleway/scaleway-lib/pull/3917) [`63c6ffc`](https://github.com/scaleway/scaleway-lib/commit/63c6ffc95a6852a57da91e18733e9ee312fc3093) Thanks [@chambo-e](https://github.com/chambo-e)! - Harden boolean env-var handling: `SORT_CHANGESETS`, `SKIP_BRANCH_CHECK`, `SKIP_COMMIT` and `EXCLUDE_DEVDEPS` now only activate when set to exactly `true` (previously any non-empty value, including `false`, activated them).
  
  Also validate `pnpm-workspace.yaml` and `package.json` when parsed: files missing the `packages`/`name` fields are now treated as invalid instead of being silently processed.

## 4.0.3

### Patch Changes

- [#3870](https://github.com/scaleway/scaleway-lib/pull/3870) [`eda19aa`](https://github.com/scaleway/scaleway-lib/commit/eda19aa8dd43d06cb99943c60c22ff9f6a8f340f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@changesets/config` to `4.0.1`.

## 4.0.2

### Patch Changes

- [#3847](https://github.com/scaleway/scaleway-lib/pull/3847) [`9f28662`](https://github.com/scaleway/scaleway-lib/commit/9f28662eef8bdd89a36122c019b427f4a20a436b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `yaml` to `2.9.1`.

## 4.0.1

### Patch Changes

- [#3812](https://github.com/scaleway/scaleway-lib/pull/3812) [`8702a3c`](https://github.com/scaleway/scaleway-lib/commit/8702a3cdfe78fc8234a99d16c345a43a6db71816) Thanks [@chambo-e](https://github.com/chambo-e)! - Fix npm package metadata (description, repository.directory, files and engines)

- [#3814](https://github.com/scaleway/scaleway-lib/pull/3814) [`72e5433`](https://github.com/scaleway/scaleway-lib/commit/72e543325c6a074854d1c27b022c68cd1aa88607) Thanks [@chambo-e](https://github.com/chambo-e)! - Migrate regex literals to the `v` (unicodeSets) flag.

## 4.0.0

### Major Changes

- [#3664](https://github.com/scaleway/scaleway-lib/pull/3664) [`7374cbe`](https://github.com/scaleway/scaleway-lib/commit/7374cbe363893f4e73dacd580901be1048d066ee) Thanks [@philibea](https://github.com/philibea)! - Migrated from Changesets v2 to v3. The `@changesets/config` dependency was upgraded from v3 to v4, which renames `read` to `readConfig` and returns a `{ config, warnings, errors }` result object instead of throwing on validation errors. The GitHub Actions release workflow was also updated to use `changesets/action@v2` with the new kebab-case input names.

## 3.1.1

### Patch Changes

- [#3681](https://github.com/scaleway/scaleway-lib/pull/3681) [`2ba835c`](https://github.com/scaleway/scaleway-lib/commit/2ba835c748376da8ad648001a325414194c8fd05) Thanks [@chambo-e](https://github.com/chambo-e)! - properly ignore all non git tracked

## 3.1.0

### Minor Changes

- [#3676](https://github.com/scaleway/scaleway-lib/pull/3676) [`bc358f5`](https://github.com/scaleway/scaleway-lib/commit/bc358f5baf9a9f850b9c8c736bafd205bf51543a) Thanks [@philibea](https://github.com/philibea)! - OOM on global pattern that can match node_modules paths

## 3.0.4

### Patch Changes

- [#3663](https://github.com/scaleway/scaleway-lib/pull/3663) [`42d9b37`](https://github.com/scaleway/scaleway-lib/commit/42d9b376405de038804d80ac2501521ac963a0a1) Thanks [@philibea](https://github.com/philibea)! - Fix catalog changeset generation failing to identify affected workspace packages. `findAffectedPackages` now auto-discovers workspace package globs from `pnpm-workspace.yaml` (`packages` field) and the root `package.json` (`workspaces` field) instead of relying on a hardcoded `packages/*/package.json` default, which missed packages in non-default layouts (e.g. `apps/*`).

  Fixes https://github.com/scaleway/scaleway-lib/issues/3134

## 3.0.3

### Patch Changes

- [#3390](https://github.com/scaleway/scaleway-lib/pull/3390) [`9ce828c`](https://github.com/scaleway/scaleway-lib/commit/9ce828c01119eda5975605eaa7ae685b74c060ff) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `tinyglobby` to `0.2.17`.

## 3.0.2

### Patch Changes

- [`9d4b8e1`](https://github.com/scaleway/scaleway-lib/commit/9d4b8e112f867c049c2bff339fa837ea3893bf58) Thanks [@chambo-e](https://github.com/chambo-e)! - properly set pnpm provenance

## 3.0.1

### Patch Changes

- [`df7a292`](https://github.com/scaleway/scaleway-lib/commit/df7a2925fafd5a7795ad915055b3a4c3bfd86ec5) Thanks [@chambo-e](https://github.com/chambo-e)! - add npm provenance

## 3.0.0

### Major Changes

- [#3257](https://github.com/scaleway/scaleway-lib/pull/3257) [`c39a555`](https://github.com/scaleway/scaleway-lib/commit/c39a555d8053446417687df398fc91ebbef29e73) Thanks [@chambo-e](https://github.com/chambo-e)! - Node.js 24+ required

  Support for older versions is dropped

### Minor Changes

- [#3318](https://github.com/scaleway/scaleway-lib/pull/3318) [`aa5f5fb`](https://github.com/scaleway/scaleway-lib/commit/aa5f5fbe8b4aea15614e39d680970ed5925871ec) Thanks [@chambo-e](https://github.com/chambo-e)! - introduce quick and dirty EXCLUDE_DEVDEPS flag

### Patch Changes

- [#3312](https://github.com/scaleway/scaleway-lib/pull/3312) [`33a4ef0`](https://github.com/scaleway/scaleway-lib/commit/33a4ef0cad41762eeadcbc1312e0b7fadc1c497d) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `yaml` to `2.9.0`.

## 2.4.0

### Minor Changes

- [#3288](https://github.com/scaleway/scaleway-lib/pull/3288) [`2ea3b57`](https://github.com/scaleway/scaleway-lib/commit/2ea3b5791e64abbdb521a0c87175306ed47e023a) Thanks [@chambo-e](https://github.com/chambo-e)! - Respect [privatePackages](https://github.com/changesets/changesets/blob/main/docs/config-file-options.md#privatepackages-object-or-false) changeset options

  To disable renovate changesets on private packages you can now set `"privatePackages": false` in your `.changeset/config.json`

## 2.3.0

### Minor Changes

- [#3286](https://github.com/scaleway/scaleway-lib/pull/3286) [`936f2fd`](https://github.com/scaleway/scaleway-lib/commit/936f2fda9192887bd706a3d39f15664a9ef3886c) Thanks [@chambo-e](https://github.com/chambo-e)! - Migrate js-yaml to yaml and fast-glob to tinyglobby

  Respect changesets ignorePackages in catalog mode

## 2.2.6

### Patch Changes

- [#3201](https://github.com/scaleway/scaleway-lib/pull/3201) [`5d023c7`](https://github.com/scaleway/scaleway-lib/commit/5d023c7f21d8ded248c266654e8101392238ae8f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.36.0`.

## 2.2.5

### Patch Changes

- [#3095](https://github.com/scaleway/scaleway-lib/pull/3095) [`daf2422`](https://github.com/scaleway/scaleway-lib/commit/daf24221c2b4d925428c3c4500d31887b45673f7) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.33.0`.

## 2.2.4

### Patch Changes

- [#3024](https://github.com/scaleway/scaleway-lib/pull/3024) [`7fb782b`](https://github.com/scaleway/scaleway-lib/commit/7fb782b6217d6d2763fd66c7feaf2c87ee90b168) Thanks [@philibea](https://github.com/philibea)! - migrate from rollup to rolldown

## 2.2.3

### Patch Changes

- [#2931](https://github.com/scaleway/scaleway-lib/pull/2931) [`a05c487`](https://github.com/scaleway/scaleway-lib/commit/a05c48711c5804ae1f197c50e0b8418d29251564) Thanks [@philibea](https://github.com/philibea)! - Fix naming: add scoped name

## 2.2.2

### Patch Changes

- [#2872](https://github.com/scaleway/scaleway-lib/pull/2872) [`5a4a5dc`](https://github.com/scaleway/scaleway-lib/commit/5a4a5dc80a8404abb7e76ed54082f5c0c8de3b0b) Thanks [@philibea](https://github.com/philibea)! - Isolated modules, better export of types generated by typescript

## 2.2.1

### Patch Changes

- [#2639](https://github.com/scaleway/scaleway-lib/pull/2639) [`305b084`](https://github.com/scaleway/scaleway-lib/commit/305b0840229836dd77298a5ed4f48937e6e97245) Thanks [@philibea](https://github.com/philibea)! - update packages

## 2.2.0

### Minor Changes

- [#2422](https://github.com/scaleway/scaleway-lib/pull/2422) [`d122517`](https://github.com/scaleway/scaleway-lib/commit/d122517e81259e361368b2a466bbd930fa751d90) Thanks [@garar](https://github.com/garar)! - add an option to sort the message

## 2.1.2

### Patch Changes

- [#2204](https://github.com/scaleway/scaleway-lib/pull/2204) [`d3e7edb`](https://github.com/scaleway/scaleway-lib/commit/d3e7edbe9bebf9a1ce77ddd64e272d374518d54f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.27.0`.

## 2.1.1

### Patch Changes

- [#2174](https://github.com/scaleway/scaleway-lib/pull/2174) [`573055e`](https://github.com/scaleway/scaleway-lib/commit/573055e447f3548f605b7893a09672aa137609a7) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.26.0`.

## 2.1.0

### Minor Changes

- [#2133](https://github.com/scaleway/scaleway-lib/pull/2133) [`2597f61`](https://github.com/scaleway/scaleway-lib/commit/2597f6151c67aa1cc7bab17e1d09b0505a687991) Thanks [@ImOverlord](https://github.com/ImOverlord)! - Add `SKIP_BRANCH_CHECK` as an option to not check branch name

## 2.0.5

### Patch Changes

- [#2048](https://github.com/scaleway/scaleway-lib/pull/2048) [`cc09c01`](https://github.com/scaleway/scaleway-lib/commit/cc09c0118159069cab94d95c9dadc2de84a8e519) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.25.0`.

## 2.0.4

### Patch Changes

- [#1997](https://github.com/scaleway/scaleway-lib/pull/1997) [`814b7df`](https://github.com/scaleway/scaleway-lib/commit/814b7df358751e9e331cd8b8187bd1c85f9e734b) Thanks [@philibea](https://github.com/philibea)! - use ssr build with vite

## 2.0.3

### Patch Changes

- [#1943](https://github.com/scaleway/scaleway-lib/pull/1943) [`e726def`](https://github.com/scaleway/scaleway-lib/commit/e726def8e0cb4593f800f9acecca51b173ae907a) Thanks [@philibea](https://github.com/philibea)! - Migration from rollup to vite

## 2.0.2

### Patch Changes

- [#1907](https://github.com/scaleway/scaleway-lib/pull/1907) [`6a76c20`](https://github.com/scaleway/scaleway-lib/commit/6a76c20acd8b7ed11e8223d9f3f5899cdffcee75) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.24.0`.

## 2.0.1

### Patch Changes

- [#1890](https://github.com/scaleway/scaleway-lib/pull/1890) [`620ff91`](https://github.com/scaleway/scaleway-lib/commit/620ff91fab5e5c1b5ca1509c7d2ed9080b0fb416) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.23.0`.

## 2.0.0

### Major Changes

- [#1837](https://github.com/scaleway/scaleway-lib/pull/1837) [`5404963`](https://github.com/scaleway/scaleway-lib/commit/5404963ddd01fafe6ed9753d8324fb19849065ca) Thanks [@philibea](https://github.com/philibea)! - upgrade node version from 14 to 20

## 1.4.1

### Patch Changes

- [#1761](https://github.com/scaleway/scaleway-lib/pull/1761) [`f378e4c`](https://github.com/scaleway/scaleway-lib/commit/f378e4c915eab3cf53bfc1885845a802c83eceb3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.22.0`.

## 1.4.0

### Minor Changes

- [#1705](https://github.com/scaleway/scaleway-lib/pull/1705) [`d3e1246`](https://github.com/scaleway/scaleway-lib/commit/d3e1246f70229cf9e3a7a5d464d921fe5e379af0) Thanks [@wrighbr](https://github.com/wrighbr)! - add the ability to skip commit

## 1.3.2

### Patch Changes

- [#1687](https://github.com/scaleway/scaleway-lib/pull/1687) [`d47550d`](https://github.com/scaleway/scaleway-lib/commit/d47550d1a306db83e665a7195dee7df6d09e866a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.21.0`.

## 1.3.1

### Patch Changes

- [#1545](https://github.com/scaleway/scaleway-lib/pull/1545) [`1d2867b`](https://github.com/scaleway/scaleway-lib/commit/1d2867b19980b841c888913015abfa421c7d4ec6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.20.0`.

## 1.3.0

### Minor Changes

- [#1531](https://github.com/scaleway/scaleway-lib/pull/1531) [`5f1fc75`](https://github.com/scaleway/scaleway-lib/commit/5f1fc750d93333a4ae3f48abcd96dd3af21fd886) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Ignore packages that are ignored in the changeset config

## 1.2.7

### Patch Changes

- [#1380](https://github.com/scaleway/scaleway-lib/pull/1380) [`c0e0d51`](https://github.com/scaleway/scaleway-lib/commit/c0e0d5104680149f9b38ae509b17d14a66c4d733) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Add `exports` field & fix package lint errors

## 1.2.6

### Patch Changes

- [#1346](https://github.com/scaleway/scaleway-lib/pull/1346) [`07a728a`](https://github.com/scaleway/scaleway-lib/commit/07a728a28e5fa5f43f1d1344bb6fd5bd858da3b1) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.19.1`.

## 1.2.5

### Patch Changes

- [#1325](https://github.com/scaleway/scaleway-lib/pull/1325) [`ef2fb63`](https://github.com/scaleway/scaleway-lib/commit/ef2fb636abd6f15e6dd9d28809f141036fafa50a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `simple-git` to `3.19.0`.
  Updated dependency `eslint` to `8.40.0`.

## 1.2.4

### Patch Changes

- [#1309](https://github.com/scaleway/scaleway-lib/pull/1309) [`429f630`](https://github.com/scaleway/scaleway-lib/commit/429f630831de30fc14cfe3216620f32b464a78bd) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Do not generate changeset for `package.json` without `version` field

## 1.2.3

### Patch Changes

- [#1295](https://github.com/scaleway/scaleway-lib/pull/1295) [`d3ef5a4`](https://github.com/scaleway/scaleway-lib/commit/d3ef5a460fa496d23d3e376128e88042d52baed8) Thanks [@chambo-e](https://github.com/chambo-e)! - Update dependencies

## 1.2.2

### Patch Changes

- [#1240](https://github.com/scaleway/scaleway-lib/pull/1240) [`51e15d2`](https://github.com/scaleway/scaleway-lib/commit/51e15d2ba75172b90736e48a827744490fdf9a51) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Commit message respects commitlint

## 1.2.1

### Patch Changes

- [#1236](https://github.com/scaleway/scaleway-lib/pull/1236) [`3d05f84`](https://github.com/scaleway/scaleway-lib/commit/3d05f84b283859ef7ff336fc02e59a9ea1959d04) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Create a new commit instead of amend + force push

## 1.2.0

### Minor Changes

- [#1232](https://github.com/scaleway/scaleway-lib/pull/1232) [`00df173`](https://github.com/scaleway/scaleway-lib/commit/00df173821b759c5fd34b582142bafa8b86d276d) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Ignore changes in workspace's root package.json

## 1.1.4

### Patch Changes

- [#1230](https://github.com/scaleway/scaleway-lib/pull/1230) [`32ffb7c`](https://github.com/scaleway/scaleway-lib/commit/32ffb7c1dad41251a881f5eb58ca29d180c8a5d5) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Fix commit command

## 1.1.3

### Patch Changes

- [#1228](https://github.com/scaleway/scaleway-lib/pull/1228) [`2324e6b`](https://github.com/scaleway/scaleway-lib/commit/2324e6b37feec7793567692336d24fcec5064eab) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Fix current branch check

## 1.1.2

### Patch Changes

- [#1224](https://github.com/scaleway/scaleway-lib/pull/1224) [`8361723`](https://github.com/scaleway/scaleway-lib/commit/8361723984c6a7c9c586570ce573db8dc73d7366) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Add more logging

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.1.1](https://github.com/scaleway/scaleway-lib/compare/@scaleway/changesets-renovate@1.1.0...@scaleway/changesets-renovate@1.1.1) (2023-03-09)

### :bug: Bug Fixes

- **deps:** pin dependency simple-git to 3.17.0 ([#1217](https://github.com/scaleway/scaleway-lib/issues/1217)) ([0dab5cf](https://github.com/scaleway/scaleway-lib/commit/0dab5cfd184991906c246c44fba50c49b18cde7b))

## 1.1.0 (2023-03-09)

### :gear: Features

- introduce new @scaleway/changesets-renovate package ([#1216](https://github.com/scaleway/scaleway-lib/issues/1216)) ([db88cd0](https://github.com/scaleway/scaleway-lib/commit/db88cd04970fa234a1fb83b5f6f18f2dbbb3c635))
