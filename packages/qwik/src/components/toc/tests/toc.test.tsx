import { ssrRenderToDom } from '@qwik.dev/core/testing'
import { describe, expect, it } from 'vitest'
import { Toc } from '../index.ts'
import { ComponentUnderTest, items } from './basic.tsx'

const link = (document: Document, value: string) => document.querySelector(`[data-part="link"][data-value="${value}"]`)

describe('Toc', () => {
  it('renders all parts', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

    expect(document.querySelector('[data-part="root"]')?.tagName.toLowerCase()).toBe('div')
    expect(document.querySelector('article')).toBeTruthy()
    expect(document.querySelector('[data-part="title"]')?.tagName.toLowerCase()).toBe('h2')
    expect(document.querySelector('[data-part="list"]')?.tagName.toLowerCase()).toBe('ul')
    expect(document.querySelectorAll('[data-part="item"]').length).toBe(5)
    expect(document.querySelectorAll('[data-part="link"]').length).toBe(5)
    expect(document.querySelector('[data-testid="indicator"]')?.getAttribute('data-part')).toBe('indicator')
  })

  it('renders the nav landmark labelled by the title with its own id', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

    const nav = document.querySelector('nav')
    const title = document.querySelector('[data-part="title"]')
    const root = document.querySelector('[data-part="root"]')
    expect(nav?.getAttribute('data-part')).toBe('nav')
    expect(nav?.id).toBeTruthy()
    expect(nav?.id).not.toBe(root?.id)
    expect(nav?.getAttribute('aria-labelledby')).toBe(title?.id)
    expect(root?.hasAttribute('aria-labelledby')).toBe(false)
  })

  it('renders hrefs on the links', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

    expect(link(document, 'usage')?.getAttribute('href')).toBe('#usage')
    expect(link(document, 'api-reference')?.getAttribute('href')).toBe('#api-reference')
    expect(link(document, 'usage')?.textContent).toBe('usage')
  })

  it('marks links from defaultActiveIds', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest defaultActiveIds={['introduction', 'usage']} />, {
      qwikLoader: true,
    })

    expect(link(document, 'introduction')?.hasAttribute('data-active')).toBe(true)
    expect(link(document, 'usage')?.hasAttribute('data-active')).toBe(true)
    expect(link(document, 'installation')?.hasAttribute('data-active')).toBe(false)
  })

  it('reflects controlled activeIds', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest activeIds={['installation']} />, {
      qwikLoader: true,
    })

    expect(link(document, 'installation')?.hasAttribute('data-active')).toBe(true)
    expect(link(document, 'introduction')?.hasAttribute('data-active')).toBe(false)
  })

  it('forwards the nav placement', async () => {
    const { document } = await ssrRenderToDom(
      <Toc.Root items={items}>
        <Toc.Nav placement="left" />
      </Toc.Root>,
      { qwikLoader: true },
    )
    expect(document.querySelector('nav')?.getAttribute('data-placement')).toBe('left')
  })
})
