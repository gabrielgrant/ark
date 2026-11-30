import { ssrRenderToDom } from '@qwik.dev/core/testing'
import { describe, expect, it } from 'vitest'
import { CheckboxTreeFixture, ComponentUnderTest } from './basic.tsx'

describe('TreeView', () => {
  it('renders label, tree, and root nodes with correct initial state', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

    expect(document.querySelector('[data-testid="label"]')?.tagName.toLowerCase()).toBe('h3')
    expect(document.querySelector('[data-testid="tree"]')?.getAttribute('role')).toBe('tree')
    expect(document.querySelector('[data-testid="branch-node_modules"]')).toBeTruthy()
    expect(document.querySelector('[data-testid="item-package.json"]')).toBeTruthy()
  })

  it('renders branches collapsed by default', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

    const branch = document.querySelector('[data-testid="branch-node_modules"]')
    const trigger = document.querySelector('[data-testid="branch-trigger-node_modules"]')
    const content = document.querySelector('[data-testid="branch-content-node_modules"]')

    expect(branch?.getAttribute('aria-expanded')).toBe('false')
    expect(trigger?.getAttribute('data-state')).toBe('closed')
    expect(content?.hasAttribute('hidden')).toBe(true)
  })

  it('reflects controlled expandedValue through SSR', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest expandedValue={['node_modules']} />, {
      qwikLoader: true,
    })

    const branch = document.querySelector('[data-testid="branch-node_modules"]')
    const trigger = document.querySelector('[data-testid="branch-trigger-node_modules"]')
    const content = document.querySelector('[data-testid="branch-content-node_modules"]')

    expect(branch?.getAttribute('aria-expanded')).toBe('true')
    expect(trigger?.getAttribute('data-state')).toBe('open')
    expect(content?.hasAttribute('hidden')).toBe(false)
  })

  it('reflects defaultExpandedValue through SSR', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest defaultExpandedValue={['src']} />, {
      qwikLoader: true,
    })

    expect(document.querySelector('[data-testid="branch-src"]')?.getAttribute('aria-expanded')).toBe('true')
  })

  it('reflects controlled selectedValue through SSR', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest selectedValue={['package.json']} />, {
      qwikLoader: true,
    })

    expect(document.querySelector('[data-testid="item-package.json"]')?.getAttribute('aria-selected')).toBe('true')
  })

  it('does not render collapsed branch content markup with lazyMount', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest lazyMount />, { qwikLoader: true })
    expect(document.querySelector('[data-testid="branch-content-node_modules"]')).toBeFalsy()
  })

  it('renders node checkboxes with the unchecked fallback and a hidden rename input', async () => {
    const { document } = await ssrRenderToDom(<CheckboxTreeFixture />, { qwikLoader: true })

    const checkbox = document.querySelector('[data-testid="checkbox-package.json"]')
    expect(checkbox?.getAttribute('role')).toBe('checkbox')
    expect(checkbox?.getAttribute('aria-checked')).toBe('false')
    expect(checkbox?.getAttribute('data-state')).toBe('unchecked')
    expect(document.querySelector('[data-testid="fallback-package.json"]')).toBeTruthy()
    expect(document.querySelector('[data-testid="indeterminate-package.json"]')).toBeFalsy()
    expect(document.querySelector('[data-testid="checked-package.json"]')?.parentElement?.hasAttribute('hidden')).toBe(
      true,
    )

    const rename = document.querySelector('[data-testid="rename-package.json"]')
    expect(rename?.tagName.toLowerCase()).toBe('input')
    expect(rename?.hasAttribute('hidden')).toBe(true)
  })

  it('reflects a checked value in the checkbox indicator (checked, indeterminate, fallback)', async () => {
    const { document } = await ssrRenderToDom(<CheckboxTreeFixture defaultCheckedValue={['src/index.ts']} />, {
      qwikLoader: true,
    })

    expect(document.querySelector('[data-testid="checkbox-src/index.ts"]')?.getAttribute('aria-checked')).toBe('true')
    expect(document.querySelector('[data-testid="checked-src/index.ts"]')?.parentElement?.hasAttribute('hidden')).toBe(
      false,
    )
    expect(document.querySelector('[data-testid="fallback-src/index.ts"]')).toBeFalsy()

    // the parent branch has its only child checked -> fully checked; node_modules has none
    expect(document.querySelector('[data-testid="checkbox-src"]')?.getAttribute('aria-checked')).toBe('true')
    expect(document.querySelector('[data-testid="fallback-node_modules"]')).toBeTruthy()
  })

  it('shows the indeterminate content for a partially checked branch', async () => {
    const { document } = await ssrRenderToDom(
      <CheckboxTreeFixture defaultCheckedValue={['node_modules/zag-js']} />,
      { qwikLoader: true },
    )

    expect(document.querySelector('[data-testid="checkbox-node_modules"]')?.getAttribute('aria-checked')).toBe('mixed')
    expect(document.querySelector('[data-testid="indeterminate-node_modules"]')).toBeTruthy()
    expect(document.querySelector('[data-testid="fallback-node_modules"]')).toBeFalsy()
  })
})
