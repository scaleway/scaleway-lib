import { createParser } from 'nuqs'
import type { SingleParserBuilder } from 'nuqs'
import { parseRangeParts } from './parseRangeParts'

export type NumberRange = { max: number; min: number }

export const parseAsNumberRange = (separator = '~'): SingleParserBuilder<NumberRange> =>
  createParser<NumberRange>({
    eq: (a, b) => a.max === b.max && a.min === b.min,
    parse: query => {
      const parts = parseRangeParts(query, separator)
      if (parts === null) {
        return null
      }
      const min = Number(parts[0])
      const max = Number(parts[1])
      if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
        return null
      }
      return { max, min }
    },
    serialize: ({ max, min }) => `${min}${separator}${max}`,
  })
