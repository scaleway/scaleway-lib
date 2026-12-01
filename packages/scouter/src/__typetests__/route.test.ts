import { describe, expectTypeOf, it } from 'vitest'
import { z } from 'zod'
import type { StringValuesSchema } from '../helpers/route'
import { createRoute } from '../helpers/route'
import { useSafeQueryParams } from '../helpers/useSafeQueryParams'

// the exact type a violating schema resolves to — what the compiler shows when rejecting
// a withSafeQueryParams schema
type SchemaError = { error: 'query params schemas must take string | string[] values as input' }

// 'true' in the URL, `true` from useSafeQueryParams
const stringToBoolean = z.string().transform(value => value === 'true')

describe('withSafeQueryParams types', () => {
  it('resolves string-shaped schemas to themselves', () => {
    // datetime is a string with a format check, not a complex value
    const schema = z.object({ since: z.iso.datetime().optional() })

    expectTypeOf<StringValuesSchema<typeof schema>>().toEqualTypeOf<typeof schema>()
    expectTypeOf(
      createRoute('/events').withSafeQueryParams(schema).link(undefined, { since: '2024-01-01T00:00:00Z' }),
    ).toEqualTypeOf<string>()
  })

  it('resolves complex schemas to the error literal naming the rule', () => {
    const nested = z.object({ filter: z.object({ min: z.string() }) })
    const number = z.object({ page: z.number() })
    const boolean = z.object({ active: z.boolean() })
    const numberArray = z.object({ ids: z.array(z.number()) })

    expectTypeOf<StringValuesSchema<typeof nested>>().toEqualTypeOf<SchemaError>()
    expectTypeOf<StringValuesSchema<typeof number>>().toEqualTypeOf<SchemaError>()
    expectTypeOf<StringValuesSchema<typeof boolean>>().toEqualTypeOf<SchemaError>()
    expectTypeOf<StringValuesSchema<typeof numberArray>>().toEqualTypeOf<SchemaError>()
  })
})

describe('withSafeQueryParams ↔ useSafeQueryParams', () => {
  it('exposes the same query params shape on link(), queryParams and setQueryParams', () => {
    const schema = z.object({ page: z.string().optional(), tags: z.array(z.string()).optional() })
    const route = createRoute('/users').withSafeQueryParams(schema)

    type LinkQueryParams = NonNullable<Parameters<typeof route.link>[1]>
    type Hook = ReturnType<typeof useSafeQueryParams<typeof schema>>
    type ReadQueryParams = Hook['queryParams']
    type WriteQueryParams = Parameters<Hook['setQueryParams']>[0]

    expectTypeOf<LinkQueryParams>().toExtend<ReadQueryParams>()
    expectTypeOf<ReadQueryParams>().toExtend<LinkQueryParams>()
    expectTypeOf<LinkQueryParams>().toExtend<WriteQueryParams>()
    expectTypeOf<WriteQueryParams>().toExtend<LinkQueryParams>()
    // same value types per key on both sides
    expectTypeOf<LinkQueryParams['page']>().toEqualTypeOf<ReadQueryParams['page']>()
    expectTypeOf<LinkQueryParams['tags']>().toEqualTypeOf<ReadQueryParams['tags']>()
    expectTypeOf<LinkQueryParams['page']>().toEqualTypeOf<WriteQueryParams['page']>()
  })

  it('rejects unknown query param keys in link()', () => {
    const route = createRoute('/users').withSafeQueryParams(z.object({ region: z.string().optional() }))

    expectTypeOf(route.link(undefined, { region: 'fr-par' })).toEqualTypeOf<string>()
    // the schema defines the accepted keys, like withQueryParams does for its type argument
    // @ts-expect-error unknown query param key
    route.link(undefined, { regionn: 'fr-par' })
  })

  it('transforms only change the hook side: link() keeps the string form', () => {
    const schema = z.object({ active: stringToBoolean.optional() })
    const route = createRoute('/users').withSafeQueryParams(schema)

    type LinkQueryParams = NonNullable<Parameters<typeof route.link>[1]>
    type HookQueryParams = ReturnType<typeof useSafeQueryParams<typeof schema>>['queryParams']

    expectTypeOf<LinkQueryParams['active']>().toEqualTypeOf<string | undefined>()
    expectTypeOf<HookQueryParams['active']>().toEqualTypeOf<boolean | undefined>()
  })

  it('required fields: link() demands them, the hook reads and writes them as optional', () => {
    const schema = z.object({ region: z.string() })
    const route = createRoute('/images').withSafeQueryParams(schema)

    type LinkQueryParams = NonNullable<Parameters<typeof route.link>[1]>
    type Hook = ReturnType<typeof useSafeQueryParams<typeof schema>>
    type ReadQueryParams = Hook['queryParams']
    type WriteQueryParams = Parameters<Hook['setQueryParams']>[0]

    // writing: required whenever query params are passed
    expectTypeOf<LinkQueryParams['region']>().toEqualTypeOf<string>()
    // @ts-expect-error region is required in link() query params
    route.link(undefined, {})
    // reading/writing: the URL may be missing it, the hook keeps everything optional
    expectTypeOf<ReadQueryParams['region']>().toEqualTypeOf<string | undefined>()
    expectTypeOf<WriteQueryParams['region']>().toEqualTypeOf<string | undefined>()
  })

  it('accepts treatKeysAsArray alongside a route, keys validated by the schema', () => {
    const route = createRoute('/y').withSafeQueryParams(z.object({ tag: z.array(z.string()).optional() }))

    const { queryParams } = useSafeQueryParams({ ...route, treatKeysAsArray: ['tag'] })
    expectTypeOf(queryParams.tag).toEqualTypeOf<string[] | undefined>()

    // @ts-expect-error treatKeysAsArray only accepts schema keys
    useSafeQueryParams({ ...route, treatKeysAsArray: ['nope'] })
  })
})
