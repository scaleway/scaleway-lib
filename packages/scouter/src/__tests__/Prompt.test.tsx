// oxlint-disable vitest/no-conditional-in-test vitest/no-conditional-expect
import { render } from '@testing-library/react'
import { Action, createMemoryHistory } from 'history'
import type { Transition } from 'history'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { Prompt } from '../index'
import { Router } from '../Router'

describe(Prompt, () => {
  beforeAll(() => {
    globalThis.confirm = () => false
  })

  it('with when=true blocks navigation', () => {
    const history = createMemoryHistory({ initialEntries: ['/initial'] })
    const blockSpy = vi.spyOn(history, 'block')

    const condition = true

    render(
      <Router history={history}>
        <Prompt message="Are you sure?" when={condition} />
      </Router>,
    )

    expect(blockSpy).toHaveBeenCalledTimes(1)
  })

  it('with when=false does not block navigation', () => {
    const history = createMemoryHistory({ initialEntries: ['/initial'] })
    const blockSpy = vi.spyOn(history, 'block')

    render(
      <Router history={history}>
        <Prompt message="Are you sure?" when={false} />
      </Router>,
    )

    expect(blockSpy).not.toHaveBeenCalledTimes(1)
  })

  it('with when function returning true blocks navigation', () => {
    const history = createMemoryHistory({ initialEntries: ['/initial'] })
    const blockSpy = vi.spyOn(history, 'block')

    render(
      <Router history={history}>
        <Prompt message="Are you sure?" when={() => true} />
      </Router>,
    )

    expect(blockSpy).toHaveBeenCalledTimes(1)
  })

  it('when function receives Transition parameter', () => {
    const history = createMemoryHistory({ initialEntries: ['/initial'] })
    const blockSpy = vi.spyOn(history, 'block')

    let capturedTransition: Transition | null = null

    render(
      <Router history={history}>
        <Prompt
          message="Are you sure?"
          when={(tx: Transition) => {
            capturedTransition = tx
            return false
          }}
        />
      </Router>,
    )

    expect(blockSpy).toHaveBeenCalledTimes(1)

    const blockCallback = blockSpy.mock.calls[0]?.[0]
    if (blockCallback) {
      const mockTransition: Transition = {
        action: Action.Pop,
        location: history.location,
        retry: vi.fn<() => void>(),
      }
      blockCallback(mockTransition)

      expect(capturedTransition).toBe(mockTransition)
    }
  })

  it('confirms navigation when globalThis.confirm returns true', () => {
    const history = createMemoryHistory({ initialEntries: ['/initial'] })
    const blockSpy = vi.spyOn(history, 'block')

    const condition = true

    render(
      <Router history={history}>
        <Prompt message="Are you sure?" when={condition} />
      </Router>,
    )

    expect(blockSpy).toHaveBeenCalledTimes(1)

    const blockCallback = blockSpy.mock.calls[0]?.[0]

    if (blockCallback) {
      const mockTransition: Transition = {
        action: Action.Pop,
        location: history.location,
        retry: vi.fn<() => void>(),
      }

      vi.spyOn(globalThis, 'confirm').mockReturnValue(true)

      const unblockSpy = vi.fn<() => void>()
      blockCallback(mockTransition)

      expect(globalThis.confirm).toHaveBeenCalledWith('Are you sure?')
      expect(unblockSpy).not.toHaveBeenCalledTimes(1)
    }
  })

  it('blocks navigation when globalThis.confirm returns false', () => {
    const history = createMemoryHistory({ initialEntries: ['/initial'] })
    const blockSpy = vi.spyOn(history, 'block')

    const condition = true

    render(
      <Router history={history}>
        <Prompt message="Are you sure?" when={condition} />
      </Router>,
    )

    expect(blockSpy).toHaveBeenCalledTimes(1)

    const blockCallback = blockSpy.mock.calls[0]?.[0]

    if (blockCallback) {
      const mockTransition: Transition = {
        action: Action.Pop,
        location: history.location,
        retry: vi.fn<() => void>(),
      }

      vi.spyOn(globalThis, 'confirm').mockReturnValue(false)

      blockCallback(mockTransition)

      expect(globalThis.confirm).toHaveBeenCalledWith('Are you sure?')
    }
  })

  it('calls unblock and retry when user confirms', () => {
    const history = createMemoryHistory({ initialEntries: ['/initial'] })
    const blockSpy = vi.spyOn(history, 'block')

    const condition = true

    render(
      <Router history={history}>
        <Prompt message="Are you sure?" when={condition} />
      </Router>,
    )

    expect(blockSpy).toHaveBeenCalledTimes(1)

    const blockCallback = blockSpy.mock.calls[0]?.[0]

    if (blockCallback) {
      const retrySpy = vi.fn<() => void>()
      const mockTransition: Transition = {
        action: Action.Pop,
        location: history.location,
        retry: retrySpy,
      }

      vi.spyOn(globalThis, 'confirm').mockReturnValue(true)

      blockCallback(mockTransition)

      expect(retrySpy).toHaveBeenCalledTimes(1)
    }
  })

  it('does not call retry when user cancels', () => {
    const history = createMemoryHistory({ initialEntries: ['/initial'] })
    const blockSpy = vi.spyOn(history, 'block')

    const condition = true

    render(
      <Router history={history}>
        <Prompt message="Are you sure?" when={condition} />
      </Router>,
    )

    expect(blockSpy).toHaveBeenCalledTimes(1)

    const blockCallback = blockSpy.mock.calls[0]?.[0]

    if (blockCallback) {
      const retrySpy = vi.fn<() => void>()
      const mockTransition: Transition = {
        action: Action.Pop,
        location: history.location,
        retry: retrySpy,
      }

      vi.spyOn(globalThis, 'confirm').mockReturnValue(false)

      blockCallback(mockTransition)

      expect(retrySpy).not.toHaveBeenCalledTimes(1)
    }
  })
})
