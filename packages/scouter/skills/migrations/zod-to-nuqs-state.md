# Consolidating URL-seeded local state

After the zod-to-nuqs migration, some call sites still copy a query param into local state:

```tsx
const [{ q }] = useQueryStates({ q: parsersAs.string })
const [searchWords, setSearchWords] = useState(q ?? '')
```

The `useState` initializer runs once: `searchWords` is frozen at mount, edits never reach the URL, and
back/forward (or another writer of `q`) leaves the input behind. Consolidating the state into the
parser makes the URL the single source of truth and deletes the `??` guard — a behaviour change the
user picks per site.

## The two consolidated forms

Key used once in the component — `useQueryState` (singular) keeps the value/setter shape:

```tsx
const [searchWords, setSearchWords] = useQueryState('q', parsersAs.string.withDefault(''))
```

Key shared with other params — `useQueryStates` with a renamed destructure:

```tsx
const [{ q: searchWords }, setQ] = useQueryStates({
  q: parsersAs.string.withDefault(''),
})
// setQ({ q: 'text' })
```

Pitfall: `useQueryStates` returns `[{ q }, setValues]` — destructuring the array position without the
rename binds the whole values object to your state, not the string.

## What changes

| Seeded `useState`                           | URL state with `.withDefault`                                                                                                                            |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Value frozen at mount — URL changes ignored | Live binding — back/forward and other writers update it                                                                                                  |
| Edits stay local — the URL never learns     | Every set rewrites the URL (throttled 50ms, `replace` by default) and flows through the router — `Prompt`, `useBlockNavigation` and `useLocation` see it |
| Absent key falls back via `q ?? ''`         | Absent key yields the default; setting the default clears the key (`clearOnDefault`) — canonical URLs                                                    |

## When to keep local state

Draft values applied on submit — a search box writing the URL only when the user presses Search —
keep the seeded `useState`: the URL should not track every keystroke. Consolidate only sites where
the URL is meant to be the live state.

## Rate-limiting keystroke writes

An input bound to URL state rewrites the URL per keystroke. Cap the frequency:

```tsx
setSearchWords(value, { limitUrlUpdates: throttle(100) })
```

`throttle` and `debounce` are re-exported by `@scaleway/scouter`. The zod-to-parsersAs mapping lives
in `zod-to-nuqs.md`, next to this guide.
