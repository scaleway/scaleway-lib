import { describe, expectTypeOf, it } from 'vitest'
import { z } from 'zod'
import { stringToBoolean } from '../helpers/stringToBoolean'
import type { useSafeQueryParams } from '../helpers/useSafeQueryParams'

// the exact type a violating schema resolves to on the hook's schema param — what the
// compiler shows when rejecting a useSafeQueryParams schema
type SchemaError = { error: 'query params schemas must take string | string[] values as input' }

describe('useSafeQueryParams types', () => {
  it('exposes the error literal as its schema param for violating schemas', () => {
    const nested = z.object({ filter: z.object({ min: z.string() }) })
    const number = z.object({ page: z.number() })
    const boolean = z.object({ active: z.boolean() })

    expectTypeOf<Parameters<typeof useSafeQueryParams<typeof nested>>[0]['schema']>().toEqualTypeOf<SchemaError>()
    expectTypeOf<Parameters<typeof useSafeQueryParams<typeof number>>[0]['schema']>().toEqualTypeOf<SchemaError>()
    expectTypeOf<Parameters<typeof useSafeQueryParams<typeof boolean>>[0]['schema']>().toEqualTypeOf<SchemaError>()
  })

  it('should still accept string schemas, transforms and treatKeysAsArray', () => {
    const schema = z.object({
      tags: z.array(z.string()).optional(),
      active: stringToBoolean.optional(),
    })

    expectTypeOf<ReturnType<typeof useSafeQueryParams<typeof schema>>['queryParams']>().toEqualTypeOf<{
      tags?: string[] | undefined
      active?: boolean | undefined
    }>()
  })
})
