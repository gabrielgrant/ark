import { afterEach, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-qwik'
import { getDefaultHotkeyStore } from '../use-hotkey-store.ts'
import { HotkeyFixture, KeyStateFixture, MultipleFixture, RecorderFixture, UnmountFixture } from './basic.tsx'

const store = getDefaultHotkeyStore()
const ready = (count: number) => expect.poll(() => store.getState().commands.size).toBeGreaterThanOrEqual(count)

afterEach(() => {
  for (const id of Array.from(store.getState().commands.keys())) store.unregister(id)
})

const text = (root: HTMLElement, id: string) => root.querySelector(`[data-testid="${id}"]`)?.textContent ?? ''

it('runs the QRL action when the hotkey is pressed', async () => {
  const screen = await render(<HotkeyFixture />)
  const root = screen.container as HTMLElement

  await ready(2)
  await expect.poll(() => text(root, 'count')).toBe('0')
  await userEvent.keyboard('{Control>}k{/Control}')
  await expect.poll(() => text(root, 'count')).toBe('1')
  await userEvent.keyboard('{Control>}k{/Control}')
  await expect.poll(() => text(root, 'count')).toBe('2')
})

it('formats the hotkey for the current platform', async () => {
  const screen = await render(<HotkeyFixture />)
  const root = screen.container as HTMLElement

  await expect.poll(() => text(root, 'formatted')).toMatch(/K/)
})

it('respects a signal-valued enabled option', async () => {
  const screen = await render(<HotkeyFixture />)
  const root = screen.container as HTMLElement

  await ready(2)
  await userEvent.keyboard('{Control>}e{/Control}')
  await expect.poll(() => text(root, 'count')).toBe('100')

  await screen.getByTestId('toggle-enabled').click()
  await userEvent.keyboard('{Control>}e{/Control}')
  await userEvent.keyboard('{Control>}k{/Control}')
  await expect.poll(() => text(root, 'count')).toBe('101')

  await screen.getByTestId('toggle-enabled').click()
  await userEvent.keyboard('{Control>}e{/Control}')
  await expect.poll(() => text(root, 'count')).toBe('201')
})

it('stops firing after the component unmounts', async () => {
  const screen = await render(<UnmountFixture />)
  const root = screen.container as HTMLElement

  await ready(1)
  await userEvent.keyboard('{Control>}j{/Control}')
  await expect.poll(() => text(root, 'hits')).toBe('1')

  await screen.getByTestId('toggle-child').click()
  await expect.poll(() => root.querySelector('[data-testid="child"]')).toBeNull()

  await userEvent.keyboard('{Control>}j{/Control}')
  await new Promise((resolve) => setTimeout(resolve, 150))
  expect(text(root, 'hits')).toBe('1')
})

it('registers several commands and lists them', async () => {
  const screen = await render(<MultipleFixture />)
  const root = screen.container as HTMLElement

  await ready(2)
  await expect.poll(() => text(root, 'labels')).toContain('First,Second')
  await userEvent.keyboard('{Control>}1{/Control}')
  await userEvent.keyboard('{Control>}2{/Control}')
  await expect.poll(() => text(root, 'log')).toBe('ab')
})

it('tracks pressed keys', async () => {
  const screen = await render(<KeyStateFixture />)
  const root = screen.container as HTMLElement

  await userEvent.keyboard('{Shift>}')
  await expect.poll(() => text(root, 'shift')).toBe('true')
  await expect.poll(() => text(root, 'pressed').toLowerCase()).toContain('shift')

  await userEvent.keyboard('{/Shift}')
  await expect.poll(() => text(root, 'shift')).toBe('false')
  await expect.poll(() => text(root, 'pressed')).toBe('')
})

it('records a hotkey', async () => {
  const screen = await render(<RecorderFixture />)
  const root = screen.container as HTMLElement

  await screen.getByTestId('start').click()
  await expect.poll(() => text(root, 'recording')).toBe('true')

  await userEvent.keyboard('{Control>}g{/Control}')
  await expect.poll(() => text(root, 'value').toLowerCase()).toContain('g')
  await expect.poll(() => text(root, 'recording')).toBe('false')
  await expect.poll(() => text(root, 'recorded').toLowerCase()).toContain('g')
})
