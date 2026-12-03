import { useCallback, useMemo } from 'react'
import type { z } from 'zod'
import type { StringValuesSchema } from './route'
import { useSafeQueryParams } from './useSafeQueryParams'

// oxlint-disable-next-line typescript/no-explicit-any
type ZodObjectAny = z.ZodObject<any>

type FilterValues = Record<string, unknown>

type UseSyncQueryParamsFilterProps<V extends FilterValues, S extends ZodObjectAny> = {
  /**
   * Single source of truth for the filters synchronized with the URL and how they are parsed
   * (strings, enums, arrays, coerced numbers). Keys not in the schema stay at their default
   * and never touch the URL.
   */
  schema: StringValuesSchema<S>
  /**
   * Full default filter values. Synced keys are overridden by the URL params, other keys are
   * kept as-is.
   */
  defaultValues: V
}

/**
 * Synchronizes filter values with the URL query params, making filters shareable and persistent.
 * The URL is the source of truth: `filterValues` derives from the query params and `setFilterValues`
 * writes the new filters back to the URL (replacing the current history entry).
 * `setFilterValues` clears a param from the URL when its value is `undefined`.
 *
 * ```ts
 * const filterSchema = z.object({
 *   organizationId: z.string().optional(),
 *   volumeTypes: z.array(z.string()).optional(),
 * })
 *
 * const { filterValues, setFilterValues } = useSyncQueryParamsFilter({
 *   schema: filterSchema,
 *   defaultValues,
 * })
 * ```
 */
export const useSyncQueryParamsFilter = <V extends FilterValues, S extends ZodObjectAny>({
  schema,
  defaultValues,
}: UseSyncQueryParamsFilterProps<V, S>) => {
  const { queryParams, setQueryParams } = useSafeQueryParams({ schema })

  const keys = useMemo(() => {
    // the conditional param type resolves to S, but tsc cannot prove it for a generic S
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const typeSchema = schema as S
    // oxlint-disable-next-line typescript/no-unsafe-argument
    return Object.keys(typeSchema.shape)
  }, [schema])

  // `queryParams` is memoized by scouter, so `filterValues` is stable between URL changes.
  const filterValues = useMemo<V>(() => ({ ...defaultValues, ...queryParams }), [defaultValues, queryParams])

  const setFilterValues = useCallback(
    (values: Partial<V> | ((prev: V) => Partial<V>)) => {
      const next = typeof values === 'function' ? values(filterValues) : values
      // Only sync the schema keys: writing `undefined` deletes the param from the URL.
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      setQueryParams(Object.fromEntries(keys.map(key => [key, next[key]])) as Partial<z.infer<S>>)
    },
    [keys, setQueryParams, filterValues],
  )

  return { filterValues, setFilterValues }
}
