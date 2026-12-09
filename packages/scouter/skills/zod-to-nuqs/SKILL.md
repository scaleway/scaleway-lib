---
name: zod-to-nuqs
description: Migrate @scaleway/scouter query params from the deprecated zod API to the nuqs API. Use when a codebase uses useSafeQueryParams, getSafeQueryParams or treatKeysAsArray, or when asked to move scouter query params to useQueryStates and parsersAs.
---

# Migrate scouter query params from zod to nuqs

## Step 1 — Inventory the legacy call sites

Search the codebase for `useSafeQueryParams`, `getSafeQueryParams` and `treatKeysAsArray`, and for
the zod schemas feeding them. Record every call site with every key of its schema.

Done when: every call site is listed with its keys, and a second search finds nothing new.

## Step 2 — Read the migration guide

Read `../migrations/zod-to-nuqs.md`, relative to this skill's directory.

Done when: you can state the zod→parsersAs mapping for each inventoried key, and how defaults,
invalid values, `null` vs `undefined`, and arrays behave in the new API.

## Step 3 — Migrate one call site at a time

For each call site: import `useQueryStates` and `parsersAs` from `@scaleway/scouter` — scouter is
the boundary between the app and nuqs — build the parsers object with the guide's mapping table,
swap the hook, and update every reader of `queryParams`, `errors` and `setQueryParams` to the new
return values.

Done when: every call site compiles, and every inventoried key is either mapped or recorded as
dropped with its reason.

## Step 4 — Re-expose exported schema types

For each inventoried schema whose type was exported — `export type ProjectsParams = z.infer<typeof
ProjectsSchema>` — re-expose it from the parsers object with `inferParserType` imported from
`@scaleway/scouter`: `export type ProjectsParams = inferParserType<typeof listParams>`.

Done when: every `z.infer` on a migrated schema is replaced, and its consumers handle the new
`null` per key — a key without `.withDefault` is `T | null`, a key with one is `T` — without casts.

## Step 5 — Verify with this repo's own gates

Run the repo's real typecheck, lint and test scripts — read them from its package.json — then
search again for the three legacy names.

Done when: all gates pass and the search comes back empty.

## Step 6 — Report

Report the migrated call sites, every dropped key and why, and each behaviour change that needed
a judgement call: removed `errors` handling, `keepExisting: false` rewrites, `null` vs `undefined`
on clears, and `push: true` calls. Also report the call sites seeding local state from a
query-param value (`useState(q ?? '')`), and offer the `zod-to-nuqs-state` skill — consolidating
that state into the URL is a per-site user choice, the follow-up to this migration.
