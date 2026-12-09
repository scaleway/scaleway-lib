import { act, renderHook } from '@testing-library/react'
import { createMemoryHistory } from 'history'
import { describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import { createRoute, MemoryRouter, Route, useSafeQueryParams } from '../index'
import { Router } from '../Router'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MemoryRouter>
    <Route>{children}</Route>
  </MemoryRouter>
)

describe(useSafeQueryParams, () => {
  const schema = z.object({
    name: z.string().optional(),
    age: z.string().optional(),
    tags: z.array(z.string()).optional(),
  })

  it('returns queryParams and setQueryParams', () => {
    const { result } = renderHook(() => useSafeQueryParams({ schema }), { wrapper })

    expect(result.current).toHaveProperty('queryParams')
    expect(result.current).toHaveProperty('setQueryParams')
    expect(result.current.setQueryParams).toBeTypeOf('function')
  })

  it('parses valid query params', () => {
    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test?name=john&age=30']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.queryParams).toStrictEqual({
      name: 'john',
      age: '30',
    })
  })

  it('accepts a route with attached schema', () => {
    const route = createRoute('/test').withSafeQueryParams(schema)

    const { result } = renderHook(() => useSafeQueryParams(route), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test?name=john&age=30']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.queryParams).toStrictEqual({
      name: 'john',
      age: '30',
    })
    expect(result.current.setQueryParams).toBeTypeOf('function')
  })

  it('parses enum and array query params from a route', () => {
    const route = createRoute('/test').withSafeQueryParams(
      z.object({
        region: z.enum(['fr-par', 'nl-ams']),
        tags: z.array(z.string()).optional(),
      }),
    )

    const { result } = renderHook(() => useSafeQueryParams(route), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test?region=fr-par&tags=admin&tags=user']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.queryParams).toStrictEqual({
      region: 'fr-par',
      tags: ['admin', 'user'],
    })
  })

  it('handles booleans as string enums from a route', () => {
    const history = createMemoryHistory({ initialEntries: ['/test?active=true'] })
    const route = createRoute('/test').withSafeQueryParams(z.object({ active: z.enum(['true', 'false']).optional() }))

    const { result } = renderHook(() => useSafeQueryParams(route), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    // the URL stays strings: coerce on the consumer side
    const isActive = result.current.queryParams.active === 'true'
    expect(isActive).toBe(true)

    act(() => {
      result.current.setQueryParams({ active: 'false' })
    })

    expect(history.location.search).toBe('active=false')
  })

  it('parses string transforms as booleans from a route', () => {
    const history = createMemoryHistory({ initialEntries: ['/test?active=true'] })
    const route = createRoute('/test').withSafeQueryParams(
      z.object({
        active: z
          .string()
          .transform(value => value === 'true')
          .optional(),
      }),
    )

    const { result } = renderHook(() => useSafeQueryParams(route), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    // the URL stays strings, the transform coerces them on read
    expect(result.current.queryParams).toStrictEqual({ active: true })

    act(() => {
      result.current.setQueryParams({ active: false })
    })

    expect(history.location.search).toBe('active=false')
  })

  it('parses arrays of enum values from a route', () => {
    const route = createRoute('/test').withSafeQueryParams(
      z.object({ status: z.array(z.enum(['created', 'running'])).optional() }),
    )

    const { result } = renderHook(() => useSafeQueryParams(route), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test?status=created&status=running']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.queryParams).toStrictEqual({ status: ['created', 'running'] })
  })

  it('setQueryParams works with a route with attached schema', () => {
    const history = createMemoryHistory({
      initialEntries: [
        {
          pathname: '/test',
          search: 'existing=value',
        },
      ],
    })

    const route = createRoute('/test').withSafeQueryParams(schema)

    const { result } = renderHook(() => useSafeQueryParams(route), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      result.current.setQueryParams({ name: 'john' })
    })

    expect(history.location.search).toContain('existing=value')
    expect(history.location.search).toContain('name=john')
  })

  it('setQueryParams with keepExisting=true (default)', () => {
    const history = createMemoryHistory({
      initialEntries: [
        {
          pathname: '/test',
          search: 'existing=value',
        },
      ],
    })

    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      result.current.setQueryParams({ name: 'john' }, { keepExisting: true })
    })

    expect(history.location.search).toContain('existing=value')
    expect(history.location.search).toContain('name=john')
  })

  it('setQueryParams with keepExisting=false', () => {
    const history = createMemoryHistory({ initialEntries: ['/test?existing=value'] })

    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      result.current.setQueryParams({ name: 'john' }, { keepExisting: false })
    })

    expect(history.location.search).not.toContain('existing=value')
    expect(history.location.search).toContain('name=john')
  })

  it('setQueryParams with push=true', () => {
    const history = createMemoryHistory({ initialEntries: ['/test'] })
    const pushSpy = vi.spyOn(history, 'push')
    const replaceSpy = vi.spyOn(history, 'replace')

    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      result.current.setQueryParams({ name: 'john' }, { push: true })
    })

    expect(pushSpy).toHaveBeenCalledTimes(1)
    expect(replaceSpy).not.toHaveBeenCalledTimes(1)
  })

  it('setQueryParams with push=false (default)', () => {
    const history = createMemoryHistory({ initialEntries: ['/test'] })
    const pushSpy = vi.spyOn(history, 'push')
    const replaceSpy = vi.spyOn(history, 'replace')

    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      result.current.setQueryParams({ name: 'john' })
    })

    expect(replaceSpy).toHaveBeenCalledTimes(1)
    expect(pushSpy).not.toHaveBeenCalledTimes(1)
  })

  it('handles array values in setQueryParams', () => {
    const history = createMemoryHistory({ initialEntries: ['/test'] })

    const arraySchema = z.object({
      tags: z.array(z.string()).optional(),
    })

    const { result } = renderHook(() => useSafeQueryParams({ schema: arraySchema }), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      result.current.setQueryParams({ tags: ['admin', 'user'] })
    })

    expect(history.location.search).toContain('tags=admin')
    expect(history.location.search).toContain('tags=user')
  })

  it('wraps a single value in an array for keys listed in treatKeysAsArray', () => {
    const arraySchema = z.object({
      tags: z.array(z.string()).optional(),
    })

    const { result } = renderHook(() => useSafeQueryParams({ schema: arraySchema, treatKeysAsArray: ['tags'] }), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test?tags=admin']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.queryParams).toStrictEqual({
      tags: ['admin'],
    })
  })

  it('handles null values by omitting them', () => {
    const history = createMemoryHistory({ initialEntries: ['/test?name=john'] })

    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      // @ts-expect-error we try with null
      result.current.setQueryParams({ name: null })
    })

    expect(history.location.search).not.toContain('name=')
  })

  it('handles undefined values by omitting them', () => {
    const history = createMemoryHistory({ initialEntries: ['/test?name=john'] })

    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      result.current.setQueryParams({ name: undefined })
    })

    expect(history.location.search).not.toContain('name=')
  })

  it('deletes existing key before setting new value', () => {
    const history = createMemoryHistory({ initialEntries: ['/test?name=john'] })

    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      result.current.setQueryParams({ name: 'jane' })
    })

    const searchParams = new URLSearchParams(history.location.search)
    const nameValues = searchParams.getAll('name')

    expect(nameValues).toStrictEqual(['jane'])
  })

  it('updates when location changes', () => {
    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test?name=john']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.queryParams.name).toBe('john')

    act(() => {
      result.current.setQueryParams({ name: 'jane' })
    })

    expect(result.current.queryParams.name).toBe('jane')
  })

  it('handles empty schema', () => {
    const emptySchema = z.object({})

    const { result } = renderHook(() => useSafeQueryParams({ schema: emptySchema }), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test?name=john']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.queryParams).toStrictEqual({})
  })

  it('handles complex nested schema validation', () => {
    const complexSchema = z.object({
      search: z.string().optional(),
      page: z.string().optional(),
      limit: z.string().optional(),
      filters: z.array(z.string()).optional(),
    })

    const { result } = renderHook(() => useSafeQueryParams({ schema: complexSchema }), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test?search=test&page=1&limit=10&filters=a&filters=b']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.queryParams).toStrictEqual({
      search: 'test',
      page: '1',
      limit: '10',
      filters: ['a', 'b'],
    })
  })

  it('setQueryParams with all options combined', () => {
    const history = createMemoryHistory({ initialEntries: ['/test?existing=value'] })
    const pushSpy = vi.spyOn(history, 'push')

    const { result } = renderHook(() => useSafeQueryParams({ schema }), {
      wrapper: ({ children }) => (
        <Router history={history}>
          <Route>{children}</Route>
        </Router>
      ),
    })

    act(() => {
      result.current.setQueryParams({ name: 'john' }, { keepExisting: false, push: true })
    })

    expect(pushSpy).toHaveBeenCalledTimes(1)
    expect(history.location.search).not.toContain('existing=value')
    expect(history.location.search).toContain('name=john')
  })
})
