// oxlint-disable typescript/no-unsafe-type-assertion typescript/no-unsafe-argument
import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { buildQueryString, createRoute, isRoute } from '../helpers/route'

describe('route helpers', () => {
  describe(createRoute, () => {
    it('creates route object', () => {
      const route = createRoute('/users')

      expect(route).toBeDefined()
      expect(route.path).toBeTypeOf('string')
      expect(route.link).toBeTypeOf('function')
      expect(route.withQueryParams).toBeTypeOf('function')
    })

    it('route.path returns path string', () => {
      const route = createRoute('/users/:id')

      expect(route.path).toBe('/users/:id')
    })

    it('route.link generates correct path without params', () => {
      const route = createRoute('/users')

      expect(route.link()).toBe('/users')
    })

    it('route.link with params', () => {
      const route = createRoute('/users/:id')

      expect(route.link({ id: '123' })).toBe('/users/123')
    })

    it('route.link with multiple params', () => {
      const route = createRoute('/users/:userId/posts/:postId')

      expect(route.link({ userId: '123', postId: '456' })).toBe('/users/123/posts/456')
    })

    it('route.link with queryParams', () => {
      const route = createRoute('/users').withQueryParams<{ filter?: string }>()

      expect(route.link(undefined, { filter: 'active' })).toBe('/users?filter=active')
    })

    it('route.link with hash', () => {
      const route = createRoute('/users')

      expect(route.link(undefined, undefined, 'section')).toBe('/users#section')
    })

    it('route.link with params and queryParams and hash', () => {
      const route = createRoute('/users/:id').withQueryParams<{ tab?: string }>()

      expect(route.link({ id: '123' }, { tab: 'profile' }, 'bio')).toBe('/users/123?tab=profile#bio')
    })

    it('route.link with array query params', () => {
      const route = createRoute('/users').withQueryParams<{ tags?: string[] }>()
      const result = route.link(undefined, { tags: ['admin', 'active'] })

      expect(result).toContain('tags=admin')
      expect(result).toContain('tags=active')
    })

    it('route.link handles null/undefined query param values', () => {
      const route = createRoute('/users').withQueryParams<{ filter?: string }>()

      expect(route.link(undefined, {})).toBe('/users')
      expect(route.link(undefined, { filter: undefined })).toBe('/users')
    })

    it('route.link with optional params', () => {
      const route = createRoute('/users/:id?')

      expect(route.link()).toBe('/users')
      expect(route.link({ id: '123' })).toBe('/users/123')
    })

    it('route.link return as is for missing params', () => {
      const route = createRoute('/users/:id')

      // oxlint-disable-next-line typescript/no-explicit-any
      expect(route.link(undefined as any)).toBe('/users/:id')
    })

    it('route.withQueryParams returns new route type', () => {
      const route = createRoute('/users')
      const routeWithQueryParams = route.withQueryParams<{ filter?: string }>()

      expect(routeWithQueryParams.path).toBe('/users')
      expect(routeWithQueryParams.link).toBeTypeOf('function')
    })

    it('route.withSafeQueryParams(schema) attaches the zod schema to the route', () => {
      const schema = z.object({ filter: z.string().optional() })
      const route = createRoute('/users').withSafeQueryParams(schema)
      expect(route.schema).toBe(schema)
      expect(route.path).toBe('/users')
      expect(isRoute(route)).toBe(true)
    })

    it('route.withSafeQueryParams(schema) link with typed queryParams', () => {
      const schema = z.object({ tab: z.string().optional() })
      const route = createRoute('/users/:id').withSafeQueryParams(schema)
      expect(route.link({ id: '123' }, { tab: 'profile' }, 'bio')).toBe('/users/123?tab=profile#bio')
    })

    it('route.withSafeQueryParams(schema) accepts string enums', () => {
      const schema = z.object({ region: z.enum(['fr-par', 'nl-ams']) })
      const route = createRoute('/images').withSafeQueryParams(schema)
      expect(route.link(undefined, { region: 'fr-par' })).toBe('/images?region=fr-par')
      // @ts-expect-error invalid region literal
      route.link(undefined, { region: 'xx-xxx' })
    })

    it('route.withSafeQueryParams(schema) handles booleans as string enums', () => {
      const schema = z.object({ active: z.enum(['true', 'false']) })
      const route = createRoute('/users').withSafeQueryParams(schema)
      expect(route.link(undefined, { active: 'true' })).toBe('/users?active=true')
      // @ts-expect-error booleans stay strings in the URL
      route.link(undefined, { active: true })
    })

    it('route.withSafeQueryParams(schema) accepts arrays of enums', () => {
      const schema = z.object({ status: z.array(z.enum(['created', 'running'])).optional() })
      const route = createRoute('/instances').withSafeQueryParams(schema)
      const result = route.link(undefined, { status: ['created', 'running'] })
      expect(result).toContain('status=created')
      expect(result).toContain('status=running')
    })

    it('route.withSafeQueryParams(schema) accepts string arrays', () => {
      const schema = z.object({ tags: z.array(z.string()).optional() })
      const route = createRoute('/users').withSafeQueryParams(schema)
      const result = route.link(undefined, { tags: ['admin', 'dev'] })
      expect(result).toContain('tags=admin')
      expect(result).toContain('tags=dev')
    })

    it('route.withSafeQueryParams(schema) accepts transforms like stringToBoolean', () => {
      const stringToBoolean = z.string().transform(value => value === 'true')
      const schema = z.object({ active: stringToBoolean.optional() })
      const route = createRoute('/users').withSafeQueryParams(schema)
      // link() takes the string form: the URL stays strings
      expect(route.link(undefined, { active: 'true' })).toBe('/users?active=true')
      // @ts-expect-error booleans are never written to the URL
      route.link(undefined, { active: true })
    })

    it('route.withSafeQueryParams(schema) rejects schemas with non-string values', () => {
      const schema = z.object({ page: z.coerce.number() })
      // @ts-expect-error only schemas resolving to string | string[] values are accepted
      const route = createRoute('/users').withSafeQueryParams(schema)
      expect(route.path).toBe('/users')
    })

    it('route.withQueryParams() stays type-only and attaches no schema', () => {
      const route = createRoute('/users')
      expect(route.withQueryParams<{ filter?: string }>()).toBe(route)
      expect(route.schema).toBeUndefined()
    })

    it('route.withSafeQueryParams(schema) does not mutate the original route', () => {
      const route = createRoute('/users')
      const schemaA = z.object({ a: z.string().optional() })
      const schemaB = z.object({ b: z.string().optional() })
      const routeA = route.withSafeQueryParams(schemaA)
      const routeB = route.withSafeQueryParams(schemaB)
      expect(route.schema).toBeUndefined()
      expect(routeA.schema).toBe(schemaA)
      expect(routeB.schema).toBe(schemaB)
    })
  })

  describe(isRoute, () => {
    it('returns true for route objects', () => {
      const route = createRoute('/users')

      expect(isRoute(route)).toBe(true)
    })

    it('returns false for non-route objects', () => {
      expect(isRoute(null)).toBe(false)
      expect(isRoute(undefined)).toBe(false)
      expect(isRoute({})).toBe(false)
      expect(isRoute({ path: '/users' })).toBe(false)
      expect(isRoute({ link: () => '/users' })).toBe(false)
      expect(isRoute({ path: '/users', link: 'not-a-function' })).toBe(false)
    })

    it('returns true for route-like objects', () => {
      const fakeRoute = {
        path: '/users',
        link: () => '/users',
      }

      expect(isRoute(fakeRoute)).toBe(true)
    })
  })

  describe(buildQueryString, () => {
    it('with string', () => {
      expect(buildQueryString('foo=bar')).toBe('foo=bar')
    })

    it('with object', () => {
      expect(buildQueryString({ foo: 'bar', baz: 'qux' })).toBe('foo=bar&baz=qux')
    })

    it('with array values', () => {
      const result = buildQueryString({ tags: ['admin', 'user'] })

      expect(result).toBe('tags=admin&tags=user')
    })

    it('handles null/undefined values', () => {
      const result = buildQueryString({ foo: 'bar', baz: null, qux: undefined })

      expect(result).toBe('foo=bar')
    })

    it('handles empty string values', () => {
      const result = buildQueryString({ foo: '' })

      expect(result).toBe('foo=')
    })

    it('encodes special characters', () => {
      const result = buildQueryString({ q: 'hello world' })

      expect(result).toBe('q=hello+world')
    })
  })
})
