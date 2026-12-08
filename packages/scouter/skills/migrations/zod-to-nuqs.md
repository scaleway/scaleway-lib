# Migrating query params from zod to nuqs

Scouter's zod-backed query params API — `useSafeQueryParams`, `getSafeQueryParams`,
`treatKeysAsArray` — is deprecated. The replacement, `useQueryState` / `useQueryStates` with
`parsersAs` parsers (built on [nuqs](https://nuqs.47ng.com)), brings typed values, defaults, and
throttled batched URL updates. The URL format is preserved (arrays stay repeated keys
`?tag=a&tag=b`), so migration is safe to do gradually, one call site at a time.

## Before / after

Deprecated zod API:

```tsx
import { useSafeQueryParams } from '@scaleway/scouter'
import { z } from 'zod'

const ProjectsSchema = z.object({
  q: z.string(),
  page: z.coerce.number().int(),
  status: z.enum(['active', 'archived']),
  tag: z.array(z.string()),
})

export type ProjectsParams = z.infer<typeof ProjectsSchema>

const Projects = () => {
  const { queryParams, errors, setQueryParams } = useSafeQueryParams({
    schema: ProjectsSchema,
    treatKeysAsArray: ['tag'],
  })

  return (
    <div>
      <h2>
        {queryParams.q ?? 'All projects'} — {queryParams.status ?? 'any'} ({queryParams.tag?.length ?? 0} tags)
      </h2>
      {errors && <p>Some filters are invalid and were ignored.</p>}
      <button onClick={() => setQueryParams({ page: (queryParams.page ?? 0) + 1 })}>Next</button>
      <button onClick={() => setQueryParams({ tag: ['production'] }, { push: true })}>Production only</button>
    </div>
  )
}
```

New nuqs API:

```tsx
import { parsersAs, useQueryStates } from '@scaleway/scouter'
import type { inferParserType } from '@scaleway/scouter'

const listParams = {
  q: parsersAs.string,
  page: parsersAs.integer.withDefault(0),
  status: parsersAs.stringEnum(['active', 'archived']),
  tag: parsersAs.nativeArrayOf(parsersAs.string),
}

export type ProjectsParams = inferParserType<typeof listParams>

const Projects = () => {
  const [{ q, page, status, tag }, setValues] = useQueryStates(listParams)

  return (
    <div>
      {/* invalid URL values fall back on the default (or null) — no errors to handle */}
      <h2>
        {q ?? 'All projects'} — {status ?? 'any'} ({tag.length} tags)
      </h2>
      <button onClick={() => setValues({ page: page + 1 })}>Next</button>
      <button onClick={() => setValues({ tag: ['production'] }, { history: 'push' })}>Production only</button>
    </div>
  )
}
```

## Mapping zod to parsersAs

| Legacy (zod)                               | New (`parsersAs`)                                          |
| ------------------------------------------ | ---------------------------------------------------------- |
| `z.string()`                               | `parseAs.string`                                           |
| `z.coerce.number()`                        | `parseAs.float`                                            |
| `z.coerce.number().int()`                  | `parseAs.integer`                                          |
| `z.boolean()` / `z.coerce.boolean()`       | `parseAs.boolean`                                          |
| `z.enum(['active', 'archived'])`           | `parseAs.stringEnum(['active', 'archived'])`               |
| `z.literal('a')`                           | `parseAs.stringLiteral(['a'])`                             |
| `z.literal(42)`                            | `parseAs.numberLiteral([42])`                              |
| ISO date string (`YYYY-MM-DD`)             | `parseAs.isoDate` (yields `Date`)                          |
| ISO datetime string                        | `parseAs.isoDateTime` (yields `Date`)                      |
| epoch-milliseconds date                    | `parseAs.timestamp` (yields `Date`)                        |
| `z.array(z.string())` + `treatKeysAsArray` | `parseAs.nativeArrayOf(parseAsString)`                     |
| `.default(x)` on the schema                | `.withDefault(x)` on the parser                            |
| nested object (last resort)                | `parseAs.json(zodSchema)` (zod implements Standard Schema) |
| `z.infer<typeof Schema>` (exported type)   | `inferParserType<typeof parsers>` (type-only import)       |

## Behaviour changes to apply

- `errors` is gone: an invalid URL value falls back on the parser default (or `null`), where the
  legacy API reported it in `errors` and dropped the key. Delete error-rendering code and the
  guards it forced (`queryParams.page ?? 0`).
- `.withDefault(x)` makes the value non-null: an absent key yields the default. Legacy values were
  always partial (`number | undefined`).
- The exported type stops lying: `z.infer<typeof Schema>` typed every key as always-set, while
  `inferParserType<typeof parsers>` marks keys without `.withDefault` as `T | null` (keys with one
  are `T`) — handle `null` where consumers of the old exported type assumed a value.
- Writing a value equal to its default clears the key from the URL (`clearOnDefault`, on by
  default) — URLs stay canonical.
- `null` clears a key while `undefined` leaves it untouched. The legacy `setQueryParams` treated
  both as a clear: make clears explicit with `null`.
- `keepExisting: false` (replacing the whole search string) has no equivalent — set every key
  explicitly in one `setValues` call.
- `setQueryParams(v, { push: true })` becomes `setValues(v, { history: 'push' })`; the default is
  `replace` in both.
- Several simultaneous updates land as one history entry (throttled, 50ms by default), so
  back/forward behaves like one step.

## Gotchas

- Arrays: `parseAs.nativeArrayOf` serializes as repeated keys (`?tag=a&tag=b`), preserving the
  legacy URL format, and already ships with a `[]` default — never chain `.withDefault` on it and
  expect `null` for a missing key; you get `[]`. `parseAs.arrayOf` instead joins items with commas
  and URI-encodes them — a different URL format, so reach for it only when changing format
  deliberately.
- Range separators: `parseAs.dateRange` / `parseAs.numberRange` pack both bounds into one key
  (`?price=10~50`). The default `~` is safe; a custom separator must never occur inside the
  values — `-` breaks ISO date ranges, which parse as `null` (silently), not garbage.
- Encapsulation: import from `@scaleway/scouter` only. Scouter is the boundary between the app
  and nuqs, and it owns the nuqs version (pinned in its catalog).
- Setup: every scouter router mounts the nuqs adapter for you. Nest a `NuqsAdapter` provider only
  to override default options (e.g. `history: 'push'` globally) — the nearest provider wins.
- Query updates go through the router's history instance: `useLocation`, `Prompt` and
  `useBlockNavigation` see them like any navigation.

## New capabilities worth adopting while migrating

- `parseAs.index` maps a 1-based URL value to a 0-based state (`?page=3` → `2`) — fits pagination
  without offset arithmetic.
- `parseAs.hex` carries numbers as compact hex strings (`?size=ff` → `255`).
- `parseAs.dateRange` / `parseAs.numberRange` pack min/max bounds into a single key.

## Done when

- a fresh search finds no `useSafeQueryParams`, `getSafeQueryParams` or `treatKeysAsArray`;
- every key of every migrated schema is either mapped or explicitly dropped, with the reason
  recorded;
- the repo's own typecheck, lint and tests pass.
