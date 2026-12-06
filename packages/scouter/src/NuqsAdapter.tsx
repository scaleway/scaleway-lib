/**
 *   Adapted from nuqs's official react-router v5 adapter
 *  (https://nuqs.47ng.com/r/adapter-react-router-v5, MIT — the registry item for nuqs 2.10.3,
 *  the version pinned in the pnpm catalog), wired to scouter's own router hooks:
 *  scouter is a fork of react-router v5.
 */

import { renderQueryString, unstable_createAdapterProvider } from 'nuqs/adapters/custom'
import type {
  unstable_AdapterContext,
  unstable_AdapterInterface,
  unstable_UpdateUrlFunction,
} from 'nuqs/adapters/custom'
import { useCallback, useMemo } from 'react'
import { useHistory } from './useHistory'
import { useLocation } from './useLocation'

const useNuqsReactRouterV5Adapter = (): unstable_AdapterInterface => {
  const history = useHistory()
  const location = useLocation()
  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search])

  const updateUrl = useCallback<unstable_UpdateUrlFunction>(
    (search, options) => {
      const queryString = renderQueryString(search)
      if (options.history === 'push') {
        history.push({ hash: history.location.hash, search: queryString })
      } else {
        history.replace({ hash: history.location.hash, search: queryString })
      }
      if (options.scroll) {
        window.scrollTo(0, 0)
      }
    },
    [history],
  )
  return {
    searchParams,
    updateUrl,
  }
}

export type NuqsAdapterProps = Omit<unstable_AdapterContext, 'useAdapter'>

export const NuqsAdapter = unstable_createAdapterProvider(useNuqsReactRouterV5Adapter)
