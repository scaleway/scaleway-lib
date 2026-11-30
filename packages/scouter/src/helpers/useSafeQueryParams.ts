import { useCallback, useMemo } from 'react'
import type { z } from 'zod'
import { useHistory } from '../useHistory'
import { useLocation } from '../useLocation'
import { getSafeQueryParams } from './getSafeQueryParams'
import type { StringValuesSchema } from './route'

// oxlint-disable-next-line typescript-eslint/no-explicit-any
type ZodObjectAny = z.ZodObject<any>

type SetQueryParamsOptions = {
  keepExisting?: boolean
  push?: boolean
}
const DEFAULT_SETQUERYPARAMS_OPTIONS: SetQueryParamsOptions = {
  keepExisting: true,
  push: false,
}

const safeStoreValue = ({
  searchParams,
  key,
  value,
}: {
  searchParams: URLSearchParams
  key: string
  value: unknown
}) => {
  if (value === undefined || value === null) {
    return
  }

  if (Array.isArray(value)) {
    value.forEach(elem => {
      safeStoreValue({ key, searchParams, value: elem as unknown })
    })
  }

  if (typeof value !== 'object') {
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    searchParams.append(key, value as string)
  }
}

type UseSafeQueryParamsReturnType<T extends ZodObjectAny> = ReturnType<typeof getSafeQueryParams<T>> & {
  setQueryParams: (newParams: Partial<z.infer<T>>, options?: SetQueryParamsOptions) => void
}

export const useSafeQueryParams = <T extends ZodObjectAny>({
  schema,
  treatKeysAsArray,
}: {
  // same string-input enforcement as withSafeQueryParams: query params are strings,
  // a schema that cannot validate them is wrong at compile time, not silently at runtime
  schema: StringValuesSchema<T>
  /**
   * Query param keys that must always be treated as arrays, so a single value is returned as `[value]`.
   */
  treatKeysAsArray?: Extract<keyof z.infer<T>, string>[]
}): UseSafeQueryParamsReturnType<T> => {
  const history = useHistory()
  const { search } = useLocation()

  const safeQueryParamsRes = useMemo(
    () =>
      getSafeQueryParams({
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        schema: schema as T,
        search,
        treatKeysAsArray,
      }),
    [search, schema, treatKeysAsArray],
  )

  const setQueryParams = useCallback(
    (partialData: Partial<z.infer<T>>, options: SetQueryParamsOptions = DEFAULT_SETQUERYPARAMS_OPTIONS) => {
      // Use history.location.search, to avoid re-memo this function when queryParams change,
      // it makes it easier to use this function as hook dependency
      const searchParams = new URLSearchParams(options.keepExisting !== false ? history.location.search : undefined)
      Object.keys(partialData).forEach(key => {
        searchParams.delete(key)
        safeStoreValue({ key, searchParams, value: partialData[key] })
      })
      history[options.push === true ? 'push' : 'replace']({
        search: searchParams.toString(),
      })
    },
    [history],
  )

  return {
    ...safeQueryParamsRes,
    setQueryParams,
  }
}
