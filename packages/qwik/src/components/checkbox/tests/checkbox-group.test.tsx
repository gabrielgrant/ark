import { ssrRenderToDom } from '@qwik.dev/core/testing'
import { describe, expect, it } from 'vitest'
import { GroupFixture } from './basic.tsx'

const state = (document: Document, fruit: string) =>
  document.querySelector(`[data-testid="root-${fruit}"]`)?.getAttribute('data-state')

describe('Checkbox.Group', () => {
  it('renders a group landmark', async () => {
    const { document } = await ssrRenderToDom(<GroupFixture />, { qwikLoader: true })

    const group = document.querySelector('[data-testid="group"]')
    expect(group?.getAttribute('role')).toBe('group')
    expect(group?.getAttribute('data-scope')).toBe('checkbox')
    expect(group?.getAttribute('data-part')).toBe('group')
  })

  it('reflects defaultValue on the items', async () => {
    const { document } = await ssrRenderToDom(<GroupFixture defaultValue={['banana']} />, { qwikLoader: true })

    expect(state(document, 'apple')).toBe('unchecked')
    expect(state(document, 'banana')).toBe('checked')
  })

  it('reflects controlled value on the items', async () => {
    const { document } = await ssrRenderToDom(<GroupFixture value={['apple', 'cherry']} />, { qwikLoader: true })

    expect(state(document, 'apple')).toBe('checked')
    expect(state(document, 'banana')).toBe('unchecked')
    expect(state(document, 'cherry')).toBe('checked')
  })

  it('propagates disabled and name to the items', async () => {
    const { document } = await ssrRenderToDom(<GroupFixture disabled name="fruits" />, { qwikLoader: true })

    expect(document.querySelector('[data-testid="root-apple"]')?.hasAttribute('data-disabled')).toBe(true)
    expect(document.querySelector('[data-testid="input-apple"]')?.getAttribute('name')).toBe('fruits')
  })

  it('disables unchecked items once maxSelectedValues is reached', async () => {
    const { document } = await ssrRenderToDom(<GroupFixture defaultValue={['apple']} maxSelectedValues={1} />, {
      qwikLoader: true,
    })

    expect(document.querySelector('[data-testid="root-apple"]')?.hasAttribute('data-disabled')).toBe(false)
    expect(document.querySelector('[data-testid="root-banana"]')?.hasAttribute('data-disabled')).toBe(true)
  })

  it('resumes the server state', async () => {
    const { container, document } = await ssrRenderToDom(<GroupFixture defaultValue={['apple']} />, {
      qwikLoader: true,
    })
    const stateJson = document.querySelector('script[type="qwik/state"]')?.textContent
    const rootCount = stateJson ? JSON.parse(stateJson).length / 2 : 0
    const failures: string[] = []
    for (let id = 0; id < rootCount; id++) {
      try {
        container.$getObjectById$(id)
      } catch (error) {
        failures.push(`root ${id}: ${(error as Error).message}`)
      }
    }
    expect(failures).toEqual([])
  })
})
