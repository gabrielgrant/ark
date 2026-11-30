import { expect, it } from 'vitest'
import { render } from 'vitest-browser-qwik'
import { ToggleFixture } from './basic.tsx'

const q = (root: HTMLElement, id: string) => root.querySelector(`[data-testid="${id}"]`) as HTMLElement | null

it('swaps the visible indicator when the swap prop toggles', async () => {
  const screen = await render(<ToggleFixture />)
  const root = screen.container as HTMLElement

  expect(q(root, 'root')?.getAttribute('data-swap')).toBe('off')
  expect(q(root, 'off')?.hasAttribute('hidden')).toBe(false)
  expect(q(root, 'on')?.hasAttribute('hidden')).toBe(true)

  await screen.getByTestId('toggle').click()
  await expect.poll(() => q(root, 'root')?.getAttribute('data-swap')).toBe('on')
  await expect.poll(() => q(root, 'on')?.hasAttribute('hidden')).toBe(false)
  await expect.poll(() => q(root, 'off')?.hasAttribute('hidden')).toBe(true)

  await screen.getByTestId('toggle').click()
  await expect.poll(() => q(root, 'root')?.getAttribute('data-swap')).toBe('off')
  await expect.poll(() => q(root, 'off')?.hasAttribute('hidden')).toBe(false)
  await expect.poll(() => q(root, 'on')?.hasAttribute('hidden')).toBe(true)
})

it('mounts the on indicator lazily and unmounts the off indicator on exit', async () => {
  const screen = await render(<ToggleFixture lazyMount unmountOnExit />)
  const root = screen.container as HTMLElement

  expect(q(root, 'on')).toBeNull()
  expect(q(root, 'off')).not.toBeNull()

  await screen.getByTestId('toggle').click()
  await expect.poll(() => q(root, 'on')).not.toBeNull()
  await expect.poll(() => q(root, 'off')).toBeNull()

  await screen.getByTestId('toggle').click()
  await expect.poll(() => q(root, 'off')).not.toBeNull()
  await expect.poll(() => q(root, 'on')).toBeNull()
})
