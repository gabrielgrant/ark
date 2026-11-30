import { userEvent } from '@vitest/browser/context'
import { expect, it } from 'vitest'
import { render } from 'vitest-browser-qwik'
import { FilterableCombobox } from './basic.tsx'

it('typing into the input filters the rendered items', async () => {
  const screen = await render(<FilterableCombobox />)
  const root = screen.container as HTMLElement

  await screen.getByTestId('input').click()
  await userEvent.keyboard('mang')

  await expect.poll(() => root.querySelector('[data-testid="item-mango"]')).toBeTruthy()
  await expect.poll(() => root.querySelector('[data-testid="item-apple"]')).toBeFalsy()
  await expect.poll(() => root.querySelector('[data-testid="item-banana"]')).toBeFalsy()
  await expect.poll(() => root.querySelector('[data-testid="item-orange"]')).toBeFalsy()
})

it('renders Combobox.Empty only when the filtered collection has no items', async () => {
  const screen = await render(<FilterableCombobox />)
  const root = screen.container as HTMLElement

  await screen.getByTestId('input').click()
  await userEvent.keyboard('mang')
  await expect.poll(() => root.querySelector('[data-testid="item-mango"]')).toBeTruthy()
  expect(root.querySelector('[data-testid="empty"]')).toBeFalsy()

  await userEvent.keyboard('zzz')
  await expect.poll(() => root.querySelector('[data-testid="empty"]')).toBeTruthy()
  expect(root.querySelector('[data-testid="empty"]')?.getAttribute('role')).toBe('presentation')
})
