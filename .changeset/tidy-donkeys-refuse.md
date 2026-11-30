---
'@scaleway/scouter': minor
---

Add `withSafeQueryParams(schema)` to `createRoute` routes: the only route method that attaches a zod schema, exposed as `route.schema`. Schemas are enforced at the type level to take `string`/`string[]` values as input — transforms (e.g. `z.string().transform(v => v === 'true')`) are allowed and only change the read side. `useSafeQueryParams` applies the same enforcement in both its forms — route or `{ schema }` — and the `StringValuesSchema` type is exported for wrappers. The type-only `withQueryParams<Type>()` is unchanged.
