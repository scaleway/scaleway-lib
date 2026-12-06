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

const userRoute = createRoute('/users/:id').withQueryParams<{ tab?: string }>()

userRoute.link({ id: '42' }) // -> '/users/42'
userRoute.link({ id: '42' }, { tab: 'settings' }) // -> '/users/42?tab=settings'
userRoute.link({ id: '42' }, null, 'profile') // -> '/users/42#profile'
```

### useSafeQueryParams

A hook to read and update query params while guaranteeing they match a zod schema.

```tsx
import { useSafeQueryParams } from '@scaleway/scouter'
import { z } from 'zod'

const Schema = z.object({
  model: z.string(),
})

const Component = () => {
  const { queryParams, setQueryParams } = useSafeQueryParams({ schema: Schema })

  return (
    <button
      onClick={() => setQueryParams({ model: 'test' })} // typed: passing `123` is a TS error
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

The `useSafeQueryParams` sections above document the legacy API. For new code, prefer the
query params system below.

### Query params (`useQueryStates`, based on nuqs)

A query params system based on [nuqs](https://nuqs.47ng.com): typed values (numbers, enums,
dates, arrays), defaults, throttled batched URL updates, and a shared route/pages contract — with
the same URL format as the legacy API (arrays stay repeated keys: `?tag=a&tag=b`).

Import from `@scaleway/scouter` — or the grouped `@scaleway/scouter/nuqs` subpath for the whole
query params surface — never from `nuqs` directly (scouter is the encapsulation boundary): every
parser, nuqs's and scouter's custom ones, lives behind the single `parserSchema` object. Every
scouter router mounts the adapter for you, so the hooks work out of the box:

```tsx
import { BrowserRouter, parserSchema, useQueryStates } from '@scaleway/scouter'

const listParams = {
  page: parserSchema.integer.withDefault(1),
  q: parserSchema.string,
}

const Projects = () => {
  const [{ page, q }, setValues] = useQueryStates(listParams)
  // ...
}

const App = () => (
  <BrowserRouter>
    <Projects />
  </BrowserRouter>
)
```

Nothing to mount or wrap. For custom defaults (e.g. push instead of replace), nest a
`NuqsAdapter` provider inside the router — the nearest provider wins:

```tsx
<BrowserRouter>
  <NuqsAdapter defaultOptions={{ history: 'push' }}>
    <Projects />
  </NuqsAdapter>
</BrowserRouter>
```

Updates go through the router's history instance — `useLocation`, `Prompt` and `useBlockNavigation`
see them like any navigation.

**Unstable foundation:** the adapter builds on nuqs's `unstable_createAdapterProvider` /
`unstable_AdapterInterface`, which nuqs's own docs call not yet stable and subject to change in a
minor or patch release (outside SemVer) — and nuqs plans to drop react-router v5-style support in
3.0. nuqs is pinned to `2.10.3` in the pnpm catalog (`catalogMode: strict`): treat any nuqs bump
as a potentially breaking change and re-check the adapter against upstream.

**Non-flat state** — two patterns, plus an escape hatch:

- separate flat keys when bounds are independent: `{ min: parserSchema.isoDate, max: parserSchema.isoDate }`
- single-key ranges when bounds change together: `parserSchema.dateRange('~')` / `parserSchema.numberRange('~')`
  (`?price=10~50`) — the custom separator must not occur inside the values: the default `~` is
  safe, `-` breaks ISO date ranges (they parse as `null`, not garbage)
- `parserSchema.json(schema)` as a last resort for genuinely nested state

**Differences with `useSafeQueryParams`**:

- an invalid URL value falls back on the parser default (or `null`) instead of being reported in
  `errors` and dropped from the values
- state is always fully typed: `.withDefault(x)` makes it non-null (no more `Partial` — an absent
  key yields the default instead of `undefined`)
- defaults are omitted from the URL: writing a value equal to its default clears the key
  (`clearOnDefault`)
- passing `null` clears a key while `undefined` leaves it untouched (the legacy
  `setQueryParams` treats both as a clear)
- `keepExisting: false` (replacing the whole search) has no equivalent — set every key explicitly
- N simultaneous updates land as one history entry (throttled), so back/forward behaves like one
  step

Translation table for a gradual migration:

| Legacy                                 | New                                                       |
| -------------------------------------- | --------------------------------------------------------- |
| `useSafeQueryParams({ schema })`       | `useRouteQueryParams(route)` or `useQueryStates(parsers)` |
| `z.coerce.number()` / `.int()`         | `parserSchema.float` / `parserSchema.integer`             |
| `treatKeysAsArray: ['tag']`            | `tag: parserSchema.nativeArrayOf(parserSchema.string)`    |
| `.default(x)` on the schema            | `parserSchema.x.withDefault(x)`                           |
| `errors`                               | gone — invalid values fall back on the default            |
| `setQueryParams(v, { push: true })`    | `setValues(v, { history: 'push' })`                       |
| `route.withQueryParams<T>()` (phantom) | `route.withQueryParams(parsers)` (runtime-typed)          |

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
