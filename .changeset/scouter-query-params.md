---
'@scaleway/scouter': minor
---

Add a nuqs-based query params system to the main entry: `useQueryState`/`useQueryStates` with typed values (numbers, enums, dates, arrays as repeated keys `?tag=a&tag=b`), defaults (`.withDefault(x)`), throttled batched URL updates, and a shared route/pages contract.
