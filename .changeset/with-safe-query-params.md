---
'@scaleway/scouter': minor
---

Add `withSafeQueryParams(schema)` to `createRoute` routes: the only route method that attaches a zod schema, exposed as `route.schema` and readable straight from `useSafeQueryParams(route)`. `link()` is typed from the schema input and only accepts the schema's keys — unknown query param keys are compile errors. Schemas are enforced at the type level to take `string`/`string[]` values as input — the URL stays strings everywhere, and transforms are allowed, changing only the read side. The type-only `withQueryParams<Type>()` is unchanged.
