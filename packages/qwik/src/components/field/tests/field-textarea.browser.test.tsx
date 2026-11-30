import { userEvent } from '@vitest/browser/context'
import { expect, it } from 'vitest'
import { render } from 'vitest-browser-qwik'
import { AutoresizeFixture } from './basic.tsx'

const height = (screen: { container: Element }) =>
  ((screen.container as HTMLElement).querySelector('[data-testid="textarea"]') as HTMLElement).getBoundingClientRect()
    .height

it('grows the textarea with its content when autoresize is set', async () => {
  const screen = await render(<AutoresizeFixture autoresize />)
  const initial = height(screen)

  await screen.getByTestId('textarea').click()
  await userEvent.keyboard('one{Enter}two{Enter}three{Enter}four')

  await expect.poll(() => height(screen)).toBeGreaterThan(initial)
})

it('does not resize the textarea without autoresize', async () => {
  const screen = await render(<AutoresizeFixture />)
  const initial = height(screen)

  await screen.getByTestId('textarea').click()
  await userEvent.keyboard('one{Enter}two{Enter}three{Enter}four')
  await new Promise((resolve) => setTimeout(resolve, 200))

  expect(height(screen)).toBe(initial)
})
