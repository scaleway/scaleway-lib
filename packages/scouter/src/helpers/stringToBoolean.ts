import { z } from 'zod'

/**
 * A query param is always a string in the URL: this schema parses 'true' into `true`,
 * anything else into `false`. Attach it with `withSafeQueryParams`: `link()` keeps
 * writing the string form, `useSafeQueryParams` reads a boolean.
 */
export const stringToBoolean = z.string().transform(value => value === 'true')
