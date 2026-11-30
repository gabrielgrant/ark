import { ssrRenderToDom } from '@qwik.dev/core/testing'
import { expect, it } from 'vitest'
import { ComponentUnderTest } from './basic.tsx'

it('renders neutral defaults on the server', async () => {
  const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

  expect(document.querySelector('[data-testid="modality"]')?.textContent).toBe('none')
  expect(document.querySelector('[data-testid="button"]')?.hasAttribute('data-focus-visible')).toBe(false)
})
