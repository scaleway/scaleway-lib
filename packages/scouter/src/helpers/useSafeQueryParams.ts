import { useCallback, useMemo } from 'react'
import type { z } from 'zod'
import { useHistory } from '../useHistory'
import { useLocation } from '../useLocation'
import { getSafeQueryParams } from './getSafeQueryParams'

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

// oxlint-disable-next-line typescript-eslint/no-explicit-any
type UseSafeQueryParamsReturnType<T extends z.ZodObject<any>> = ReturnType<typeof getSafeQueryParams<T>> & {
  setQueryParams: (newParams: Partial<z.infer<T>>, options?: SetQueryParamsOptions) => void
}

/**
 *
 * @deprecated zod will be deprecated inside queryParams in favor of nuqs.
 * Use `useQueryStates` with `parsersAs` from `@scaleway/scouter` instead — see the migration
 * guide at `skills/migrations/zod-to-nuqs.md`.
 */
export const useSafeQueryParams =
  // oxlint-disable-next-line typescript-eslint/no-explicit-any
  <T extends z.ZodObject<any>>({
    schema,
    treatKeysAsArray,
  }: {
    schema: T
    /**
     * Query param keys that must always be treated as arrays, so a single value is returned as `[value]`.
     */
    treatKeysAsArray?: Extract<keyof z.infer<T>, string>[]
  }): UseSafeQueryParamsReturnType<T> => {
    const history = useHistory()
    const { search } = useLocation()

    const safeQueryParamsRes = useMemo(
      () => getSafeQueryParams({ schema, search, treatKeysAsArray }),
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
