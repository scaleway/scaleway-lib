import { describe, expectTypeOf, it } from 'vitest'
import { z } from 'zod'
import type { useSyncQueryParamsFilter } from '../helpers/useSyncQueryParamsFilter'

// the exact type a violating schema resolves to on the hook's schema param — what the
// compiler shows when rejecting a useSyncQueryParamsFilter schema
type SchemaError = { error: 'query params schemas must take string | string[] values as input' }

describe('useSyncQueryParamsFilter types', () => {
  it('exposes the error literal as its schema param for violating schemas', () => {
    const nested = z.object({ filter: z.object({ min: z.string() }) })

    type Props = Parameters<typeof useSyncQueryParamsFilter<Record<string, unknown>, typeof nested>>[0]

    expectTypeOf<Props['schema']>().toEqualTypeOf<SchemaError>()
  })

  it('returns filterValues typed as the defaults', () => {
    const schema = z.object({ organizationId: z.string().optional() })
    type Return = ReturnType<typeof useSyncQueryParamsFilter<{ page: number }, typeof schema>>

    expectTypeOf<Return['filterValues']>().toEqualTypeOf<{ page: number }>()
    expectTypeOf<Return['setFilterValues']>().toBeFunction()
  })
})
