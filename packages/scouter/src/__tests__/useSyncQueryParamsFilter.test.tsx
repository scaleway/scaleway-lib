import { act, renderHook } from '@testing-library/react'
import { createMemoryHistory } from 'history'
import { describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import { MemoryRouter, Route, useSyncQueryParamsFilter } from '../index'
import { Router } from '../Router'

const schema = z.object({
  organizationId: z.string().optional(),
  volumeTypes: z.array(z.string()).optional(),
})

const defaultValues = { organizationId: 'all', page: 1 }

const wrapperWithRouter =
  (history: ReturnType<typeof createMemoryHistory>) =>
  ({ children }: { children: React.ReactNode }) => (
    <Router history={history}>
      <Route>{children}</Route>
    </Router>
  )

describe(useSyncQueryParamsFilter, () => {
  it('derives filterValues from URL params over defaults', () => {
    const { result } = renderHook(() => useSyncQueryParamsFilter({ schema, defaultValues }), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test?organizationId=org1&volumeTypes=ssd&volumeTypes=local']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.filterValues).toStrictEqual({
      organizationId: 'org1',
      volumeTypes: ['ssd', 'local'],
      page: 1,
    })
  })

  it('keeps default values when the URL has no params', () => {
    const { result } = renderHook(() => useSyncQueryParamsFilter({ schema, defaultValues }), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={['/test']}>
          <Route>{children}</Route>
        </MemoryRouter>
      ),
    })

    expect(result.current.filterValues).toStrictEqual({ organizationId: 'all', page: 1 })
  })

  it('writes only schema keys back to the URL and clears params set to undefined', () => {
    const history = createMemoryHistory({ initialEntries: ['/test?organizationId=org1'] })
    const { result } = renderHook(() => useSyncQueryParamsFilter({ schema, defaultValues }), {
      wrapper: wrapperWithRouter(history),
    })

    act(() => {
      result.current.setFilterValues({ organizationId: 'org2', page: 3 })
    })

    // page is not a schema key: it never touches the URL
    expect(history.location.search).toBe('organizationId=org2')

    act(() => {
      result.current.setFilterValues({ organizationId: undefined })
    })

    expect(history.location.search).toBe('')
  })

  it('supports functional updates from the previous filter values', () => {
    const history = createMemoryHistory({ initialEntries: ['/test?organizationId=org1'] })
    const { result } = renderHook(() => useSyncQueryParamsFilter({ schema, defaultValues }), {
      wrapper: wrapperWithRouter(history),
    })

    act(() => {
      result.current.setFilterValues(prev => ({ organizationId: `${prev.organizationId}-2` }))
    })

    expect(history.location.search).toBe('organizationId=org1-2')
  })

  it('replaces the current history entry', () => {
    const history = createMemoryHistory({ initialEntries: ['/test'] })
    const pushSpy = vi.spyOn(history, 'push')
    const replaceSpy = vi.spyOn(history, 'replace')

    const { result } = renderHook(() => useSyncQueryParamsFilter({ schema, defaultValues }), {
      wrapper: wrapperWithRouter(history),
    })

    act(() => {
      result.current.setFilterValues({ organizationId: 'org1' })
    })

    expect(replaceSpy).toHaveBeenCalledTimes(1)
    expect(pushSpy).not.toHaveBeenCalled()
  })
})
