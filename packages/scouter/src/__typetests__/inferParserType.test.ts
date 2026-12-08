import { describe, expectTypeOf, it } from 'vitest'
import { parsersAs } from '../index'
import type { inferParserType } from '../index'

// The exported half of a migrated call site: apps build a parsers record with
// parsersAs and re-expose its type for the rest of the app — the replacement
// for z.infer<typeof Schema> in the legacy API.
const abusesQueryParamsParsers = {
  status: parsersAs.stringEnum(['open', 'closed', 'unknown_status']),
  page: parsersAs.integer.withDefault(1),
}

type AbusesQueryParams = inferParserType<typeof abusesQueryParamsParsers>

describe('scouter - inferParserType', () => {
  it('types keys without .withDefault as nullable', () => {
    expectTypeOf<AbusesQueryParams['status']>().toEqualTypeOf<'open' | 'closed' | 'unknown_status' | null>()
  })

  it('drops null from keys carrying .withDefault', () => {
    expectTypeOf<AbusesQueryParams['page']>().toEqualTypeOf<number>()
  })
})
