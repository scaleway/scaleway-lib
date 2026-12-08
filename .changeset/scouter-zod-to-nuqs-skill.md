---
'@scaleway/scouter': minor
---

Add an agent skill shipped in the package (`skills/`) to migrate query params from the deprecated zod API (`useSafeQueryParams`) to the nuqs API (`useQueryStates`, `parsersAs`): opt in with the `skills` entry of your `opencode.json` — `{"skills": ["./node_modules/@scaleway/scouter/skills"]}`.
