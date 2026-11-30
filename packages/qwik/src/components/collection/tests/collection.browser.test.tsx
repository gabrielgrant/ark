import { expect, it } from 'vitest'
import { render } from 'vitest-browser-qwik'
import { AsyncFixture, ListFixture, SelectionFixture } from './basic.tsx'

const text = (root: HTMLElement, id: string) => root.querySelector(`[data-testid="${id}"]`)?.textContent ?? ''

it('filters, appends, removes and resets items through the QRL mutators', async () => {
  const screen = await render(<ListFixture />)
  const root = screen.container as HTMLElement

  expect(text(root, 'items')).toBe('React,Solid,Vue')

  await screen.getByTestId('filter').click()
  await expect.poll(() => text(root, 'items')).toBe('Solid')

  await screen.getByTestId('reset').click()
  await expect.poll(() => text(root, 'items')).toBe('React,Solid,Vue')

  await screen.getByTestId('append').click()
  await expect.poll(() => text(root, 'items')).toBe('React,Solid,Vue,Svelte')

  await screen.getByTestId('remove').click()
  await expect.poll(() => text(root, 'items')).toBe('React,Vue,Svelte')

  await screen.getByTestId('reorder').click()
  await expect.poll(() => text(root, 'items')).toBe('Vue,React,Svelte')

  await screen.getByTestId('reset').click()
  await expect.poll(() => text(root, 'items')).toBe('React,Solid,Vue')
})

it('supports function collection options when rendered on the client', async () => {
  const screen = await render(<ListFixture custom />)
  const root = screen.container as HTMLElement

  await screen.getByTestId('append').click()
  await expect.poll(() => text(root, 'items')).toBe('React,Solid,Vue,Svelte')
  await screen.getByTestId('remove').click()
  await expect.poll(() => text(root, 'items')).toBe('React,Vue,Svelte')
})

it('loads items through a load$ QRL and reloads on filter change', async () => {
  const screen = await render(<AsyncFixture />)
  const root = screen.container as HTMLElement

  await expect.poll(() => text(root, 'names')).toBe('one,two')
  await expect.poll(() => text(root, 'loading')).toBe('false')

  await screen.getByTestId('filter').click()
  await expect.poll(() => text(root, 'names')).toBe('onex,twox')
})

it('toggles and clears the selection through the QRL actions', async () => {
  const screen = await render(<SelectionFixture />)
  const root = screen.container as HTMLElement

  await screen.getByTestId('toggle-react').click()
  await expect.poll(() => text(root, 'selected')).toBe('react')
  await screen.getByTestId('toggle-vue').click()
  await expect.poll(() => text(root, 'selected')).toBe('react,vue')
  await screen.getByTestId('toggle-react').click()
  await expect.poll(() => text(root, 'selected')).toBe('vue')
  await screen.getByTestId('clear').click()
  await expect.poll(() => text(root, 'selected')).toBe('')
})
