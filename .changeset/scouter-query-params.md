---
'@scaleway/scouter': minor
---

Add a nuqs-based query params system to the main entry: `useQueryState`/`useQueryStates` with typed values (numbers, enums, dates, arrays as repeated keys `?tag=a&tag=b`), defaults (`.withDefault(x)`), throttled batched URL updates, and a shared route/pages contract. Exports the `inferParserType` type helper to re-expose a parsers record as a type — the `z.infer` replacement for migrated call sites.

Add 2 skills:
- zod-to-nuqs: Migrate @scaleway/scouter query params from the deprecated zod API to the nuqs API
- nuqs-url-state Consolidate local state seeded from query params into URL state with .withDefault, per-site user choice.
