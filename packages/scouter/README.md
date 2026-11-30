# @scaleway/scouter

A router for React apps, forked from [react-router](https://github.com/remix-run/react-router) v5 with extra helpers and hooks.
The name comes from **sc**aleway + r**outer**.

It keeps the familiar v5 API (`BrowserRouter`, `Route`, `Switch`, `Link`, `useParams`, ...) and adds type-safe routing
helpers (`createRoute`) and query params validation backed by [zod](https://zod.dev).

## Install

```bash
pnpm add @scaleway/scouter
```

## Usage

### Routing

Wrap your app in a `BrowserRouter` and declare your routes with `Switch` and `Route`.

```tsx
import { BrowserRouter, Switch, Route, Link } from '@scaleway/scouter'

const App = () => (
  <BrowserRouter>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/users/42">User</Link>
    </nav>

    <Switch>
      <Route exact path="/">
        <Home />
      </Route>
      <Route path="/users/:id">
        <User />
      </Route>
    </Switch>
  </BrowserRouter>
)
```

### createRoute

`createRoute` returns a typed route object whose `link` method builds URLs from typed params,
so you can't misuse a route path or its parameters.

```tsx
import { createRoute } from '@scaleway/scouter'

const userRoute = createRoute('/users/:id')

userRoute.link({ id: '42' }) // -> '/users/42'
userRoute.link({ id: '42' }, { tab: 'settings' }) // -> '/users/42?tab=settings'
userRoute.link({ id: '42' }, null, 'profile') // -> '/users/42#profile'
```

`withQueryParams<Type>()` types the query params of `link` without any runtime value, while
`withSafeQueryParams(schema)` is the only one that attaches a zod schema to the route, so
`useSafeQueryParams` can read and validate the params straight from it. The schema must take
`string` or `string[]` values as input (string literals, enums, string arrays) — the URL stays
strings everywhere, so e.g. `z.coerce.number()` is rejected at compile time. Transforms are
allowed and only change the parsed values on the read side:

```ts
import { createRoute } from '@scaleway/scouter'
import { z } from 'zod'

// 'true' in the URL, `true` from useSafeQueryParams
const stringToBoolean = z.string().transform(value => value === 'true')

const active = createRoute('/users').withSafeQueryParams(z.object({ active: stringToBoolean.optional() }))
```

Why strings only? Some routers (e.g. TanStack) parse search values into JSON primitives before
validation, so `z.number()` or `z.boolean()` appear to work — at the cost of a hidden parse
layer between the URL and the schema. scouter keeps the string form end to end: coercion belongs
to the schema, as an explicit transform, so reading and writing stay symmetrical and invalid
values land in the hook's `errors` instead of breaking the page. The compile-time enforcement
makes that contract visible at the schema definition site. The `StringValuesSchema` type is
exported, so wrappers around `withSafeQueryParams` / `useSafeQueryParams` can enforce the same
rule on their own schema parameters.

### useSafeQueryParams

A hook to read and update query params while guaranteeing they match a zod schema.

Pass a route created with `.withSafeQueryParams(schema)` so the page never has to import the
schema separately, or a plain `{ schema }` object. In both forms the schema must take
`string`/`string[]` values as input, exactly like `withSafeQueryParams` — a schema that cannot
validate query strings is rejected at compile time:

```tsx
import { createRoute, useRouteParams, useSafeQueryParams } from '@scaleway/scouter'
import { z } from 'zod'

const ImagesQuerySchema = z.object({
  namespaceId: z.string().optional(),
})

const paths = {
  images: {
    index: createRoute('/registry/:region/images').withSafeQueryParams(ImagesQuerySchema),
  },
}

const Component = () => {
  const { region } = useRouteParams(paths.images.index)
  const { queryParams, setQueryParams } = useSafeQueryParams(paths.images.index)

  // { namespaceId?: string }, typed and validated
  const { namespaceId } = queryParams

  return (
    <button
      onClick={() => setQueryParams({ namespaceId: 'x' })} // typed: passing `123` is a TS error
    >
      {JSON.stringify(queryParams)}
    </button>
  )
}
```

`treatKeysAsArray` lists query params that must always be arrays, so a single value is parsed as `[value]` for array schemas:

```tsx
const Schema = z.object({
  tag: z.array(z.string()),
})

const { queryParams } = useSafeQueryParams({ schema: Schema, treatKeysAsArray: ['tag'] })
// /?tag=admin -> { tag: ['admin'] }
```

The schema stays reachable on the route itself via `paths.images.index.schema`, reusable
anywhere else (forms, tests, ...).

When the route has no schema, pass one inline:

```tsx
const { queryParams, setQueryParams } = useSafeQueryParams({ schema: Schema })
```

### useSyncQueryParamsFilter

Synchronizes filter values with the URL query params, making filters shareable and persistent.
The URL is the source of truth: `filterValues` derives from the query params (parsed by the
schema) over `defaultValues`, and `setFilterValues` writes the new filters back to the URL,
replacing the current history entry.

```tsx
const filterSchema = z.object({
  organizationId: z.string().optional(),
  volumeTypes: z.array(z.string()).optional(),
})

const { filterValues, setFilterValues } = useSyncQueryParamsFilter({
  schema: filterSchema,
  defaultValues,
})
```

Only the schema keys are synchronized: keys outside the schema stay at their default and never
touch the URL, and setting a key to `undefined` clears its param.

### useNavigate

A polyfill of [useNavigate](https://reactrouter.com/6.30.3/hooks/use-navigate) with the same interface.

```tsx
import { useNavigate } from '@scaleway/scouter'

const Component = () => {
  const navigate = useNavigate()

  navigate('/root')
  navigate('/root', { replace: true })
  navigate({ pathname: '/root', search: 'hello=world' })
}
```
