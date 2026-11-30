import { ssrRenderToDom } from '@qwik.dev/core/testing'
import { describe, expect, it } from 'vitest'
import { ComponentUnderTest } from './basic.tsx'

describe('Swap', () => {
  it('renders the off indicator by default', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

    const root = document.querySelector('[data-testid="root"]')
    expect(root?.tagName.toLowerCase()).toBe('span')
    expect(root?.getAttribute('data-scope')).toBe('swap')
    expect(root?.getAttribute('data-part')).toBe('root')
    expect(root?.getAttribute('data-swap')).toBe('off')
    expect(root?.getAttribute('style')).toContain('inline-grid')

    const on = document.querySelector('[data-testid="on"]')
    const off = document.querySelector('[data-testid="off"]')
    expect(on?.getAttribute('data-part')).toBe('indicator')
    expect(on?.getAttribute('data-type')).toBe('on')
    expect(on?.hasAttribute('hidden')).toBe(true)
    expect(off?.getAttribute('data-type')).toBe('off')
    expect(off?.hasAttribute('hidden')).toBe(false)
    expect(on?.getAttribute('style')).toContain('grid-area')
  })

  it('renders the on indicator when swap is set', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest swap />, { qwikLoader: true })

    expect(document.querySelector('[data-testid="root"]')?.getAttribute('data-swap')).toBe('on')
    expect(document.querySelector('[data-testid="on"]')?.hasAttribute('hidden')).toBe(false)
    expect(document.querySelector('[data-testid="off"]')?.hasAttribute('hidden')).toBe(true)
  })

  it('does not render the inactive indicator with lazyMount', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest lazyMount />, { qwikLoader: true })

    expect(document.querySelector('[data-testid="on"]')).toBeFalsy()
    expect(document.querySelector('[data-testid="off"]')).toBeTruthy()
  })
})
