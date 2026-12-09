import { createParser } from 'nuqs'
import type { SingleParserBuilder } from 'nuqs'
import { parseRangeParts } from './parseRangeParts'

export type DateRange = { max: Date; min: Date }

const parseDate = (raw: string): Date | null => {
  const date = new Date(raw)
  return Number.isNaN(date.getTime()) ? null : date
}

export const parseAsDateRange = (separator = '~'): SingleParserBuilder<DateRange> =>
  createParser<DateRange>({
    eq: (a, b) => a.max.getTime() === b.max.getTime() && a.min.getTime() === b.min.getTime(),
    parse: query => {
      const parts = parseRangeParts(query, separator)
      if (parts === null) {
        return null
      }
      const min = parseDate(parts[0])
      const max = parseDate(parts[1])
      if (min === null || max === null || min > max) {
        return null
      }
      return { max, min }
    },
    serialize: ({ max, min }) => `${min.toISOString()}${separator}${max.toISOString()}`,
  })
