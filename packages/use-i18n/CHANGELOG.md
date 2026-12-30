# Change Log

## 10.0.2

### Patch Changes

- [#4295](https://github.com/scaleway/scaleway-lib/pull/4295) [`8253969`](https://github.com/scaleway/scaleway-lib/commit/8253969e681cea926a678bfe454b36c9b9580a8b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.39`.

- [#4305](https://github.com/scaleway/scaleway-lib/pull/4305) [`8e6cba7`](https://github.com/scaleway/scaleway-lib/commit/8e6cba78874a1a8534d99d638b563951d2ed7352) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.40`.

- [#4285](https://github.com/scaleway/scaleway-lib/pull/4285) [`95a12dc`](https://github.com/scaleway/scaleway-lib/commit/95a12dc850dee009a4caf3dabb467978393d73b1) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.38`.

- [#4294](https://github.com/scaleway/scaleway-lib/pull/4294) [`2ba80cc`](https://github.com/scaleway/scaleway-lib/commit/2ba80cc8aa1a3ba1143ae35fd409305d3622c6d1) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `13.0.0`.

- [#4292](https://github.com/scaleway/scaleway-lib/pull/4292) [`e402664`](https://github.com/scaleway/scaleway-lib/commit/e40266403635c13b89def9d280f485e31e095396) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `12.2.2`.

## 10.0.1

### Patch Changes

- [#4200](https://github.com/scaleway/scaleway-lib/pull/4200) [`4835c68`](https://github.com/scaleway/scaleway-lib/commit/4835c68e0f62fd9444c491a1ffb8549a55fd539e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `12.2.1`.

## 10.0.0

### Major Changes

- [#4173](https://github.com/scaleway/scaleway-lib/pull/4173) [`54d87e8`](https://github.com/scaleway/scaleway-lib/commit/54d87e8d78ba96b5dd6e63634a94115cf47dd66c) Thanks [@chambo-e](https://github.com/chambo-e)! - Remove the `date-fns` dependency: every date, duration and relative-time format now uses native `Intl` APIs (`Intl.DateTimeFormat`, `Intl.RelativeTimeFormat`, `Intl.DurationFormat`) with CLDR data instead of date-fns locale bundles.
  
  **Added**
  
  - `noSuffix` option on `relativeTime`/`relativeTimeStrict`: returns the bare distance (`"21 years"`, `"3,499 days"`) instead of `"21 years ago"`. Not supported with the `quarter` unit.
  
  **Breaking changes**
  
  - The `I18n` provider no longer accepts `loadDateLocale`, `loadDateLocaleAsync` and `onLoadDateLocaleError`: native `Intl` only needs the current locale string, so there is nothing to load. Remove these props from your setup.
  - `dateFnsLocale` is removed from the context. If you passed it to a component that needs a date-fns locale object (e.g. `@scaleway/ui`'s `DateInput`), import and load date-fns in your app.
  - `relativeTime` and `relativeTimeStrict` options are `RelativeTimeOptions`/`RelativeTimeStrictOptions` instead of date-fns types: the native `Intl.RelativeTimeFormatOptions` (`localeMatcher?`, `numeric?`, `style?`) plus `noSuffix?`, and `unit?` for the strict variant. `addSuffix` is gone — relative times are suffixed by default ("ago"/"in"). `roundingMethod` is gone as well, with no replacement — distances round half away from "now" on the absolute value, exactly as date-fns did (`Intl.RelativeTimeFormat` exposes no rounding control).
  - The `date-fns` type re-exports `FormatDistanceToNowOptions` and `FormatDistanceToNowStrictOptions` are no longer exported from `@scaleway/use-i18n`.
  - `formatDuration` options are now `Intl.DurationFormatOptions` (e.g. `{ style: 'narrow' }`) instead of date-fns format options; `'clock'` and `'clock-milliseconds'` are unchanged.
  - `switchLocale` is now synchronous and returns `void` instead of `Promise<void>` — with the date-fns locale loading gone there is nothing asynchronous left. Drop any `.then()` calls; `await switchLocale(...)` keeps working unchanged.
  - `date-fns` is no longer a peer dependency.
  
  **Requirements**
  
  - Runtime: non-clock `formatDuration` needs `Intl.DurationFormat` — Baseline 2025 (Chrome/Edge 129+, Firefox 136+, Safari 16.4+, Node 23+ per MDN). Polyfill `@formatjs/intl-durationformat` if you support older browsers. `relativeTime` needs `Intl.RelativeTimeFormat` (available everywhere since 2020). Node is already covered by the `engines` field (`>=24`).
  - TypeScript: the published types reference `Intl.DurationFormatOptions`, which first ships in TypeScript 6.0 (`lib.es2025.intl`); on older versions the `.d.ts` will not compile.
  
  **Output changes** (CLDR wording):
  
  - Durations gain list separators in English and "et" in French ("3 hours, 40 minutes, 50 seconds", "3 heures, 40 minutes et 50 secondes"), and durations above 24h are plain days instead of calendar months ("45 days", not "1 month 14 days").
  - Relative times use CLDR rounding ("21 years ago" instead of "over 20 years ago", "3,499 days ago") and, with the default `numeric: 'auto'`, the full set of CLDR specials — "now", "yesterday"/"hier", "last week", "last month", "last quarter", "last year" and their future forms. Pass `numeric: 'always'` to keep plain output.
  - Granularity goes down to seconds: spans under a minute render "45 seconds ago" where date-fns said "less than a minute ago" (30–59s said "1 minute"), and the 45–59-minute window renders in minutes where date-fns said "about 1 hour ago".
  - Distances are elapsed time, not wall-clock time: date-fns normalized daylight-saving transitions for day/month/year buckets, so a span crossing a DST shift can now differ by one unit from date-fns.
  - `relativeTimeStrict` uses average unit lengths (30.44-day months, 365.25-day years) instead of date-fns's 30/365-day ones, so large counts differ slightly (3499 days is "115 months" where date-fns said "117"). `unit: 'week'` and `unit: 'quarter'` now format in their own unit, where date-fns silently computed years.
  - Legacy date-fns options that no longer exist (`includeSeconds`, `format`, `zero`, `delimiter`) are ignored rather than rejected; TypeScript flags them for TS callers.
  
  `formatDate` output is unchanged.

### Patch Changes

- [#4196](https://github.com/scaleway/scaleway-lib/pull/4196) [`3628957`](https://github.com/scaleway/scaleway-lib/commit/3628957acd965a5009d848461effe77ac18beb58) Thanks [@chambo-e](https://github.com/chambo-e)! - Fix README examples so they compile against the real `I18nContextProvider` props: replace the non-existent `supportedLocales` prop with `isLocaleSupported`, pass the required `defaultLoad`, fix the `useTranlation` typo, key `defaultTranslations` by locale, move `useI18n()` out of module scope, and remove stray JSX and self-rendering `<App />`.

- [#4148](https://github.com/scaleway/scaleway-lib/pull/4148) [`65708dc`](https://github.com/scaleway/scaleway-lib/commit/65708dc3e40cbe987cacb8e190ef0f252fdaaf99) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.33`.

- [#4151](https://github.com/scaleway/scaleway-lib/pull/4151) [`4e3b097`](https://github.com/scaleway/scaleway-lib/commit/4e3b097e763f44597aca8ea86c5cb381941d4c6a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.34`.

- [#4179](https://github.com/scaleway/scaleway-lib/pull/4179) [`cdae454`](https://github.com/scaleway/scaleway-lib/commit/cdae454f59bbcb8fa8c698298477d624d5719370) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.35`.

- [#4172](https://github.com/scaleway/scaleway-lib/pull/4172) [`1e507fc`](https://github.com/scaleway/scaleway-lib/commit/1e507fc98c6e8e778ccc5a25d03f58e25dd6e637) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `12.2.0`.

- [#4164](https://github.com/scaleway/scaleway-lib/pull/4164) [`d43c643`](https://github.com/scaleway/scaleway-lib/commit/d43c643f2f3ca4b80fa01d82ded819a9f2193bb1) Thanks [@chambo-e](https://github.com/chambo-e)! - Normalize the locale before matching octet wording, so region-tagged locales like `fr-FR` get "octets" instead of "bytes". Zero now uses the CLDR plural form in English and Romanian ("0 bytes", "0 octeți"); French keeps the singular ("0 octet").

- [#4188](https://github.com/scaleway/scaleway-lib/pull/4188) [`d3f0711`](https://github.com/scaleway/scaleway-lib/commit/d3f07118a329187b7065a7a07af0854d49cf614e) Thanks [@chambo-e](https://github.com/chambo-e)! - Every unit name accepted by `FormatUnitOptions['unit']` now formats instead of silently returning `''`: the plural forms (`bits`, `bytes`, `bits-per-second`, `bytes-per-second` and their exponent-prefixed variants like `kilobits`) alias the singular keys, and the missing `byte-per-second-humanized` family (all exponent forms) is registered. Previously-working unit names are unchanged — verified value-by-value against the previous snapshots.

- [#4186](https://github.com/scaleway/scaleway-lib/pull/4186) [`20d86ca`](https://github.com/scaleway/scaleway-lib/commit/20d86ca9369e9877aa0f3f003ea38b1340e52c7f) Thanks [@chambo-e](https://github.com/chambo-e)! - `getCurrentLocale` now reduces a region locale to its language when the full tag isn't supported (`fr-FR` → `fr` when only `fr` is) instead of falling straight to the default locale. `localStorage` writes are also guarded: Safari private mode throws on `setItem`, which crashed the provider on first render and on every `switchLocale` — the cached locale is now best-effort.

- [#4183](https://github.com/scaleway/scaleway-lib/pull/4183) [`94d4d0b`](https://github.com/scaleway/scaleway-lib/commit/94d4d0b868a5736f8c3d9e66cb5a342aec7ef8bc) Thanks [@chambo-e](https://github.com/chambo-e)! - Faster formatting with no output or API change:
  
  - the direct `@formatjs/fast-memoize` dependency is replaced by a small local memoize helper (same behavior, better generics; `intl-messageformat` still depends on `@formatjs/fast-memoize` transitively)
  - `formatUnit` reuses memoized `Intl.NumberFormat` instances and caches the `Intl.Locale` language lookup instead of constructing both on every call
  
  Measured on Node 26: memoized calls are ~2.5–3× faster, repeated `formatUnit` calls drop from ~9.6µs to ~0.35µs, and a mixed formatting workload runs ~3× faster.

- [#4184](https://github.com/scaleway/scaleway-lib/pull/4184) [`d446b00`](https://github.com/scaleway/scaleway-lib/commit/d446b00d26105082496d371d01d784d0997ad4ab) Thanks [@chambo-e](https://github.com/chambo-e)! - The default-locale fallback inside `t()`'s ICU formatting path is guarded: when the primary format fails, a default-locale key that is missing or itself malformed no longer crashes the render — the second failure is reported through `onTranslateError` and `''` is returned.

- [#4185](https://github.com/scaleway/scaleway-lib/pull/4185) [`48ba584`](https://github.com/scaleway/scaleway-lib/commit/48ba584099525cbe5b4eaf192ad2641cbe671afa) Thanks [@chambo-e](https://github.com/chambo-e)! - `useTranslation` now supports a namespace whose name contains a comma — `['common,errors']` was previously split into two nonexistent namespaces and never marked loaded. The `load` reference contract is now documented: keep it stable (module scope or `useCallback`); an inline `load` restarts the loading effect on every render.

## 9.0.7

### Patch Changes

- [#4127](https://github.com/scaleway/scaleway-lib/pull/4127) [`1cf6845`](https://github.com/scaleway/scaleway-lib/commit/1cf68457da76d01d5239a443278a1298c2d65044) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.31`.

- [#4134](https://github.com/scaleway/scaleway-lib/pull/4134) [`a1fb010`](https://github.com/scaleway/scaleway-lib/commit/a1fb01044fb2f78989e977c6df9b614cca4dd1f6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.32`.

## 9.0.6

### Patch Changes

- [#4112](https://github.com/scaleway/scaleway-lib/pull/4112) [`e93d0e7`](https://github.com/scaleway/scaleway-lib/commit/e93d0e7efe81bf39c1d59952694be4564e597f79) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.23`.
  Updated dependency `intl-messageformat` to `12.1.5`.

- [#4098](https://github.com/scaleway/scaleway-lib/pull/4098) [`c6c638d`](https://github.com/scaleway/scaleway-lib/commit/c6c638d9bcf0c0ee7e92cad88bfcd464eb4c5f30) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.30`.

## 9.0.5

### Patch Changes

- [#4060](https://github.com/scaleway/scaleway-lib/pull/4060) [`224533e`](https://github.com/scaleway/scaleway-lib/commit/224533ef67eac6d983052ba9cdb1ec35b1f804f6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.28`.

- [#4053](https://github.com/scaleway/scaleway-lib/pull/4053) [`8914556`](https://github.com/scaleway/scaleway-lib/commit/8914556605ae4456e3fd9c8744c6024ce377b708) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.27`.

- [#4065](https://github.com/scaleway/scaleway-lib/pull/4065) [`eb23c35`](https://github.com/scaleway/scaleway-lib/commit/eb23c35076a770b80806408e393cbb23607afe41) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.29`.

## 9.0.4

### Patch Changes

- [#4048](https://github.com/scaleway/scaleway-lib/pull/4048) [`0195c75`](https://github.com/scaleway/scaleway-lib/commit/0195c75a4ca15df8ec823a1b882b541c75d44c92) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.22`.
  Updated dependency `intl-messageformat` to `12.1.4`.

- [#4044](https://github.com/scaleway/scaleway-lib/pull/4044) [`eadc968`](https://github.com/scaleway/scaleway-lib/commit/eadc968fdb98d8c56097cb59ddcebda9c458f76f) Thanks [@chambo-e](https://github.com/chambo-e)! - Vendored the `international-types` type definitions in-house (from `international-types@0.8.1`, MIT) and removed the unmaintained dependency. Adapted to this package's runtime along the way: `LocaleKeys` no longer strips `#plural` suffixes (the hook never supported that convention, so those keys were phantom and failed at runtime), and `Params` now extracts parameters from pure CLDR-category plural messages (`{n, plural, one {…} other {…}}`), which previously produced garbage parameter names. `Params` uses a cheap shape-guard before the plural templates, so type checking is ~34% faster than the original dependency (measured on a 1,000-key locale, TypeScript 7).

## 9.0.3

### Patch Changes

- [#4008](https://github.com/scaleway/scaleway-lib/pull/4008) [`84d505f`](https://github.com/scaleway/scaleway-lib/commit/84d505fe68999c7d76f1a0be0afc8c296d4fedac) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.26`.

## 9.0.2

### Patch Changes

- [#3988](https://github.com/scaleway/scaleway-lib/pull/3988) [`664bc55`](https://github.com/scaleway/scaleway-lib/commit/664bc55220c4245cc813cc47ea0f035812239ce1) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `12.1.3`.

## 9.0.1

### Patch Changes

- [#3945](https://github.com/scaleway/scaleway-lib/pull/3945) [`2040bfa`](https://github.com/scaleway/scaleway-lib/commit/2040bfa80ce7f7218e4ca4b735196ca50e1111cd) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.25`.

## 9.0.0

### Major Changes

- [`93c64c1`](https://github.com/scaleway/scaleway-lib/commit/93c64c12955cd70cfb5e6872cfa38d161862128a) Thanks [@chambo-e](https://github.com/chambo-e)! - Remove the exported `NumberFormatOptions` and `IntlListFormatOptions` types, replacing them with the native `Intl.NumberFormatOptions` and `Intl.ListFormatOptions`, and drop the `@formatjs/ecma402-abstract` dependency. Consumers importing the removed types from `@scaleway/use-i18n` must switch to the `Intl.*` equivalents.

### Patch Changes

- [#3898](https://github.com/scaleway/scaleway-lib/pull/3898) [`308f01c`](https://github.com/scaleway/scaleway-lib/commit/308f01ca175225ba277c44c886ea6f31b591035d) Thanks [@radhi-nasser-scaleway](https://github.com/radhi-nasser-scaleway)! - fix(use-i18n): sanitize locale when the browser reports a POSIX-style locale (e.g. `en-US@posix`)

- [#3909](https://github.com/scaleway/scaleway-lib/pull/3909) [`751ebf6`](https://github.com/scaleway/scaleway-lib/commit/751ebf64407c11c22d79b9931cc3f462bf7c6aa2) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.20`.
  Updated dependency `intl-messageformat` to `12.1.2`.

- [#3894](https://github.com/scaleway/scaleway-lib/pull/3894) [`9540cae`](https://github.com/scaleway/scaleway-lib/commit/9540caedbb7d1ec9ad2c6e75132ca29347f2c836) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `12.1.1`.

- [#3911](https://github.com/scaleway/scaleway-lib/pull/3911) [`8096be2`](https://github.com/scaleway/scaleway-lib/commit/8096be22586f6e0cf2268b62d3e52c54318f6079) Thanks [@chambo-e](https://github.com/chambo-e)! - Guard against an undefined `computedExponent` in `formatUnit` (e.g. `humanize: false` with no exponent) instead of crashing on the non-null assertion

## 8.3.4

### Patch Changes

- [#3882](https://github.com/scaleway/scaleway-lib/pull/3882) [`d04cba4`](https://github.com/scaleway/scaleway-lib/commit/d04cba434f6f94db9152eb797a61dfe8f31526ab) Thanks [@philibea](https://github.com/philibea)! - Fix TypeError crash when `loadTranslations` uses literal key `"defaultLocale"` instead of the variable's value, and add optional chaining to prevent crash when `load()` returns `undefined`.

- [#3889](https://github.com/scaleway/scaleway-lib/pull/3889) [`d8a592b`](https://github.com/scaleway/scaleway-lib/commit/d8a592b342b8768ace0b4073bfef488d14dcd938) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `12.1.0`.

- [#3880](https://github.com/scaleway/scaleway-lib/pull/3880) [`ea3a742`](https://github.com/scaleway/scaleway-lib/commit/ea3a742e8386604c7ee6a69b9f7f4039e1a8c139) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `12.0.0`.

## 8.3.3

### Patch Changes

- [#3871](https://github.com/scaleway/scaleway-lib/pull/3871) [`066f68b`](https://github.com/scaleway/scaleway-lib/commit/066f68b1133de1c03ac623617ccd7e03ea0fae31) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.24`.

## 8.3.2

### Patch Changes

- [#3855](https://github.com/scaleway/scaleway-lib/pull/3855) [`fb0d13c`](https://github.com/scaleway/scaleway-lib/commit/fb0d13cc97a04324cb571615a15e17a2d88338e8) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.18`.
  Updated dependency `intl-messageformat` to `11.2.15`.

## 8.3.1

### Patch Changes

- [#3804](https://github.com/scaleway/scaleway-lib/pull/3804) [`b61617d`](https://github.com/scaleway/scaleway-lib/commit/b61617d52f1789bdb4ec1e49aaa61cd807eaf531) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.23`.

## 8.3.0

### Minor Changes

- [#3642](https://github.com/scaleway/scaleway-lib/pull/3642) [`8909bb3`](https://github.com/scaleway/scaleway-lib/commit/8909bb31e79c357c06c58025e74df3a3664f694e) Thanks [@chambo-e](https://github.com/chambo-e)! - `I18n` now sets the `lang` attribute on the root element based on the current locale. By default the attribute is set on `document.documentElement`, but you can target a specific element with the new `rootElement` prop. The attribute is updated on mount and whenever the locale is switched with `switchLocale`.

### Patch Changes

- [#3639](https://github.com/scaleway/scaleway-lib/pull/3639) [`9ec0e82`](https://github.com/scaleway/scaleway-lib/commit/9ec0e828a0e6c17208711e4e3c4fff87d1c3f167) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.17`.
  Updated dependency `intl-messageformat` to `11.2.14`.

## 8.2.1

### Patch Changes

- [#3600](https://github.com/scaleway/scaleway-lib/pull/3600) [`a7a5cd1`](https://github.com/scaleway/scaleway-lib/commit/a7a5cd1fbcd8db44419250b86996b2788cc3b827) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.16`.
  Updated dependency `intl-messageformat` to `11.2.13`.

## 8.2.0

### Minor Changes

- [#3590](https://github.com/scaleway/scaleway-lib/pull/3590) [`5f0ae73`](https://github.com/scaleway/scaleway-lib/commit/5f0ae7314a7496ee10786157168faae1ee91e6f3) Thanks [@chambo-e](https://github.com/chambo-e)! - support bytes-per-second

## 8.1.1

### Patch Changes

- [`ff32d61`](https://github.com/scaleway/scaleway-lib/commit/ff32d61424743025fe0374a0bd9fe843a8256f31) Thanks [@chambo-e](https://github.com/chambo-e)! - new clock-milliseconds formatDuration format

## 8.1.0

### Minor Changes

- [#3562](https://github.com/scaleway/scaleway-lib/pull/3562) [`5f68da5`](https://github.com/scaleway/scaleway-lib/commit/5f68da5df1834ccca580b4cb861f6c8eefe433da) Thanks [@chambo-e](https://github.com/chambo-e)! - new `formatDuration` function

  Basic usage
  `formatDuration(3605) => 1 hour 5 seconds`
  Clock format output
  `formatDuration(3605, 'clock') => 01:00:05`
  With date-fns formatDuration options
  `formatDuration(3605, { zero: true, format: ['days', 'hours', 'minutes', 'seconds']}) => 0 days 1 hour 0 minutes 5 seconds`

## 8.0.9

### Patch Changes

- [#3523](https://github.com/scaleway/scaleway-lib/pull/3523) [`02f810b`](https://github.com/scaleway/scaleway-lib/commit/02f810b6b22dcb829d1918152b1bcd6ab80fdd21) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `3.1.7`.

- [#3524](https://github.com/scaleway/scaleway-lib/pull/3524) [`cf830ff`](https://github.com/scaleway/scaleway-lib/commit/cf830ff88cac81929b8e7a57e2976de26c5ce32e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.14`.
  Updated dependency `intl-messageformat` to `11.2.11`.

- [#3539](https://github.com/scaleway/scaleway-lib/pull/3539) [`74ad954`](https://github.com/scaleway/scaleway-lib/commit/74ad954b48217b0d54d884d6788e3bc39f4d20fb) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.15`.
  Updated dependency `intl-messageformat` to `11.2.12`.

## 8.0.8

### Patch Changes

- [#3517](https://github.com/scaleway/scaleway-lib/pull/3517) [`5f9a713`](https://github.com/scaleway/scaleway-lib/commit/5f9a713fc373b72c7334b4234f1261f1236f27c2) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.13`.
  Updated dependency `intl-messageformat` to `11.2.10`.

- [#3518](https://github.com/scaleway/scaleway-lib/pull/3518) [`bd0b4a0`](https://github.com/scaleway/scaleway-lib/commit/bd0b4a044f9b336e5a85054a7a1c78045a70800f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.22`.

## 8.0.7

### Patch Changes

- [#3484](https://github.com/scaleway/scaleway-lib/pull/3484) [`0f668c6`](https://github.com/scaleway/scaleway-lib/commit/0f668c6efec0d6db6983bbcdda7bc700a45ab24c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.19`.

## 8.0.6

### Patch Changes

- [#3479](https://github.com/scaleway/scaleway-lib/pull/3479) [`10a28c4`](https://github.com/scaleway/scaleway-lib/commit/10a28c4a57a0cf9f2327a0c42774fa88e1f7fbfd) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.18`.

- [#3480](https://github.com/scaleway/scaleway-lib/pull/3480) [`38aa6c5`](https://github.com/scaleway/scaleway-lib/commit/38aa6c553423bd74fb2e405f53fcf5a4808d8493) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.12`.
  Updated dependency `intl-messageformat` to `11.2.9`.

## 8.0.5

### Patch Changes

- [#3460](https://github.com/scaleway/scaleway-lib/pull/3460) [`0214160`](https://github.com/scaleway/scaleway-lib/commit/021416001279dd12abdb92ebcd8f3ace11535c7a) Thanks [@philibea](https://github.com/philibea)! - handle load translation in case of network issues

## 8.0.4

### Patch Changes

- [#3407](https://github.com/scaleway/scaleway-lib/pull/3407) [`a0d698b`](https://github.com/scaleway/scaleway-lib/commit/a0d698b67ff92ebccd0bd5ea30cf4dbaff9c3c8e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `3.1.6`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.11`.
  Updated dependency `intl-messageformat` to `11.2.8`.

## 8.0.3

### Patch Changes

- [#3362](https://github.com/scaleway/scaleway-lib/pull/3362) [`86ad1b6`](https://github.com/scaleway/scaleway-lib/commit/86ad1b69c134f0db9403cf57c668ce59e2096c1e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.10`.
  Updated dependency `intl-messageformat` to `11.2.7`.

## 8.0.2

### Patch Changes

- [`9d4b8e1`](https://github.com/scaleway/scaleway-lib/commit/9d4b8e112f867c049c2bff339fa837ea3893bf58) Thanks [@chambo-e](https://github.com/chambo-e)! - properly set pnpm provenance

## 8.0.1

### Patch Changes

- [`df7a292`](https://github.com/scaleway/scaleway-lib/commit/df7a2925fafd5a7795ad915055b3a4c3bfd86ec5) Thanks [@chambo-e](https://github.com/chambo-e)! - add npm provenance

## 8.0.0

### Major Changes

- [#3257](https://github.com/scaleway/scaleway-lib/pull/3257) [`c39a555`](https://github.com/scaleway/scaleway-lib/commit/c39a555d8053446417687df398fc91ebbef29e73) Thanks [@chambo-e](https://github.com/chambo-e)! - update to ESM only

### Patch Changes

- [#3302](https://github.com/scaleway/scaleway-lib/pull/3302) [`b12ff9a`](https://github.com/scaleway/scaleway-lib/commit/b12ff9a7469f65d3d6f025dd7e848436a85c2b1b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `3.1.5`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.8`.
  Updated dependency `intl-messageformat` to `11.2.5`.

- [#3311](https://github.com/scaleway/scaleway-lib/pull/3311) [`277b9e8`](https://github.com/scaleway/scaleway-lib/commit/277b9e8c255ba2113226059836b9e21ad4c812a6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.9`.
  Updated dependency `intl-messageformat` to `11.2.6`.

## 7.2.13

### Patch Changes

- [#3272](https://github.com/scaleway/scaleway-lib/pull/3272) [`04e92f8`](https://github.com/scaleway/scaleway-lib/commit/04e92f8b165e1e4bc8a063cbe199ee3090771f74) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `3.1.4`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.7`.
  Updated dependency `intl-messageformat` to `11.2.4`.

- [#3273](https://github.com/scaleway/scaleway-lib/pull/3273) [`1f4e629`](https://github.com/scaleway/scaleway-lib/commit/1f4e62952414a6a20b23f53e5c380c4c2957bfbf) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `react` to `19.2.6`.
  Updated dependency `react-dom` to `19.2.6`.

## 7.2.12

### Patch Changes

- [#3210](https://github.com/scaleway/scaleway-lib/pull/3210) [`5583c30`](https://github.com/scaleway/scaleway-lib/commit/5583c308957c3b42504f0194e78f8aee133672be) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.16`.

- [#3233](https://github.com/scaleway/scaleway-lib/pull/3233) [`47bfd46`](https://github.com/scaleway/scaleway-lib/commit/47bfd46f809f60543c27968c3d058908413ee54a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `3.1.3`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.6`.
  Updated dependency `intl-messageformat` to `11.2.3`.

- [#3222](https://github.com/scaleway/scaleway-lib/pull/3222) [`7368e4f`](https://github.com/scaleway/scaleway-lib/commit/7368e4fcf9efaf0df221282163b93fedfda9efbd) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.5`.
  Updated dependency `intl-messageformat` to `11.2.2`.

- [#3229](https://github.com/scaleway/scaleway-lib/pull/3229) [`cb2ab8b`](https://github.com/scaleway/scaleway-lib/commit/cb2ab8bb98de0a9d58ae4a715ba22d18be9e6b7f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.17`.

## 7.2.11

### Patch Changes

- [#3182](https://github.com/scaleway/scaleway-lib/pull/3182) [`636f7d4`](https://github.com/scaleway/scaleway-lib/commit/636f7d4e21ecf0f868f307048c27668cd4ba7856) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `react` to `19.2.5`.
  Updated dependency `react-dom` to `19.2.5`.

- [#3143](https://github.com/scaleway/scaleway-lib/pull/3143) [`875585e`](https://github.com/scaleway/scaleway-lib/commit/875585eb2dc9cade590cc58e69f9e2b7b253f36a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `11.0.15`.

## 7.2.10

### Patch Changes

- [#3133](https://github.com/scaleway/scaleway-lib/pull/3133) [`3e247bf`](https://github.com/scaleway/scaleway-lib/commit/3e247bf6678007829c2eb564204256c33a283ef3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.2.0`.
  Updated dependency `intl-messageformat` to `11.2.0`.

## 7.2.9

### Patch Changes

- [#3107](https://github.com/scaleway/scaleway-lib/pull/3107) [`b923270`](https://github.com/scaleway/scaleway-lib/commit/b92327078e4f580b232f758d8e19be979f14661e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.1.2`.
  Updated dependency `@formatjs/fast-memoize` to `3.1.1`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.3`.
  Updated dependency `intl-messageformat` to `11.1.3`.

## 7.2.8

### Patch Changes

- [#3024](https://github.com/scaleway/scaleway-lib/pull/3024) [`7fb782b`](https://github.com/scaleway/scaleway-lib/commit/7fb782b6217d6d2763fd66c7feaf2c87ee90b168) Thanks [@philibea](https://github.com/philibea)! - migrate from rollup to rolldown

## 7.2.7

### Patch Changes

- [#2997](https://github.com/scaleway/scaleway-lib/pull/2997) [`07d5052`](https://github.com/scaleway/scaleway-lib/commit/07d5052aade500f209b44c48008d91dc687b5ccd) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.1.1`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.1`.
  Updated dependency `intl-messageformat` to `11.1.2`.

- [#2977](https://github.com/scaleway/scaleway-lib/pull/2977) [`99cf7ce`](https://github.com/scaleway/scaleway-lib/commit/99cf7cee80a8aaaff5e430276b799ef512af983c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `react` to `19.2.4`.
  Updated dependency `react-dom` to `19.2.4`.

## 7.2.6

### Patch Changes

- [#2953](https://github.com/scaleway/scaleway-lib/pull/2953) [`6318cd9`](https://github.com/scaleway/scaleway-lib/commit/6318cd9cc402799c0827a59e34f73e7c75815ab3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.1.0`.
  Updated dependency `@formatjs/fast-memoize` to `3.1.0`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.5.0`.
  Updated dependency `intl-messageformat` to `11.1.1`.

## 7.2.5

### Patch Changes

- [#2909](https://github.com/scaleway/scaleway-lib/pull/2909) [`075ee9d`](https://github.com/scaleway/scaleway-lib/commit/075ee9d7cf2c9c8f184f0542b709c5cc6e1a18c0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.0.8`.
  Updated dependency `@formatjs/fast-memoize` to `3.0.3`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `3.2.1`.
  Updated dependency `intl-messageformat` to `11.0.9`.

## 7.2.4

### Patch Changes

- [#2902](https://github.com/scaleway/scaleway-lib/pull/2902) [`1c2d3e6`](https://github.com/scaleway/scaleway-lib/commit/1c2d3e60c3fdf2c578a38e4e3a59ce8d5b0d7d1b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `3.0.6`.
  Updated dependency `intl-messageformat` to `11.0.7`.

## 7.2.3

### Patch Changes

- [#2906](https://github.com/scaleway/scaleway-lib/pull/2906) [`210a65c`](https://github.com/scaleway/scaleway-lib/commit/210a65cefad767401e9f5097a854ba2018676e5d) Thanks [@philibea](https://github.com/philibea)! - Export type

## 7.2.2

### Patch Changes

- [#2904](https://github.com/scaleway/scaleway-lib/pull/2904) [`a81933d`](https://github.com/scaleway/scaleway-lib/commit/a81933d7174c574817933b1cb3b526301c08473a) Thanks [@philibea](https://github.com/philibea)! - Export new types

## 7.2.1

### Patch Changes

- [#2872](https://github.com/scaleway/scaleway-lib/pull/2872) [`5a4a5dc`](https://github.com/scaleway/scaleway-lib/commit/5a4a5dc80a8404abb7e76ed54082f5c0c8de3b0b) Thanks [@philibea](https://github.com/philibea)! - Isolated modules, better export of types generated by typescript

## 7.2.0

### Minor Changes

- [#2831](https://github.com/scaleway/scaleway-lib/pull/2831) [`4cb5fc4`](https://github.com/scaleway/scaleway-lib/commit/4cb5fc4ecad9826191edea03cb870511958534cb) Thanks [@alexandre-combemorel](https://github.com/alexandre-combemorel)! - fix: typing issue and force use of string array with at least one element for namespaces in useTranslation hook

## 7.1.1

### Patch Changes

- [#2639](https://github.com/scaleway/scaleway-lib/pull/2639) [`305b084`](https://github.com/scaleway/scaleway-lib/commit/305b0840229836dd77298a5ed4f48937e6e97245) Thanks [@philibea](https://github.com/philibea)! - update packages

## 7.1.0

### Minor Changes

- [#2522](https://github.com/scaleway/scaleway-lib/pull/2522) [`404c277`](https://github.com/scaleway/scaleway-lib/commit/404c277db99c5ad16b0b1c8505d51cd4cdfb8f6a) Thanks [@MathildeJolly](https://github.com/MathildeJolly)! - feat: add format second to formatDate

## 7.0.10

### Patch Changes

- [#2454](https://github.com/scaleway/scaleway-lib/pull/2454) [`4b5252f`](https://github.com/scaleway/scaleway-lib/commit/4b5252faee2fdeae339b5946b2aa23baf97084bd) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.3.3`.
  Updated dependency `intl-messageformat` to `10.7.15`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.11.1`.

## 7.0.9

### Patch Changes

- [#2425](https://github.com/scaleway/scaleway-lib/pull/2425) [`56c7f16`](https://github.com/scaleway/scaleway-lib/commit/56c7f16a92041ebee1e98c3e447ae071e55e1bda) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.7.14`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.11.0`.

- [#2386](https://github.com/scaleway/scaleway-lib/pull/2386) [`dc5e97e`](https://github.com/scaleway/scaleway-lib/commit/dc5e97e8090feb46d8c52d5174441aa90f95e146) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.3.2`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.6`.
  Updated dependency `intl-messageformat` to `10.7.11`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.8`.

- [#2404](https://github.com/scaleway/scaleway-lib/pull/2404) [`09478d8`](https://github.com/scaleway/scaleway-lib/commit/09478d8d64e5b5ac049d44461e6108784833c088) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/icu-messageformat-parser` to `2.10.0`.
  Updated dependency `intl-messageformat` to `10.7.12`.

## 7.0.8

### Patch Changes

- [#2364](https://github.com/scaleway/scaleway-lib/pull/2364) [`463f5bc`](https://github.com/scaleway/scaleway-lib/commit/463f5bc9b67bfca8dc7faa27cac0fda6d13050af) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `react` to `19.0.0`.
  Updated dependency `react-dom` to `19.0.0`.
  Updated dependency `@types/react` to `19.0.0`.
  Updated dependency `@types/react-dom` to `19.0.0`.

## 7.0.7

### Patch Changes

- [#2348](https://github.com/scaleway/scaleway-lib/pull/2348) [`5c36ff0`](https://github.com/scaleway/scaleway-lib/commit/5c36ff03a279a5a1a34a8c898906cb2146eebd56) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `2.2.5`.
  Updated dependency `intl-messageformat` to `10.7.10`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.7`.

- [#2356](https://github.com/scaleway/scaleway-lib/pull/2356) [`de94e6a`](https://github.com/scaleway/scaleway-lib/commit/de94e6a9df2e0f23dd3bb21db60eeb884321df96) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.3.1`.

## 7.0.6

### Patch Changes

- [#2340](https://github.com/scaleway/scaleway-lib/pull/2340) [`ad362e6`](https://github.com/scaleway/scaleway-lib/commit/ad362e698734d631d89433bb01d6763a271f1fb5) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.5`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.4`.
  Updated dependency `intl-messageformat` to `10.7.8`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.5`.

## 7.0.5

### Patch Changes

- [#2303](https://github.com/scaleway/scaleway-lib/pull/2303) [`ed13d8d`](https://github.com/scaleway/scaleway-lib/commit/ed13d8df7edf32f3636d0e43dc5cf8025d87d959) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.4`.
  Updated dependency `intl-messageformat` to `10.7.7`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.4`.

## 7.0.4

### Patch Changes

- [#2285](https://github.com/scaleway/scaleway-lib/pull/2285) [`67d4b79`](https://github.com/scaleway/scaleway-lib/commit/67d4b7990c1d0b7e853a93e65ac5d4c032b6fd31) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.3`.
  Updated dependency `intl-messageformat` to `10.7.5`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.3`.

- [#2287](https://github.com/scaleway/scaleway-lib/pull/2287) [`d9e86d3`](https://github.com/scaleway/scaleway-lib/commit/d9e86d354448056d330f41d6288f6cded643f0ac) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.7.6`.

- [#2272](https://github.com/scaleway/scaleway-lib/pull/2272) [`f48a9a1`](https://github.com/scaleway/scaleway-lib/commit/f48a9a107dbec8ece5d965158a4fdb0f87c57fff) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.1`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.2`.
  Updated dependency `intl-messageformat` to `10.7.3`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.1`.

- [#2279](https://github.com/scaleway/scaleway-lib/pull/2279) [`7a70e95`](https://github.com/scaleway/scaleway-lib/commit/7a70e9539b9b1d637bb948f4b58ecc42e0750b0b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.2`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.3`.
  Updated dependency `intl-messageformat` to `10.7.4`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.9.2`.

- [#2259](https://github.com/scaleway/scaleway-lib/pull/2259) [`2b9a20a`](https://github.com/scaleway/scaleway-lib/commit/2b9a20ab8cd78f4b049327f1a2ed17aefe2ebbe7) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.7.1`.

## 7.0.3

### Patch Changes

- [#2242](https://github.com/scaleway/scaleway-lib/pull/2242) [`7710793`](https://github.com/scaleway/scaleway-lib/commit/77107936aab553757f332b3b5dd8515089947788) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.2.0`.
  Updated dependency `@formatjs/fast-memoize` to `2.2.1`.
  Updated dependency `intl-messageformat` to `10.7.0`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.10`.

## 7.0.2

### Patch Changes

- [#2210](https://github.com/scaleway/scaleway-lib/pull/2210) [`7c717e2`](https://github.com/scaleway/scaleway-lib/commit/7c717e2b02de5ca5e587f854db797566a31b0dd6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `date-fns` to `3.x || 4.x`.

## 7.0.1

### Patch Changes

- [#2177](https://github.com/scaleway/scaleway-lib/pull/2177) [`4addb9a`](https://github.com/scaleway/scaleway-lib/commit/4addb9aa0ae168175fac362646de05a2c760b4de) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `10.1.6`.

- [#2171](https://github.com/scaleway/scaleway-lib/pull/2171) [`f33705e`](https://github.com/scaleway/scaleway-lib/commit/f33705e2a1cec3b4287984559e200327fb2d554c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `10.1.5`.

## 7.0.0

### Major Changes

- [#2112](https://github.com/scaleway/scaleway-lib/pull/2112) [`89f222a`](https://github.com/scaleway/scaleway-lib/commit/89f222a7125b7b9e0ce6fd76931fadf47ca22b2a) Thanks [@alexandre-combemorel](https://github.com/alexandre-combemorel)! - Add typing on locales and remove auto mapping from browser locale to simple locale

## 6.1.10

### Patch Changes

- [#2096](https://github.com/scaleway/scaleway-lib/pull/2096) [`a86bb14`](https://github.com/scaleway/scaleway-lib/commit/a86bb14fdb21ed7a90aca21d27a0e5d074611e6e) Thanks [@alexandre-combemorel](https://github.com/alexandre-combemorel)! - fix default locales browser list

- [#2097](https://github.com/scaleway/scaleway-lib/pull/2097) [`4d578fe`](https://github.com/scaleway/scaleway-lib/commit/4d578fe2a39018271e4616ec17ac250e2550adac) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `10.1.4`.

## 6.1.9

### Patch Changes

- [#2079](https://github.com/scaleway/scaleway-lib/pull/2079) [`5705ac5`](https://github.com/scaleway/scaleway-lib/commit/5705ac5ec19c4b76a6fbfb06bf22a91642cd2b1e) Thanks [@philibea](https://github.com/philibea)! - Fix fallback issue on the default local during translation

## 6.1.8

### Patch Changes

- [#2020](https://github.com/scaleway/scaleway-lib/pull/2020) [`12ae426`](https://github.com/scaleway/scaleway-lib/commit/12ae426c89b05f42afd7618c0a2bb3a953e6aa3a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `2.0.0`.

## 6.1.7

### Patch Changes

- [#1996](https://github.com/scaleway/scaleway-lib/pull/1996) [`3b13549`](https://github.com/scaleway/scaleway-lib/commit/3b13549905dd8a034a75b82f638088df3d54538b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.5.14`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.8`.

## 6.1.6

### Patch Changes

- [#1943](https://github.com/scaleway/scaleway-lib/pull/1943) [`e726def`](https://github.com/scaleway/scaleway-lib/commit/e726def8e0cb4593f800f9acecca51b173ae907a) Thanks [@philibea](https://github.com/philibea)! - Migration from rollup to vite

## 6.1.5

### Patch Changes

- [#1921](https://github.com/scaleway/scaleway-lib/pull/1921) [`249071d`](https://github.com/scaleway/scaleway-lib/commit/249071d412ebb6b7d491d416c9b65c7d6263f06f) Thanks [@philibea](https://github.com/philibea)! - Remove usage of unstable_batch_update from react-dom as it's default behavior of react now

## 6.1.4

### Patch Changes

- [#1891](https://github.com/scaleway/scaleway-lib/pull/1891) [`a4d9fcd`](https://github.com/scaleway/scaleway-lib/commit/a4d9fcd9d5be263790d304fc93d4910a3cd2d3d6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `date-fns` to `3.6.0`.

- [#1889](https://github.com/scaleway/scaleway-lib/pull/1889) [`c88fdac`](https://github.com/scaleway/scaleway-lib/commit/c88fdac4df031c84e0b521560e65dd398a5eb616) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `10.1.1`.

- [#1884](https://github.com/scaleway/scaleway-lib/pull/1884) [`86dbd7c`](https://github.com/scaleway/scaleway-lib/commit/86dbd7c6cb4ca3865e8aa9edc8fb867c2d143257) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `date-fns` to `3.5.0`.

## 6.1.3

### Patch Changes

- [#1867](https://github.com/scaleway/scaleway-lib/pull/1867) [`c22d068`](https://github.com/scaleway/scaleway-lib/commit/c22d068a9fb13a72e0a4fce12683d4a2d82c53c0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `date-fns` to `3.4.0`.

## 6.1.2

### Patch Changes

- [#1797](https://github.com/scaleway/scaleway-lib/pull/1797) [`8dbb01a`](https://github.com/scaleway/scaleway-lib/commit/8dbb01a0c42010898bc07e16cd438ac8353944a4) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.18.2`.
  Updated dependency `intl-messageformat` to `10.5.10`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.5`.

- [#1809](https://github.com/scaleway/scaleway-lib/pull/1809) [`24ef80a`](https://github.com/scaleway/scaleway-lib/commit/24ef80a33e3a282296adf8610ddb972bc4922e93) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `date-fns` to `3.3.1`.

- [#1803](https://github.com/scaleway/scaleway-lib/pull/1803) [`2c60821`](https://github.com/scaleway/scaleway-lib/commit/2c608218a6dc138e264c89af7323f5368be830a5) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `date-fns` to `3.3.0`.

- [#1807](https://github.com/scaleway/scaleway-lib/pull/1807) [`8ff6609`](https://github.com/scaleway/scaleway-lib/commit/8ff6609881b5b7b8178e1634e137bcc65a41a570) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.5.11`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.6`.

- [#1790](https://github.com/scaleway/scaleway-lib/pull/1790) [`e4459c5`](https://github.com/scaleway/scaleway-lib/commit/e4459c55d3fb9ef9fdd9a1f3b03bd28300728379) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.18.1`.
  Updated dependency `intl-messageformat` to `10.5.9`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.4`.

## 6.1.1

### Patch Changes

- [#1782](https://github.com/scaleway/scaleway-lib/pull/1782) [`a3636ad`](https://github.com/scaleway/scaleway-lib/commit/a3636ad488c2cc29e6257ceb00f7cb19154f4e45) Thanks [@philibea](https://github.com/philibea)! - add a onTranslateError function in case of desync traduction between language. This will help to focus only on default language for developers

- [#1780](https://github.com/scaleway/scaleway-lib/pull/1780) [`3341e58`](https://github.com/scaleway/scaleway-lib/commit/3341e5856641f1d55320f9da107b9641a8709238) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `date-fns` to `3.2.0`.

- [#1774](https://github.com/scaleway/scaleway-lib/pull/1774) [`22d954d`](https://github.com/scaleway/scaleway-lib/commit/22d954d6d4b5bac16afbba93f44789e10a7f12e9) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `date-fns` to `3.1.0`.

## 6.1.0

### Minor Changes

- [#1762](https://github.com/scaleway/scaleway-lib/pull/1762) [`d73b2b1`](https://github.com/scaleway/scaleway-lib/commit/d73b2b1aa9420e8f9a2ec49a7055d56cebb91dc0) Thanks [@philibea](https://github.com/philibea)! - Add a non async loadDateLocal possibility

## 6.0.0

### Major Changes

- [#1758](https://github.com/scaleway/scaleway-lib/pull/1758) [`9937482`](https://github.com/scaleway/scaleway-lib/commit/9937482b7773986c8695faefd065bf33b3fbdf91) Thanks [@renovate](https://github.com/apps/renovate)! - Add a onError function for load date-fns locale, fix a bug when a local is removed

### Patch Changes

- [#1758](https://github.com/scaleway/scaleway-lib/pull/1758) [`9937482`](https://github.com/scaleway/scaleway-lib/commit/9937482b7773986c8695faefd065bf33b3fbdf91) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `date-fns` to `2.x || 3.x`.

## 5.4.9

### Patch Changes

- [#1649](https://github.com/scaleway/scaleway-lib/pull/1649) [`a8705fa`](https://github.com/scaleway/scaleway-lib/commit/a8705fafe768f515d685847caa01b71c646f1783) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.5.8`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.3`.

- [#1664](https://github.com/scaleway/scaleway-lib/pull/1664) [`9e19f64`](https://github.com/scaleway/scaleway-lib/commit/9e19f642a41ad5ee1526c097f9b230f729ae7075) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.18.0`.

## 5.4.8

### Patch Changes

- [#1630](https://github.com/scaleway/scaleway-lib/pull/1630) [`56cf7ab`](https://github.com/scaleway/scaleway-lib/commit/56cf7ab634a193a8c53596fc54d77f722ea73460) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.17.3`.
  Updated dependency `intl-messageformat` to `10.5.5`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.1`.

- [#1643](https://github.com/scaleway/scaleway-lib/pull/1643) [`439dca4`](https://github.com/scaleway/scaleway-lib/commit/439dca4a9ca875a758f708a757dccf2f3eab2766) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.17.4`.
  Updated dependency `intl-messageformat` to `10.5.7`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.7.2`.

## 5.4.7

### Patch Changes

- [#1575](https://github.com/scaleway/scaleway-lib/pull/1575) [`74e71ce`](https://github.com/scaleway/scaleway-lib/commit/74e71ceb08648a51f0b0cb32a2ecfb35e849f8ba) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `international-types` to `0.8.1`.

- [#1583](https://github.com/scaleway/scaleway-lib/pull/1583) [`53eba71`](https://github.com/scaleway/scaleway-lib/commit/53eba71738ad5e5ab02ffaf77ce20f191215461a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.5.4`.

## 5.4.6

### Patch Changes

- [#1558](https://github.com/scaleway/scaleway-lib/pull/1558) [`cd4eea2`](https://github.com/scaleway/scaleway-lib/commit/cd4eea26a8e350b3168ff3792838166b4a8b3cd1) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `10.1.0`.

## 5.4.5

### Patch Changes

- [#1526](https://github.com/scaleway/scaleway-lib/pull/1526) [`b2d88d4`](https://github.com/scaleway/scaleway-lib/commit/b2d88d4b5d959d047ae45692b48292a41ab77aab) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.5.3`.

## 5.4.4

### Patch Changes

- [#1511](https://github.com/scaleway/scaleway-lib/pull/1511) [`27667a9`](https://github.com/scaleway/scaleway-lib/commit/27667a99f3b116f2804cce32a9659a351fd16005) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.17.2`.
  Updated dependency `intl-messageformat` to `10.5.2`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.6.2`.

- [#1506](https://github.com/scaleway/scaleway-lib/pull/1506) [`380cbcb`](https://github.com/scaleway/scaleway-lib/commit/380cbcba0a819ba9b2d578d282248d3a9ed5dad9) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.17.1`.
  Updated dependency `intl-messageformat` to `10.5.1`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.6.1`.

## 5.4.3

### Patch Changes

- [#1461](https://github.com/scaleway/scaleway-lib/pull/1461) [`4e4e639`](https://github.com/scaleway/scaleway-lib/commit/4e4e639cd63298f243293c7dc0c78bb937b7eeaa) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Fix OOM when running eslint

- [#1447](https://github.com/scaleway/scaleway-lib/pull/1447) [`2d994f7`](https://github.com/scaleway/scaleway-lib/commit/2d994f757e4a9e5833d2d0a3943a36ca694b8cbb) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `10.0.9`.

- [#1453](https://github.com/scaleway/scaleway-lib/pull/1453) [`68a8a59`](https://github.com/scaleway/scaleway-lib/commit/68a8a595b2e60480372acd6c52316c056d520ec2) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `10.0.12`.

## 5.4.2

### Patch Changes

- [#1437](https://github.com/scaleway/scaleway-lib/pull/1437) [`09a48aa`](https://github.com/scaleway/scaleway-lib/commit/09a48aa5ef72652a017800d759c56d4f5e1733e8) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `international-types` to `0.8.0`.

## 5.4.1

### Patch Changes

- [#1425](https://github.com/scaleway/scaleway-lib/pull/1425) [`bd17af6`](https://github.com/scaleway/scaleway-lib/commit/bd17af6f89fe87373929ebb14de5f36fab7cf3e0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `international-types` to `0.7.0`.

- [#1413](https://github.com/scaleway/scaleway-lib/pull/1413) [`9379e7a`](https://github.com/scaleway/scaleway-lib/commit/9379e7a1390e563084e1257e20f549d150bae0d9) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `filesize` to `10.0.8`.

## 5.4.0

### Minor Changes

- [#1405](https://github.com/scaleway/scaleway-lib/pull/1405) [`70da89b`](https://github.com/scaleway/scaleway-lib/commit/70da89be9163016e885c5f68825f81d8d75a4e63) Thanks [@vincentaudebert](https://github.com/vincentaudebert)! - Allow to change base on formatUnit calculations

## 5.3.4

### Patch Changes

- [#1395](https://github.com/scaleway/scaleway-lib/pull/1395) [`e688b0d`](https://github.com/scaleway/scaleway-lib/commit/e688b0dc7fddc8ce5e4c807d14adaf39247ff2c0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `international-types` to `0.6.2`.

## 5.3.3

### Patch Changes

- [#1380](https://github.com/scaleway/scaleway-lib/pull/1380) [`c0e0d51`](https://github.com/scaleway/scaleway-lib/commit/c0e0d5104680149f9b38ae509b17d14a66c4d733) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Add `exports` field & fix package lint errors

- [#1361](https://github.com/scaleway/scaleway-lib/pull/1361) [`f9c9306`](https://github.com/scaleway/scaleway-lib/commit/f9c930653273415955b365ab4a829918a5d7eb2b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `international-types` to `0.5.0`.

- [#1363](https://github.com/scaleway/scaleway-lib/pull/1363) [`0741338`](https://github.com/scaleway/scaleway-lib/commit/0741338d37e6a3002c26c261226b500f95af8785) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `international-types` to `0.5.1`.

- [#1377](https://github.com/scaleway/scaleway-lib/pull/1377) [`ab88feb`](https://github.com/scaleway/scaleway-lib/commit/ab88feb5328504d23d6c500f8118b54c0d81b81c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `international-types` to `0.5.2`.

- [#1378](https://github.com/scaleway/scaleway-lib/pull/1378) [`85d4409`](https://github.com/scaleway/scaleway-lib/commit/85d440904d1a4c4b0a9b21f53f7c85ac3d682df8) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `international-types` to `0.5.3`.

## 5.3.2

### Patch Changes

- [#1334](https://github.com/scaleway/scaleway-lib/pull/1334) [`eb658c0`](https://github.com/scaleway/scaleway-lib/commit/eb658c04c70a2a0917ee687a53226dd097521979) Thanks [@chambo-e](https://github.com/chambo-e)! - Update dependecies

## 5.3.1

### Patch Changes

- [#1330](https://github.com/scaleway/scaleway-lib/pull/1330) [`915cfb1`](https://github.com/scaleway/scaleway-lib/commit/915cfb19b6490a29c7a512ad84fb3ef72b91d959) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/ecma402-abstract` to `1.16.0`.
  Updated dependency `@formatjs/fast-memoize` to `2.1.0`.
  Updated dependency `intl-messageformat` to `10.4.0`.
  Updated dependency `@rollup/plugin-node-resolve` to `15.0.2`.
  Updated dependency `@formatjs/icu-messageformat-parser` to `2.5.0`.

## 5.3.0

### Minor Changes

- [#1320](https://github.com/scaleway/scaleway-lib/pull/1320) [`8da6d75`](https://github.com/scaleway/scaleway-lib/commit/8da6d7553ca5d1cfd7c703c03bb94ce97591feff) Thanks [@ModuloM](https://github.com/ModuloM)! - feat(use-i18n): make the provider compatible with server side rendering

## 5.2.2

### Patch Changes

- [#1306](https://github.com/scaleway/scaleway-lib/pull/1306) [`03505bd`](https://github.com/scaleway/scaleway-lib/commit/03505bdaccc301ff04e5bc04207c3d8e2b02c6e7) Thanks [@chambo-e](https://github.com/chambo-e)! - Update dependencies

## 5.2.1

### Patch Changes

- [#1295](https://github.com/scaleway/scaleway-lib/pull/1295) [`d3ef5a4`](https://github.com/scaleway/scaleway-lib/commit/d3ef5a460fa496d23d3e376128e88042d52baed8) Thanks [@chambo-e](https://github.com/chambo-e)! - Update dependencies

- [#1281](https://github.com/scaleway/scaleway-lib/pull/1281) [`8b1390c`](https://github.com/scaleway/scaleway-lib/commit/8b1390cf447e9b5b3254dd84d347d351369c3a4a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `international-types` to `0.4.0`.

## 5.2.0

### Minor Changes

- [#1276](https://github.com/scaleway/scaleway-lib/pull/1276) [`475fdd6`](https://github.com/scaleway/scaleway-lib/commit/475fdd657848bf0307a0fc193cfcc07bdee37843) Thanks [@DorianMaliszewski](https://github.com/DorianMaliszewski)! - enableDebugKey should always return the key

## 5.1.2

### Patch Changes

- [#1264](https://github.com/scaleway/scaleway-lib/pull/1264) [`004f8ed`](https://github.com/scaleway/scaleway-lib/commit/004f8ed5c2b5388b3e19ecc5d6e93ebf403a9620) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `prettier` to `2.8.6`.
  Updated dependency `filesize` to `10.0.7`.

## 5.1.1

### Patch Changes

- [#1250](https://github.com/scaleway/scaleway-lib/pull/1250) [`89ca903`](https://github.com/scaleway/scaleway-lib/commit/89ca90300a675429c4aa04a40fea8775e89c4e89) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@formatjs/fast-memoize` to `2.0.1`.

- [#1241](https://github.com/scaleway/scaleway-lib/pull/1241) [`846482b`](https://github.com/scaleway/scaleway-lib/commit/846482b7752fb3fc2b6addbee4c2f8ff037f4170) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `intl-messageformat` to `10.3.3`.

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.1.0 (2023-03-09)

### :package: Chore

- **release:** publish ([cfa941f](https://github.com/scaleway/scaleway-lib/commit/cfa941f76446fe539b839f6d19cb8b5dcb6ff81a))

### :gear: Features

- introduce new @scaleway/changesets-renovate package ([#1216](https://github.com/scaleway/scaleway-lib/issues/1216)) ([db88cd0](https://github.com/scaleway/scaleway-lib/commit/db88cd04970fa234a1fb83b5f6f18f2dbbb3c635))

## 5.0.7 (2023-02-20)

### :package: Chore

- **release:** publish ([b76e45d](https://github.com/scaleway/scaleway-lib/commit/b76e45dff6602c566e69343c1ddddfc304d20f92))

### :bug: Bug Fixes

- **deps:** update formatjs monorepo ([#1208](https://github.com/scaleway/scaleway-lib/issues/1208)) ([390bc75](https://github.com/scaleway/scaleway-lib/commit/390bc75dfa2833b30c7ac85d76e0832b8aead5b6))

## 5.0.6 (2023-02-17)

### :package: Chore

- **release:** publish ([9e09af9](https://github.com/scaleway/scaleway-lib/commit/9e09af9dd6e14e7ac6899b294028e14e54487032))

### :bug: Bug Fixes

- **use-i18n:** revert international-types to 0.3.7 ([#1201](https://github.com/scaleway/scaleway-lib/issues/1201)) ([9e7300a](https://github.com/scaleway/scaleway-lib/commit/9e7300a0aad14a96a9f36183d46376e53434847a))

## [5.0.5](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@5.0.4...@scaleway/use-i18n@5.0.5) (2023-02-06)

### :bug: Bug Fixes

- **deps:** update formatjs monorepo ([#1185](https://github.com/scaleway/scaleway-lib/issues/1185)) ([76b6cc0](https://github.com/scaleway/scaleway-lib/commit/76b6cc00c39aee23a576f92487065eae5ad0cb6c))

## 5.0.4 (2023-02-03)

### :package: Chore

- **release:** publish ([0d4de47](https://github.com/scaleway/scaleway-lib/commit/0d4de4729db8244faa75708a756529bd92e8fc1e))

### :bug: Bug Fixes

- **deps:** update formatjs monorepo ([#1178](https://github.com/scaleway/scaleway-lib/issues/1178)) ([0dbcfc5](https://github.com/scaleway/scaleway-lib/commit/0dbcfc5a0a10eb31d594a20c417f6a5879d72d57))

## [5.0.3](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@5.0.2...@scaleway/use-i18n@5.0.3) (2023-01-26)

### :package: Chore

- **deps:** bump international-types to 0.3.8 ([#1177](https://github.com/scaleway/scaleway-lib/issues/1177)) ([95e8450](https://github.com/scaleway/scaleway-lib/commit/95e84501a6e9e5b8986791389ab6f665a26fb131))

## 5.0.2 (2023-01-25)

### :package: Chore

- **deps:** bump international-types to 0.3.7 ([#1176](https://github.com/scaleway/scaleway-lib/issues/1176)) ([3a7902e](https://github.com/scaleway/scaleway-lib/commit/3a7902e49dff0c72a2c023f6d548637fa83fa695))
- **release:** publish ([77af5ae](https://github.com/scaleway/scaleway-lib/commit/77af5ae4f229209825c587c643be0f43756cdebe))

## 5.0.1 (2023-01-13)

### :package: Chore

- **release:** publish ([9d6de7b](https://github.com/scaleway/scaleway-lib/commit/9d6de7b63065f53774cb64b0e5a46a868dc9933a))

### :bug: Bug Fixes

- harden ts code ([#1158](https://github.com/scaleway/scaleway-lib/issues/1158)) ([7e2130e](https://github.com/scaleway/scaleway-lib/commit/7e2130ea4c2a079c69ec49b27444daa8f6076d03))

## [5.0.0](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@4.1.10...@scaleway/use-i18n@5.0.0) (2023-01-06)

### ⚠ BREAKING CHANGES

- packages are ESM only

### :gear: Features

- publish packages as ESM only ([#1145](https://github.com/scaleway/scaleway-lib/issues/1145)) ([4c25097](https://github.com/scaleway/scaleway-lib/commit/4c25097254a5ba7f0a5dbb6fdf5d6578a75f777a))

## [4.1.10](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@4.1.9...@scaleway/use-i18n@4.1.10) (2023-01-06)

### :package: Chore

- **devDeps:** upgrade deps ([#1144](https://github.com/scaleway/scaleway-lib/issues/1144)) ([8a2d30d](https://github.com/scaleway/scaleway-lib/commit/8a2d30d77c7a0047c733d3d0dc9f16ac8dd35a8c))

## [4.1.9](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@4.1.8...@scaleway/use-i18n@4.1.9) (2023-01-04)

### Bug Fixes

- **prop-types:** remove usage of proptypes ([#1140](https://github.com/scaleway/scaleway-lib/issues/1140)) ([f511af5](https://github.com/scaleway/scaleway-lib/commit/f511af5d81d765274b4b86cebd676229aea7bc8e))

## 4.1.8 (2022-12-29)

### Bug Fixes

- specify sideEffect free packages ([#1134](https://github.com/scaleway/scaleway-lib/issues/1134)) ([20510f0](https://github.com/scaleway/scaleway-lib/commit/20510f0f66fde99e682529db28fe85d580efe474))

## 4.1.7 (2022-12-27)

**Note:** Version bump only for package @scaleway/use-i18n

## 4.1.6 (2022-12-23)

### Bug Fixes

- **use-i18n:** correct formatUnit type ([#1128](https://github.com/scaleway/scaleway-lib/issues/1128)) ([9697775](https://github.com/scaleway/scaleway-lib/commit/9697775fd173da91b331bb9975663bb33d0976fd))

## 4.1.5 (2022-12-14)

### Bug Fixes

- **deps:** update dependency filesize to v10.0.6 ([#1115](https://github.com/scaleway/scaleway-lib/issues/1115)) ([461afd2](https://github.com/scaleway/scaleway-lib/commit/461afd2d60cbd3bc22156bdb9dd1686ba5026c30))

## 4.1.4 (2022-12-09)

**Note:** Version bump only for package @scaleway/use-i18n

## [4.1.3](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@4.1.2...@scaleway/use-i18n@4.1.3) (2022-12-07)

### Bug Fixes

- **deps:** update dependency @formatjs/ecma402-abstract to v1.14.3 ([#1105](https://github.com/scaleway/scaleway-lib/issues/1105)) ([ce73ade](https://github.com/scaleway/scaleway-lib/commit/ce73adee4ce6a514f9f88df262db3466a218056c))

## 4.1.2 (2022-12-07)

### Bug Fixes

- **deps:** update formatjs monorepo ([#1096](https://github.com/scaleway/scaleway-lib/issues/1096)) ([775cacd](https://github.com/scaleway/scaleway-lib/commit/775cacd387257768d90f27419769f3034abb7ce0))

## 4.1.1 (2022-12-01)

**Note:** Version bump only for package @scaleway/use-i18n

## 4.1.0 (2022-11-18)

### Features

- **eslint:** disabled usage of export \* ([#1080](https://github.com/scaleway/scaleway-lib/issues/1080)) ([bb5a796](https://github.com/scaleway/scaleway-lib/commit/bb5a796131c50d1958750c08c0522dedfeb2365e))

## [4.0.0](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.10.1...@scaleway/use-i18n@4.0.0) (2022-10-27)

### ⚠ BREAKING CHANGES

- **use-i18n:** required generic (#1061)

### Features

- **use-i18n:** required generic ([#1061](https://github.com/scaleway/scaleway-lib/issues/1061)) ([04b2451](https://github.com/scaleway/scaleway-lib/commit/04b2451ab0b6e4bb56042a3ef7dbb36eb9a7911b))

## [3.10.1](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.10.0...@scaleway/use-i18n@3.10.1) (2022-10-27)

### Reverts

- Revert "feat(use-i18n): required generic (#1059)" (#1060) ([93c8d81](https://github.com/scaleway/scaleway-lib/commit/93c8d81fae9b730c576ee234918e7e99786ea4b3)), closes [#1059](https://github.com/scaleway/scaleway-lib/issues/1059) [#1060](https://github.com/scaleway/scaleway-lib/issues/1060)

## 3.10.0 (2022-10-27)

### Features

- **use-i18n:** required generic ([#1059](https://github.com/scaleway/scaleway-lib/issues/1059)) ([e028640](https://github.com/scaleway/scaleway-lib/commit/e0286405d2b10238e6d1aa45e6ca17e90b2abc7f))

## 3.9.2 (2022-10-23)

### Bug Fixes

- **deps:** update dependency intl-messageformat to v10.2.1 ([#1040](https://github.com/scaleway/scaleway-lib/issues/1040)) ([7617c0d](https://github.com/scaleway/scaleway-lib/commit/7617c0de6df22bd1c7a50f02bcf18d77d8888792))

## [3.9.1](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.9.0...@scaleway/use-i18n@3.9.1) (2022-10-21)

### Bug Fixes

- **use-i18n:** add back custom translate function for namespaceTranslation ([#1048](https://github.com/scaleway/scaleway-lib/issues/1048)) ([3223c77](https://github.com/scaleway/scaleway-lib/commit/3223c77650a4435f94efbe944d9f7964d74858bb))

## 3.9.0 (2022-10-21)

### Features

- **i18n:** always required Locale generic ([#1044](https://github.com/scaleway/scaleway-lib/issues/1044)) ([849da5c](https://github.com/scaleway/scaleway-lib/commit/849da5cb758cd3f6e8a5f4ddf01da57665601bcc))

## 3.8.0 (2022-10-14)

### Features

- **i18n:** add types for react components in params value ([#1034](https://github.com/scaleway/scaleway-lib/issues/1034)) ([1b8b88b](https://github.com/scaleway/scaleway-lib/commit/1b8b88b2b784b1d9b0f4a73e7199aa2ffc8b2c2b))

### Bug Fixes

- **deps:** update dependency intl-messageformat to v10.2.0 ([#1033](https://github.com/scaleway/scaleway-lib/issues/1033)) ([a1807dc](https://github.com/scaleway/scaleway-lib/commit/a1807dc3dd1537eee6f60aeba39b6156d22e4094))

## 3.7.4 (2022-10-04)

### Bug Fixes

- **deps:** update dependency filesize to v10 ([#1010](https://github.com/scaleway/scaleway-lib/issues/1010)) ([0a1ccfe](https://github.com/scaleway/scaleway-lib/commit/0a1ccfeac3d71a94af7f2cc5fedc4edb2380c602))

## [3.7.3](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.7.2...@scaleway/use-i18n@3.7.3) (2022-09-29)

### Reverts

- Revert "fix(deps): update dependency filesize to v10 (#1009)" (#1011) ([5e64bd1](https://github.com/scaleway/scaleway-lib/commit/5e64bd139787039dc41a019053ac7fbeb6702a1c)), closes [#1009](https://github.com/scaleway/scaleway-lib/issues/1009) [#1011](https://github.com/scaleway/scaleway-lib/issues/1011)

## 3.7.2 (2022-09-29)

### Bug Fixes

- **deps:** update dependency filesize to v10 ([#1009](https://github.com/scaleway/scaleway-lib/issues/1009)) ([d487588](https://github.com/scaleway/scaleway-lib/commit/d487588ceba2ed3f272919be373cf0a2d117fc65))

## 3.7.1 (2022-09-29)

### Bug Fixes

- **deps:** update dependency intl-messageformat to v10.1.5 ([#1007](https://github.com/scaleway/scaleway-lib/issues/1007)) ([411b752](https://github.com/scaleway/scaleway-lib/commit/411b7520436259f86398faf7e2b84fe79876daab))

## 3.7.0 (2022-09-29)

### Features

- **i18n:** enable jsx element as prop value ([#1008](https://github.com/scaleway/scaleway-lib/issues/1008)) ([46241f0](https://github.com/scaleway/scaleway-lib/commit/46241f09f96a67446d6671298b8c1c000be6dee5))

## 3.6.2 (2022-09-14)

### Bug Fixes

- **deps:** update dependency date-fns to v2.29.3 ([#983](https://github.com/scaleway/scaleway-lib/issues/983)) ([f900779](https://github.com/scaleway/scaleway-lib/commit/f9007793be5e4046104dfe3862174d1995860ace))

## [3.6.1](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.6.0...@scaleway/use-i18n@3.6.1) (2022-09-01)

**Note:** Version bump only for package @scaleway/use-i18n

## 3.6.0 (2022-09-01)

### Features

- **use-i18:** typesafe useTranslation ([#956](https://github.com/scaleway/scaleway-lib/issues/956)) ([cfe9757](https://github.com/scaleway/scaleway-lib/commit/cfe97578eba1393d311fcb8773654a2bef99cdff))

## 3.5.3 (2022-08-29)

### Bug Fixes

- **deps:** update dependency @formatjs/ecma402-abstract to v1.12.0 ([#951](https://github.com/scaleway/scaleway-lib/issues/951)) ([8d7ceeb](https://github.com/scaleway/scaleway-lib/commit/8d7ceebfa376cb81ef0bc988c2022c3a93f81cc6))

## 3.5.2 (2022-08-29)

**Note:** Version bump only for package @scaleway/use-i18n

## [3.5.1](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.5.0...@scaleway/use-i18n@3.5.1) (2022-08-29)

### Bug Fixes

- **deps:** update dependency intl-messageformat to v10.1.4 ([#947](https://github.com/scaleway/scaleway-lib/issues/947)) ([b41d260](https://github.com/scaleway/scaleway-lib/commit/b41d26084a1b9d12383455394dd446bc40c9151f))

## 3.5.0 (2022-08-26)

### Features

- **use-i18n:** add type safety ([#865](https://github.com/scaleway/scaleway-lib/issues/865)) ([c6b0d07](https://github.com/scaleway/scaleway-lib/commit/c6b0d07fc8195d8ee1fc2f70d39731c4ed6e4573))

## [3.4.3](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.4.2...@scaleway/use-i18n@3.4.3) (2022-08-22)

### Bug Fixes

- **deps:** update dependency @formatjs/fast-memoize to v1.2.6 ([#930](https://github.com/scaleway/scaleway-lib/issues/930)) ([36ea380](https://github.com/scaleway/scaleway-lib/commit/36ea3805ae7c654cb68026063e06285b6274ee43))

## [3.4.2](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.4.1...@scaleway/use-i18n@3.4.2) (2022-08-22)

### Bug Fixes

- **deps:** update dependency @formatjs/ecma402-abstract to v1.11.10 ([#929](https://github.com/scaleway/scaleway-lib/issues/929)) ([fcb9e50](https://github.com/scaleway/scaleway-lib/commit/fcb9e501b9190ff89b4b0b0a134db078ed12ec02))
- **deps:** update dependency intl-messageformat to v10.1.3 ([#931](https://github.com/scaleway/scaleway-lib/issues/931)) ([5894089](https://github.com/scaleway/scaleway-lib/commit/5894089c1b9513654891798030f09a03398344ad))

## [3.4.1](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.4.0...@scaleway/use-i18n@3.4.1) (2022-08-19)

### Bug Fixes

- **deps:** update dependency date-fns to v2.29.2 ([#924](https://github.com/scaleway/scaleway-lib/issues/924)) ([ad707e6](https://github.com/scaleway/scaleway-lib/commit/ad707e659e5fa7ea26c1afcdae4f27c31dbef435))

## 3.4.0 (2022-08-19)

### Features

- react 18 only ([#925](https://github.com/scaleway/scaleway-lib/issues/925)) ([f46adf6](https://github.com/scaleway/scaleway-lib/commit/f46adf6f4e38dc6fbabedaef8faad3ee654444a6))

## 3.3.16 (2022-08-01)

**Note:** Version bump only for package @scaleway/use-i18n

## 3.3.15 (2022-07-25)

### Bug Fixes

- **deps:** update dependency date-fns to v2.29.1 ([#894](https://github.com/scaleway/scaleway-lib/issues/894)) ([df86eff](https://github.com/scaleway/scaleway-lib/commit/df86eff386f559754659a6926d849445f90632d4))

## 3.3.14 (2022-07-11)

### Bug Fixes

- **deps:** update formatjs monorepo ([#869](https://github.com/scaleway/scaleway-lib/issues/869)) ([b662554](https://github.com/scaleway/scaleway-lib/commit/b662554833b908cbea5403c85f71b45cf8d8df6b))

## 3.3.13 (2022-06-28)

### Bug Fixes

- **deps:** update dependency filesize to v9.0.11 ([#862](https://github.com/scaleway/scaleway-lib/issues/862)) ([a84e7c9](https://github.com/scaleway/scaleway-lib/commit/a84e7c972cba744132b09322eaf40631351a9c69))

## 3.3.12 (2022-06-24)

### Bug Fixes

- **deps:** update dependency filesize to v9.0.9 ([#843](https://github.com/scaleway/scaleway-lib/issues/843)) ([c015d86](https://github.com/scaleway/scaleway-lib/commit/c015d860a144e8e6120c4a39b6b2a3510dd9cc05))

## 3.3.11 (2022-06-16)

### Bug Fixes

- **deps:** update dependency filesize to v9.0.4 ([#842](https://github.com/scaleway/scaleway-lib/issues/842)) ([c1fcef4](https://github.com/scaleway/scaleway-lib/commit/c1fcef4d383f0ff3569216dbfc9cb646c35239ec))

## [3.3.10](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.3.9...@scaleway/use-i18n@3.3.10) (2022-06-13)

### Bug Fixes

- **deps:** update dependency filesize to v9.0.2 ([#837](https://github.com/scaleway/scaleway-lib/issues/837)) ([c27143c](https://github.com/scaleway/scaleway-lib/commit/c27143c3ffad0d277740f16da45bcdbcaafaaf78))

## 3.3.9 (2022-06-09)

**Note:** Version bump only for package @scaleway/use-i18n

## 3.3.8 (2022-06-06)

### Bug Fixes

- **deps:** update formatjs monorepo ([#827](https://github.com/scaleway/scaleway-lib/issues/827)) ([3661937](https://github.com/scaleway/scaleway-lib/commit/3661937ebb20223c6fa82bfaba0fa018fa29717a))

## 3.3.7 (2022-06-02)

### Bug Fixes

- **deps:** update dependency filesize to v9.0.1 ([#819](https://github.com/scaleway/scaleway-lib/issues/819)) ([8ad7123](https://github.com/scaleway/scaleway-lib/commit/8ad7123a18e433bea487da0069a0479a55729ef2))

### [3.3.6](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.3.5...@scaleway/use-i18n@3.3.6) (2022-05-27)

### Bug Fixes

- **deps:** update dependency filesize to v9 ([#803](https://github.com/scaleway/scaleway-lib/issues/803)) ([88ba2b3](https://github.com/scaleway/scaleway-lib/commit/88ba2b35636877ebc1801339d6eae2e81766594c))

### 3.3.5 (2022-05-27)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.3.4](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.3.3...@scaleway/use-i18n@3.3.4) (2022-05-24)

### Bug Fixes

- **deps:** update dependency intl-messageformat to v10 ([#789](https://github.com/scaleway/scaleway-lib/issues/789)) ([2d94579](https://github.com/scaleway/scaleway-lib/commit/2d94579acff40023db2bb34c589ceeb09355e5d0))

### 3.3.3 (2022-05-24)

### Bug Fixes

- **deps:** update formatjs monorepo ([#788](https://github.com/scaleway/scaleway-lib/issues/788)) ([d0c0f0c](https://github.com/scaleway/scaleway-lib/commit/d0c0f0c85354c8777dc93486a2b3d649e525a47c))

### 3.3.2 (2022-05-11)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.3.1 (2022-04-28)

### Bug Fixes

- **deps:** update dependency intl-messageformat to v9.13.0 ([#744](https://github.com/scaleway/scaleway-lib/issues/744)) ([40df5b1](https://github.com/scaleway/scaleway-lib/commit/40df5b1166af2113bc11970dfb44d534ae11ba02))

## [3.3.0](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.2.14...@scaleway/use-i18n@3.3.0) (2022-04-05)

### Features

- **react:** new automatic runtime ([#695](https://github.com/scaleway/scaleway-lib/issues/695)) ([8238a62](https://github.com/scaleway/scaleway-lib/commit/8238a6258999141c585d8051b18c1076b0a5fae5))

### 3.2.14 (2022-04-05)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.2.13 (2022-03-31)

### Bug Fixes

- **deps:** update formatjs monorepo ([#686](https://github.com/scaleway/scaleway-lib/issues/686)) ([2bcb2d0](https://github.com/scaleway/scaleway-lib/commit/2bcb2d0e3cdc47c8e3d014639ab4422c576a80a6))

### 3.2.12 (2022-03-11)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.2.11 (2022-02-15)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.2.10 (2022-02-15)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.2.9 (2022-02-07)

### Bug Fixes

- **deps:** update formatjs monorepo ([#622](https://github.com/scaleway/scaleway-lib/issues/622)) ([148bb65](https://github.com/scaleway/scaleway-lib/commit/148bb6514aa8983577084700bf5d0f616687f980))

### 3.2.8 (2022-01-25)

### Bug Fixes

- **deps:** update formatjs monorepo ([#610](https://github.com/scaleway/scaleway-lib/issues/610)) ([d43ebd2](https://github.com/scaleway/scaleway-lib/commit/d43ebd29d54d81ef3af46464e5af526f810fad51))

### 3.2.7 (2022-01-20)

### Bug Fixes

- **deps:** update dependency filesize to v8.0.7 ([#601](https://github.com/scaleway/scaleway-lib/issues/601)) ([ea1e378](https://github.com/scaleway/scaleway-lib/commit/ea1e3782b96f950c57678bf91ccdc94aeee663e7))

### 3.2.6 (2022-01-18)

### Bug Fixes

- **deps:** update dependency intl-messageformat to v9.11.2 ([#595](https://github.com/scaleway/scaleway-lib/issues/595)) ([b6bb0e0](https://github.com/scaleway/scaleway-lib/commit/b6bb0e08eb4c12607f27cc44f4372a790380656d))

### 3.2.5 (2022-01-12)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.2.4](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.2.3...@scaleway/use-i18n@3.2.4) (2022-01-10)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.2.3](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.2.2...@scaleway/use-i18n@3.2.3) (2022-01-07)

### Bug Fixes

- correct last typescript errors + add ci check ([#578](https://github.com/scaleway/scaleway-lib/issues/578)) ([93df790](https://github.com/scaleway/scaleway-lib/commit/93df7902730514649d5a8e8a4a6f66d1ddd62abd))

### [3.2.2](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.2.1...@scaleway/use-i18n@3.2.2) (2022-01-06)

### Bug Fixes

- **deps:** update dependency prop-types to v15.8.1 ([#579](https://github.com/scaleway/scaleway-lib/issues/579)) ([b4379ec](https://github.com/scaleway/scaleway-lib/commit/b4379eceffb075b1b4dc03eaa6da835e1433ce6e))

### 3.2.1 (2022-01-04)

### Bug Fixes

- **deps:** pin dependency @formatjs/ecma402-abstract to 1.11.1 ([#577](https://github.com/scaleway/scaleway-lib/issues/577)) ([21a076a](https://github.com/scaleway/scaleway-lib/commit/21a076aa4822294dc182201d654274a0ebae45e4))
- **deps:** update formatjs monorepo ([#527](https://github.com/scaleway/scaleway-lib/issues/527)) ([4b54f61](https://github.com/scaleway/scaleway-lib/commit/4b54f611759a1ca7f9b1762966222ef2143ea38d))

## 3.2.0 (2022-01-03)

### Features

- **use-i18n:** allow default date-fns locale instead of lazy loading ([#547](https://github.com/scaleway/scaleway-lib/issues/547)) ([77606c7](https://github.com/scaleway/scaleway-lib/commit/77606c782ca946d6f5b71c43073f0707ca54f803))

### Bug Fixes

- **deps:** update dependency date-fns to v2.28.0 ([#569](https://github.com/scaleway/scaleway-lib/issues/569)) ([acc5dbe](https://github.com/scaleway/scaleway-lib/commit/acc5dbe121a7661b4afdf0421a5293d1ee2432f4))

### [3.1.27](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.26...@scaleway/use-i18n@3.1.27) (2021-12-24)

### Bug Fixes

- **deps:** update dependency prop-types to v15.8.0 ([#556](https://github.com/scaleway/scaleway-lib/issues/556)) ([24bede8](https://github.com/scaleway/scaleway-lib/commit/24bede8b2174d2b470e8bc7653789bb72158185f))

### 3.1.26 (2021-12-20)

### Bug Fixes

- **use-i18n:** optional options type on formatDate ([#545](https://github.com/scaleway/scaleway-lib/issues/545)) ([88bb172](https://github.com/scaleway/scaleway-lib/commit/88bb17247e5bedea6e22456618405ed502bd9064))

### [3.1.25](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.24...@scaleway/use-i18n@3.1.25) (2021-12-10)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.1.24 (2021-12-07)

### Bug Fixes

- **deps:** update dependency date-fns to v2.27.0 ([#522](https://github.com/scaleway/scaleway-lib/issues/522)) ([461386f](https://github.com/scaleway/scaleway-lib/commit/461386f0240e01e836fa3144cbdd07df5e720b0d))

### [3.1.23](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.22...@scaleway/use-i18n@3.1.23) (2021-11-22)

### Bug Fixes

- **deps:** update dependency date-fns to v2.26.0 ([#507](https://github.com/scaleway/scaleway-lib/issues/507)) ([2f1f58b](https://github.com/scaleway/scaleway-lib/commit/2f1f58b03ea8ce26c48c9417b09ebdf005724174))

### 3.1.22 (2021-11-18)

### Bug Fixes

- **deps:** update dependency intl-messageformat to v9.9.6 ([#495](https://github.com/scaleway/scaleway-lib/issues/495)) ([50be8b3](https://github.com/scaleway/scaleway-lib/commit/50be8b34a3934cf8fdde30ddb185bce7e7875f7e))

### [3.1.21](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.20...@scaleway/use-i18n@3.1.21) (2021-11-16)

### Bug Fixes

- correct some eslint errors ([#490](https://github.com/scaleway/scaleway-lib/issues/490)) ([e8aecf6](https://github.com/scaleway/scaleway-lib/commit/e8aecf66db19e55623ff39d34a6d20076f151584))

### 3.1.20 (2021-11-15)

### Bug Fixes

- **deps:** update dependency intl-messageformat to v9.9.5 ([#483](https://github.com/scaleway/scaleway-lib/issues/483)) ([9787dd3](https://github.com/scaleway/scaleway-lib/commit/9787dd381943aeda352fd1286179a0f83c990fc1))

### [3.1.19](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.18...@scaleway/use-i18n@3.1.19) (2021-11-09)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.1.18](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.17...@scaleway/use-i18n@3.1.18) (2021-11-08)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.1.17](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.16...@scaleway/use-i18n@3.1.17) (2021-11-08)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.1.16 (2021-11-08)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.1.15](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.14...@scaleway/use-i18n@3.1.15) (2021-11-08)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.1.14](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.13...@scaleway/use-i18n@3.1.14) (2021-11-08)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.1.13 (2021-11-03)

### Bug Fixes

- **deps:** update dependency filesize to v8.0.6 ([#461](https://github.com/scaleway/scaleway-lib/issues/461)) ([ede6966](https://github.com/scaleway/scaleway-lib/commit/ede69667dd04f01a9a137c3561649fc7e4e6eb01))

### 3.1.12 (2021-10-25)

### Bug Fixes

- **deps:** update dependency intl-messageformat to v9.9.4 ([#454](https://github.com/scaleway/scaleway-lib/issues/454)) ([ed56e39](https://github.com/scaleway/scaleway-lib/commit/ed56e3957db178136dde4bc22fe1a8237261f199))

### 3.1.11 (2021-10-22)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.1.10](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.9...@scaleway/use-i18n@3.1.10) (2021-10-21)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.1.9 (2021-10-21)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.1.8 (2021-09-01)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.1.7 (2021-08-27)

### Bug Fixes

- **use-i18n:** do not use typescript global namespace ([#343](https://github.com/scaleway/scaleway-lib/issues/343)) ([c339adc](https://github.com/scaleway/scaleway-lib/commit/c339adce45734be5aab76de457320e76bba486a6))

### [3.1.6](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.5...@scaleway/use-i18n@3.1.6) (2021-08-23)

### Bug Fixes

- **use-i18n:** correct formatList and Context type ([#337](https://github.com/scaleway/scaleway-lib/issues/337)) ([2e97239](https://github.com/scaleway/scaleway-lib/commit/2e97239457272012c1f74f77bebbaeb84f0f8bc1))

### [3.1.5](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.4...@scaleway/use-i18n@3.1.5) (2021-08-20)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.1.4](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.3...@scaleway/use-i18n@3.1.4) (2021-08-16)

**Note:** Version bump only for package @scaleway/use-i18n

### 3.1.3 (2021-08-13)

### Bug Fixes

- **usei18n:** correct useTranslation type ([#328](https://github.com/scaleway/scaleway-lib/issues/328)) ([55f183d](https://github.com/scaleway/scaleway-lib/commit/55f183dd35cb51a19a4a7e3bbb00dc83c037955e))

### [3.1.2](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.1...@scaleway/use-i18n@3.1.2) (2021-08-09)

**Note:** Version bump only for package @scaleway/use-i18n

### [3.1.1](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@3.1.0...@scaleway/use-i18n@3.1.1) (2021-07-21)

### Bug Fixes

- **use-i18n:** correct Provider export default ([#287](https://github.com/scaleway/scaleway-lib/issues/287)) ([83d2364](https://github.com/scaleway/scaleway-lib/commit/83d2364413268f807add3b87f3d3876eb187055b))

## 3.1.0 (2021-07-21)

### Features

- **use-i18n:** add formatDate ([#280](https://github.com/scaleway/scaleway-lib/issues/280)) ([0a080ba](https://github.com/scaleway/scaleway-lib/commit/0a080ba31f4a7a855a026323b9d4465708d36623))

## [3.0.0](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@2.2.1...@scaleway/use-i18n@3.0.0) (2021-07-20)

### ⚠ BREAKING CHANGES

- migrate the codebase to typescript

### Code Refactoring

- migrate to typescript ([#272](https://github.com/scaleway/scaleway-lib/issues/272)) ([3923c68](https://github.com/scaleway/scaleway-lib/commit/3923c68d6f7feadee7e2e30e32c9ef5d1f3003b9))

### [2.2.1](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@2.2.0...@scaleway/use-i18n@2.2.1) (2021-07-13)

**Note:** Version bump only for package @scaleway/use-i18n

## [2.2.0](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@2.1.4...@scaleway/use-i18n@2.2.0) (2021-07-09)

### Features

- **use-i18n:** add unit (byte/bit) formatter ([#265](https://github.com/scaleway/scaleway-lib/issues/265)) ([65121fd](https://github.com/scaleway/scaleway-lib/commit/65121fd9f74dbddc5c5b1f4b486c1bf2e3717ebd))

### 2.1.4 (2021-07-05)

**Note:** Version bump only for package @scaleway/use-i18n

### [2.1.3](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@2.1.2...@scaleway/use-i18n@2.1.3) (2021-05-25)

**Note:** Version bump only for package @scaleway/use-i18n

### [2.1.2](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@2.1.1...@scaleway/use-i18n@2.1.2) (2021-05-19)

### Bug Fixes

- **i18n:** add loaded namespace ([#183](https://github.com/scaleway/scaleway-lib/issues/183)) ([13e2ded](https://github.com/scaleway/scaleway-lib/commit/13e2ded931e5d5e78422fa4dcf4e6e2597c1cc32))

### [2.1.1](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@2.1.0...@scaleway/use-i18n@2.1.1) (2021-05-19)

**Note:** Version bump only for package @scaleway/use-i18n

## [2.1.0](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@2.0.2...@scaleway/use-i18n@2.1.0) (2021-05-11)

### Features

- **eslint:** add sort-key, sort prop-types, no bind jsx ([#167](https://github.com/scaleway/scaleway-lib/issues/167)) ([41086e8](https://github.com/scaleway/scaleway-lib/commit/41086e88ee4fc040c1277e99cd65ead8f9d294e8))

### 2.0.2 (2021-05-11)

**Note:** Version bump only for package @scaleway/use-i18n

### 2.0.1 (2021-05-10)

**Note:** Version bump only for package @scaleway/use-i18n

## [2.0.0](https://github.com/scaleway/scaleway-lib/compare/@scaleway/use-i18n@1.1.1...@scaleway/use-i18n@2.0.0) (2021-04-30)

### ⚠ BREAKING CHANGES

- **use-i18n:** We now expose loadDateLocale props in the Provider instead of bundling it

### Bug Fixes

- **use-i18n:** move date-fns dynamic import outside of library scope ([#145](https://github.com/scaleway/scaleway-lib/issues/145)) ([3bdd2b4](https://github.com/scaleway/scaleway-lib/commit/3bdd2b470c6cc5ee263e948b15b1c891783211fd))

### 1.1.1 (2021-04-21)

### Bug Fixes

- **use-i18n:** change props dateFnsLocal to dateFnsLocale ([#137](https://github.com/scaleway/scaleway-lib/issues/137)) ([e3f2ecf](https://github.com/scaleway/scaleway-lib/commit/e3f2ecf0d3864d93fb4859e3b0ab0a372f2b138a))

## 1.1.0 (2021-04-14)

### Features

- **use-i18n:** add i18n hook ([#110](https://github.com/scaleway/scaleway-lib/issues/110)) ([27b3e5f](https://github.com/scaleway/scaleway-lib/commit/27b3e5f4f8cbbc83eebe6d5ff64a6be2fd6bb87a)), closes [#99](https://github.com/scaleway/scaleway-lib/issues/99) [#108](https://github.com/scaleway/scaleway-lib/issues/108)
