import { describe, expect, it } from 'vitest'
import { randomName } from '..'

describe(randomName, () => {
  it('should return a random name separated by a dash', () => {
    expect(randomName().split('-')).toHaveLength(2)
  })

  it('should be able to customize prefix', () => {
    const name = randomName('prefix')

    expect(name.split('-')[0]).toBe('prefix')
    expect(name.split('-')).toHaveLength(3)
  })

  it('should be able to customize separator', () => {
    expect(randomName('', '/').split('/')).toHaveLength(2)
  })

  it('should be able to customize prefix and separator', () => {
    const name = randomName('prefix', '!')

    expect(name.split('!')[0]).toBe('prefix')
    expect(name.split('!')).toHaveLength(3)
  })

  it('should never have boring-wozniak', { timeout: 10_000 }, () => {
    const names = Array.from({ length: 1_000_000 }, () => randomName())

    expect(names).not.toStrictEqual(expect.arrayContaining([expect.stringMatching('boring-wozniak')]))
  })
})
