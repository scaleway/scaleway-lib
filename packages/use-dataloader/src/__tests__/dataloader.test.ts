// oxlint-disable max-lines
import { describe, expect, it, vi } from 'vitest'
import { StatusEnum } from '../constants'
import DataLoader from '../dataloader'
import type { DataLoaderMethodFn } from '../types'

const PROMISE_TIMEOUT = 100

const fakeSuccessPromise = async () =>
  new Promise(resolve => {
    setTimeout(() => {
      resolve(true)
    }, PROMISE_TIMEOUT)
  })

const fakeNullPromise = async () =>
  new Promise(resolve => {
    setTimeout(() => {
      resolve(null)
    }, PROMISE_TIMEOUT)
  })

const fakeUndefinedPromise = async () =>
  new Promise(resolve => {
    setTimeout(() => {
      resolve(undefined)
    }, PROMISE_TIMEOUT)
  })

const fakeErrorPromise = async () =>
  new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error('test'))
    }, PROMISE_TIMEOUT)
  })

const fakeLongErrorPromise = async () =>
  new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error('test'))
    }, 1000)
  })

describe('dataloader class', () => {
  it('should create instance then load then destroy', async () => {
    const method = vi.fn<typeof fakeSuccessPromise>(fakeSuccessPromise)
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader({
      key: 'test-destroy',
      method,
      notifyChanges,
    })
    instance.removeObserver(() => undefined)

    expect(method).toHaveBeenCalledTimes(0)

    await instance.load()

    expect(method).toHaveBeenCalledTimes(1)

    instance.clearData()
  })

  it('should create instance then load multiple times', async () => {
    const method = vi.fn<typeof fakeSuccessPromise>(fakeSuccessPromise)
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader({
      key: 'test-load',
      method,
      notifyChanges,
    })

    expect(method).toHaveBeenCalledTimes(0)

    // simulate multiple call in //
    await Promise.all([instance.load().catch(undefined), instance.load().catch(undefined), instance.load()])

    expect(method).toHaveBeenCalledTimes(1)

    instance.clearData()
  })

  it('should create instance with cancel', () => {
    const notify = vi.fn<() => void>()
    const method = vi.fn<typeof fakeSuccessPromise>(fakeSuccessPromise)
    const instance = new DataLoader({
      key: 'test-cancel',
      method,
      notifyChanges: notify,
    })

    expect(instance.getData()).toBeUndefined()
    expect(notify).toHaveBeenCalledTimes(0)

    // don't await as we will cancel this instance before
    instance.load().catch(() => null)

    expect(method).toHaveBeenCalledTimes(1)

    instance.cancel()

    expect(notify).toHaveBeenCalledTimes(0)

    expect(instance.getData()).toBeUndefined()

    instance.clearData()
  })

  it('should create instance without cancel', async () => {
    const notify = vi.fn<() => void>()
    const method = vi.fn<typeof fakeSuccessPromise>(fakeSuccessPromise)
    const instance = new DataLoader({
      key: 'test-without-cancel',
      method,
      notifyChanges: notify,
    })

    expect(notify).toHaveBeenCalledTimes(0)

    await instance.load()

    expect(method).toHaveBeenCalledTimes(1)
    expect(notify).toHaveBeenCalledTimes(1)
    expect(instance.getData()).toBe(true)

    instance.clearData()
  })

  it('should create instance with null data', async () => {
    const method = vi.fn<typeof fakeNullPromise>(fakeNullPromise)
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader({
      key: 'test-null',
      method,
      notifyChanges,
    })
    await instance.load()

    expect(method).toHaveBeenCalledTimes(1)
    expect(instance.getData()).toBeNull()
  })

  it('should create instance with undefined data', async () => {
    const method = vi.fn<typeof fakeUndefinedPromise>(fakeUndefinedPromise)
    const notifyChanges = vi.fn<() => void>()

    const instance = new DataLoader({
      key: 'test-undefined',
      method,
      notifyChanges,
    })
    await instance.load()

    expect(method).toHaveBeenCalledTimes(1)
    expect(instance.getData()).toBeUndefined()
  })

  it('should create instance with error', async () => {
    const method = vi.fn<typeof fakeErrorPromise>(fakeErrorPromise)
    const notifyChanges = vi.fn<() => void>()
    const onError = vi.fn<() => void>()

    const instance = new DataLoader({
      key: 'test-error',
      method,
      notifyChanges,
    })
    await instance.load().catch(onError)

    expect(notifyChanges).toHaveBeenCalledTimes(1)
    expect(onError).toHaveBeenCalledTimes(1)
  })

  it('should create instance with cancel and properly set status after', async () => {
    const method = vi.fn<typeof fakeSuccessPromise>(fakeSuccessPromise)
    const notifyChanges = vi.fn<() => void>()

    const instance = new DataLoader({
      key: 'test-cancel',
      method,
      notifyChanges,
    })

    expect(notifyChanges).toHaveBeenCalledTimes(0)

    await instance.load().catch(undefined)

    expect(notifyChanges).toHaveBeenCalledTimes(1)

    instance.cancel()
    await vi.waitFor(() => {
      expect(instance.status).toBe(StatusEnum.IDLE)
      expect(notifyChanges).toHaveBeenCalledTimes(2)
    })
  })

  it('should create instance with error and cancel', async () => {
    const method = vi.fn<typeof fakeLongErrorPromise>(fakeLongErrorPromise)
    const notifyChanges = vi.fn<() => void>()
    const onError = vi.fn<() => void>()

    const instance = new DataLoader({
      key: 'test-error-cancel',
      method,
      notifyChanges,
    })
    const res = instance.load().catch(onError)
    instance.cancel()
    await vi.waitFor(() => {
      expect(instance.status).toBe(StatusEnum.IDLE)
      expect(notifyChanges).toHaveBeenCalledTimes(1)
    })

    expect(onError).toHaveBeenCalledTimes(0)

    await vi.waitFor(async () => {
      await expect(res).resolves.toBeUndefined()
    })
  })

  it('should launch multiple dataloader', async () => {
    const method = vi.fn<typeof fakeErrorPromise>(fakeErrorPromise)
    const notifyChanges = vi.fn<() => void>()

    const instances = Array.from({ length: 5 }, (_, index) => index).map(
      index =>
        new DataLoader({
          key: `test-${index}`,
          method,
          notifyChanges,
        }),
    )

    // eslint-disable-next-line @typescript-eslint/await-thenable
    for await (const instance of instances) {
      await instance.load().catch(() => null)
    }

    await vi.waitFor(() => {
      expect(method).toHaveBeenCalledTimes(5)
    })
  })

  it('should abort signal when cancel is called', async () => {
    const abortError = new Error('AbortError')
    abortError.name = 'AbortError'
    const signalRef: { current: AbortSignal | undefined } = { current: undefined }
    const method = vi.fn<(options: { signal?: AbortSignal }) => Promise<boolean>>(async ({ signal }) => {
      signalRef.current = signal
      return new Promise<boolean>((resolve, reject) => {
        signal?.addEventListener('abort', () => {
          reject(abortError)
        })
        setTimeout(() => {
          resolve(true)
        }, PROMISE_TIMEOUT)
      })
    })
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader<boolean, Error>({
      key: 'test-abort-signal',
      method,
      notifyChanges,
    })

    instance.load().catch(() => null)
    await vi.waitFor(() => {
      expect(method).toHaveBeenCalledTimes(1)
    })

    expect(signalRef.current).toBeDefined()
    expect(signalRef.current?.aborted).toBe(false)

    instance.cancel()

    await vi.waitFor(() => {
      expect(signalRef.current?.aborted).toBe(true)
    })
  })

  it('should cancel without aborting when launch was never called', () => {
    const method = vi.fn<typeof fakeSuccessPromise>(fakeSuccessPromise)
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader({
      key: 'test-cancel-before-launch',
      method,
      notifyChanges,
    })

    // cancel() before any load() — abortController is undefined, must not throw
    expect(() => {
      instance.cancel()
    }).not.toThrow()
    expect(method).toHaveBeenCalledTimes(0)
    expect(instance.status).toBe(StatusEnum.IDLE)
  })

  it('should not set ERROR status nor rethrow when method rejects with AbortError', async () => {
    const abortError = new Error('Aborted')
    abortError.name = 'AbortError'
    const method = vi.fn<() => Promise<boolean>>(
      async () =>
        new Promise<boolean>((_, reject) => {
          reject(abortError)
        }),
    )
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader<boolean, Error>({
      key: 'test-abort-error-no-cancel',
      method,
      notifyChanges,
    })

    // Rejects with AbortError without cancel() being called — isAbortError
    // must prevent status=ERROR and must swallow the rethrow.
    await expect(instance.load()).resolves.toBeUndefined()

    expect(instance.status).not.toBe(StatusEnum.ERROR)
    expect(instance.error).toBeUndefined()
  })

  it('should reset isCalled on cancel so a subsequent load() re-launches', async () => {
    const abortError = new Error('AbortError')
    abortError.name = 'AbortError'
    const method = vi.fn<(options: { signal?: AbortSignal }) => Promise<string>>(
      async ({ signal }) =>
        new Promise<string>((resolve, reject) => {
          signal?.addEventListener('abort', () => {
            reject(abortError)
          })
          setTimeout(() => {
            resolve('data')
          }, PROMISE_TIMEOUT)
        }),
    )
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader<string, Error>({
      key: 'test-cancel-reload',
      method,
      notifyChanges,
    })

    // Start the first request, then cancel it before it resolves
    instance.load().catch(() => null)
    await vi.waitFor(() => {
      expect(method).toHaveBeenCalledTimes(1)
    })
    instance.cancel()

    // Wait for the abort to propagate
    await vi.waitFor(() => {
      expect(instance.status).toBe(StatusEnum.IDLE)
    })

    // load() again — this must actually re-launch (not be a no-op)
    await instance.load()

    expect(method).toHaveBeenCalledTimes(2)
    expect(instance.getData()).toBe('data')
    expect(instance.status).toBe(StatusEnum.SUCCESS)

    instance.clearData()
  })

  it('should not double-decrement DataLoader.started when cancelling an in-flight request', async () => {
    const abortError = new Error('AbortError')
    abortError.name = 'AbortError'
    const method = vi.fn<(options: { signal?: AbortSignal }) => Promise<boolean>>(
      async ({ signal }) =>
        new Promise<boolean>((resolve, reject) => {
          signal?.addEventListener('abort', () => {
            reject(abortError)
          })
          setTimeout(() => {
            resolve(true)
          }, 1000)
        }),
    )
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader<boolean, Error>({
      key: 'test-cancel-started-count',
      method,
      notifyChanges,
    })

    const initialStarted = DataLoader.started

    instance.load().catch(() => null)
    await vi.waitFor(() => {
      expect(method).toHaveBeenCalledTimes(1)
    })

    // While in-flight, started was incremented by exactly 1
    expect(DataLoader.started).toBe(initialStarted + 1)

    instance.cancel()

    // Wait for the abort rejection to propagate through launch()'s catch
    await vi.waitFor(() => {
      expect(DataLoader.started).toBe(initialStarted)
    })

    // started must return to the initial value — not below it (double decrement)
    expect(DataLoader.started).toBe(initialStarted)

    instance.clearData()
  })

  it('should not decrement DataLoader.started when cancelling an already-completed request', async () => {
    const method = vi.fn<typeof fakeSuccessPromise>(fakeSuccessPromise)
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader({
      key: 'test-cancel-after-complete',
      method,
      notifyChanges,
    })

    const initialStarted = DataLoader.started

    await instance.load()

    // launch() try block decremented started back to initial
    expect(DataLoader.started).toBe(initialStarted)

    // Cancel after completion — must NOT decrement again
    instance.cancel()

    expect(DataLoader.started).toBe(initialStarted)

    instance.clearData()
  })

  it('should ignore the result of a cancelled launch superseded by a new one', async () => {
    // React StrictMode: launch #1 is cancelled (signal aborted) then launch #2
    // starts while #1 is still pending. The method ignores the abort signal, so
    // #1 still settles — but it must not write its stale result.
    const initialStarted = DataLoader.started
    const resolvers: { resolve: (v: string) => void }[] = []
    const method = vi.fn<DataLoaderMethodFn<string>>(
      async () =>
        new Promise<string>(resolve => {
          resolvers.push({ resolve })
        }),
    )
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader<string, Error>({
      key: 'test-stale-superseded',
      method,
      notifyChanges,
    })

    instance.load().catch(() => null)

    expect(method).toHaveBeenCalledTimes(1)

    instance.cancel()
    instance.load().catch(() => null)

    expect(method).toHaveBeenCalledTimes(2)
    expect(instance.status).toBe(StatusEnum.LOADING)

    resolvers[1]?.resolve('fresh-data')
    await vi.waitFor(() => {
      expect(instance.getData()).toBe('fresh-data')
    })

    expect(instance.status).toBe(StatusEnum.SUCCESS)

    const notifyCountAfterFresh = notifyChanges.mock.calls.length

    // The cancelled launch settles last with stale data — must be ignored
    resolvers[0]?.resolve('stale-data')
    await vi.waitFor(() => {
      expect(DataLoader.started).toBe(initialStarted)
    })

    expect(instance.getData()).toBe('fresh-data')
    expect(instance.data).toBe('fresh-data')
    expect(instance.status).toBe(StatusEnum.SUCCESS)
    expect(notifyChanges).toHaveBeenCalledTimes(notifyCountAfterFresh)

    instance.clearData()
  })

  it('should keep isFirstLoading true while a cancelled launch settles before the new one', async () => {
    // React StrictMode: launch #1 is aborted by cancel(), then launch #2
    // starts. #1's AbortError rejection settles after #2 started — its catch
    // must not stomp isFirstLoading/isCalled nor drop #2's queue entry.
    const initialStarted = DataLoader.started
    const resolvers: { resolve: (v: string) => void; reject: (e: Error) => void }[] = []
    const method = vi.fn<DataLoaderMethodFn<string>>(
      async ({ signal }) =>
        new Promise<string>((resolve, reject) => {
          resolvers.push({ resolve, reject })
          signal?.addEventListener('abort', () => {
            const err = new Error('Aborted')
            err.name = 'AbortError'
            reject(err)
          })
        }),
    )
    const notifyChanges = vi.fn<() => void>()
    const instance = new DataLoader<string, Error>({
      key: 'test-stale-abort-settle',
      method,
      notifyChanges,
    })

    instance.load().catch(() => null)
    instance.cancel() // aborts the signal: launch #1 rejects with AbortError
    instance.load().catch(() => null)

    expect(instance.isFirstLoading).toBe(true)
    expect(instance.isCalled).toBe(true)
    expect(instance.status).toBe(StatusEnum.LOADING)

    await vi.waitFor(() => {
      expect(DataLoader.started).toBe(initialStarted + 1) // only launch #2 in flight
    })

    expect(instance.isFirstLoading).toBe(true)
    expect(instance.isCalled).toBe(true)
    expect(instance.status).toBe(StatusEnum.LOADING)

    resolvers[1]?.resolve('fresh-data')
    await vi.waitFor(() => {
      expect(instance.getData()).toBe('fresh-data')
    })

    expect(instance.isFirstLoading).toBe(false)
    expect(instance.status).toBe(StatusEnum.SUCCESS)

    instance.clearData()
  })
})
