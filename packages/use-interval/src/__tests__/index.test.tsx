import { renderHook } from '@testing-library/react'
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { useInterval } from '..'

describe('useinterval', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.spyOn(globalThis, 'setInterval')
  })

  afterAll(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('should start with a delay of 100 ms', () => {
    const callback = vi.fn<() => void>()
    renderHook(() => {
      useInterval(callback, 100)
    })
    vi.advanceTimersByTime(300)

    expect(setInterval).toHaveBeenCalledTimes(1)
    expect(callback).toHaveBeenCalledTimes(3)
  })

  it('should not start interval if delay is undefined', () => {
    const callback = vi.fn<() => void>()
    renderHook(() => {
      useInterval(callback, undefined as number | null | undefined)
    })
    vi.advanceTimersByTime(300)

    expect(setInterval).toHaveBeenCalledTimes(0)
    expect(callback).toHaveBeenCalledTimes(0)
  })

  it('should not start interval if null is passed', () => {
    const callback = vi.fn<() => void>()
    renderHook(() => {
      useInterval(callback, null)
    })
    vi.advanceTimersByTime(300)

    expect(setInterval).toHaveBeenCalledTimes(0)
    expect(callback).toHaveBeenCalledTimes(0)
  })
})
