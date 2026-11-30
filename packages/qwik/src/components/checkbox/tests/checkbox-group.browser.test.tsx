import { $, component$, useSignal } from '@qwik.dev/core'
import { expect, it } from 'vitest'
import { render } from 'vitest-browser-qwik'
import { GroupFixture } from './basic.tsx'
import { Checkbox } from '../index.ts'

const Controlled = component$(() => {
  const value = useSignal<string[]>(['apple'])
  return (
    <>
      <output data-testid="value">{value.value.join(',')}</output>
      <GroupFixture value={value.value} onValueChange$={$((next: string[]) => {
          value.value = next
        })} />
    </>
  )
})

const state = (root: HTMLElement, fruit: string) =>
  root.querySelector(`[data-testid="root-${fruit}"]`)?.getAttribute('data-state')

it('toggles items and reports the value (uncontrolled)', async () => {
  const calls: string[][] = []
  const screen = await render(
    <GroupFixture
      onValueChange$={$((value: string[]) => {
        calls.push(value)
      })}
    />,
  )
  const root = screen.container as HTMLElement

  await screen.getByText('apple').click()
  await expect.poll(() => state(root, 'apple')).toBe('checked')
  await screen.getByText('cherry').click()
  await expect.poll(() => state(root, 'cherry')).toBe('checked')
  await screen.getByText('apple').click()
  await expect.poll(() => state(root, 'apple')).toBe('unchecked')

  expect(calls).toEqual([['apple'], ['apple', 'cherry'], ['cherry']])
})

it('follows a controlled value', async () => {
  const screen = await render(<Controlled />)
  const root = screen.container as HTMLElement

  expect(state(root, 'apple')).toBe('checked')
  await screen.getByText('banana').click()
  await expect.poll(() => root.querySelector('[data-testid="value"]')?.textContent).toBe('apple,banana')
  await expect.poll(() => state(root, 'banana')).toBe('checked')
})

it('stops selecting at maxSelectedValues', async () => {
  const screen = await render(<GroupFixture maxSelectedValues={1} />)
  const root = screen.container as HTMLElement

  await screen.getByText('apple').click()
  await expect.poll(() => state(root, 'apple')).toBe('checked')
  await expect
    .poll(() => root.querySelector('[data-testid="root-banana"]')?.hasAttribute('data-disabled'))
    .toBe(true)
  expect(state(root, 'banana')).toBe('unchecked')
})

it('keeps standalone checkboxes working outside a group', async () => {
  const screen = await render(
    <Checkbox.Root data-testid="solo">
      <Checkbox.Label>solo</Checkbox.Label>
      <Checkbox.Control />
      <Checkbox.HiddenInput />
    </Checkbox.Root>,
  )
  await screen.getByText('solo').click()
  await expect.poll(() => (screen.container as HTMLElement).querySelector('[data-testid="solo"]')?.getAttribute('data-state')).toBe('checked')
})
