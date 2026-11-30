import { expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-qwik'
import { ComponentUnderTest } from './basic.tsx'

it('tracks keyboard modality and focus visibility', async () => {
  const screen = await render(<ComponentUnderTest />)
  const root = screen.container as HTMLElement
  const button = () => root.querySelector('[data-testid="button"]') as HTMLElement
  const modality = () => root.querySelector('[data-testid="modality"]')?.textContent

  await expect
    .poll(async () => {
      await userEvent.keyboard('{Tab}')
      return modality()
    })
    .toBe('keyboard')
  await expect.poll(() => button().hasAttribute('data-focus-visible')).toBe(true)
})

it('switches to pointer modality on mouse input', async () => {
  const screen = await render(<ComponentUnderTest />)
  const root = screen.container as HTMLElement

  await expect
    .poll(async () => {
      await screen.getByTestId('button').click()
      return root.querySelector('[data-testid="modality"]')?.textContent
    })
    .toBe('pointer')
  expect(root.querySelector('[data-testid="button"]')?.hasAttribute('data-focus-visible')).toBe(false)
})
