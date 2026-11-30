import { describe, expect, it } from 'vitest'
import { ariaAttr, dataAttr } from './index.ts'

describe('attr utils', () => {
  it('exposes ariaAttr and dataAttr', () => {
    expect(ariaAttr(true)).toBe('true')
    expect(ariaAttr(false)).toBeUndefined()
    expect(dataAttr(true)).toBe('')
    expect(dataAttr(false)).toBeUndefined()
  })
})
