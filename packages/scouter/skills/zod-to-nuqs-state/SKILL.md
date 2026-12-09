---
name: zod-to-nuqs-state
description: Second pass of the scouter zod-to-nuqs migration — consolidate local state seeded from query params into URL state with .withDefault, per-site user choice.
disable-model-invocation: true
---

# Consolidate URL-seeded local state into the parser

A `useState` seeded from a query param — `const [searchWords, setSearchWords] = useState(q ?? '')` —
freezes the URL at mount: edits never reach the URL, and back/forward leaves the input behind. Moving
the state into the parser with `.withDefault` makes the URL the single source of truth and deletes the
`??` guard. That is a behaviour change, so the user chooses per site.

## Step 1 — Inventory the seeded sites

Search for `useState` initializers reading a `useQueryStates` or `useQueryState` value — the
`q ?? ''`, `page ?? 1` shapes.

Done when: every seeded site is listed with its key and its default, and a second search finds
nothing new.

## Step 2 — Read the guide

Read `../migrations/zod-to-nuqs-state.md`, relative to this skill's directory.

Done when: for each inventoried site you can state what consolidation changes — live binding, URL
writes, `clearOnDefault` — and which sites must stay local (drafts applied on submit).

## Step 3 — Let the user choose per site

Present each site: the key, its default, what changes if consolidated, what stays if kept local.
The user picks, site by site.

Done when: every site is either chosen or kept local, with the user's reason recorded.

## Step 4 — Apply the chosen sites

Consolidate each chosen site with the guide's two forms, delete the `??` guard, and rate-limit
keystroke writes per the guide's throttling section.

Done when: every chosen site compiles, its `useState` is gone, and all its readers use the hook's
value and setter.

## Step 5 — Verify with this repo's own gates

Run the repo's real typecheck, lint and test scripts — read them from its package.json — then search
again for seeded sites.

Done when: all gates pass and only the kept-local sites remain.

## Step 6 — Report

Report every consolidated site and every kept-local site with the user's reason, plus each URL-write
path added (throttle value, history mode).
