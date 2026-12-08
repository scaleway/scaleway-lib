import {
  parseAsArrayOf,
  parseAsBoolean,
  parseAsFloat,
  parseAsHex,
  parseAsIndex,
  parseAsInteger,
  parseAsIsoDate,
  parseAsIsoDateTime,
  parseAsJson,
  parseAsNativeArrayOf,
  parseAsNumberLiteral,
  parseAsString,
  parseAsStringEnum,
  parseAsStringLiteral,
  parseAsTimestamp,
} from 'nuqs'
import { parseAsDateRange } from './asDateRange'
import { parseAsNumberRange } from './asNumberRange'

export type { DateRange } from './asDateRange'
export type { NumberRange } from './asNumberRange'

/**
 * nuqs parser https://nuqs.dev/docs/parsers/built-in
 * custom parser as prefix with custom
 */
export const parsersAs = {
  hex: parseAsHex,
  json: parseAsJson,
  float: parseAsFloat,
  index: parseAsIndex,
  string: parseAsString,
  arrayOf: parseAsArrayOf,
  boolean: parseAsBoolean,
  integer: parseAsInteger,
  isoDate: parseAsIsoDate,
  timestamp: parseAsTimestamp,
  stringEnum: parseAsStringEnum,
  isoDateTime: parseAsIsoDateTime,
  numberRange: parseAsNumberRange,
  nativeArrayOf: parseAsNativeArrayOf,
  numberLiteral: parseAsNumberLiteral,
  stringLiteral: parseAsStringLiteral,

  // customParser
  customDateRange: parseAsDateRange,
  customNumberRange: parseAsNumberRange,
}
