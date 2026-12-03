---
'@scaleway/scouter': minor
---

Add `withSafeQueryParams(schema)` to `createRoute` routes: the only route method that attaches a zod schema, exposed as `route.schema`. Schemas are enforced at the type level to take `string`/`string[]` values as input — transforms (e.g. the exported `stringToBoolean`) are allowed and only change the read side. `useSafeQueryParams` and `getSafeQueryParams` apply the same enforcement, and the `StringValuesSchema` type is exported for wrappers. Also add `useSyncQueryParamsFilter({ schema, defaultValues })`: filter values synced with the URL — schema keys only, defaults for the rest. The type-only `withQueryParams<Type>()` is unchanged.
