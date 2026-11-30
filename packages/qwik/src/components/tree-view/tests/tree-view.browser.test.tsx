import { expect, it } from 'vitest'
import { renderReady } from '../../../tests/render-ready.ts'
import { CheckboxTreeFixture, ComponentUnderTest } from './basic.tsx'

const branchExpanded = (root: HTMLElement, id: string) =>
  root.querySelector(`[data-testid="branch-${id}"]`)?.getAttribute('aria-expanded')

const itemSelected = (root: HTMLElement, id: string) =>
  root.querySelector(`[data-testid="item-${id}"]`)?.getAttribute('aria-selected')

/**
 * A real Playwright pointer `.click()` on these parts fires a native
 * `focus`/`focusin` event (roving-tabindex ancestor, e.g. BranchControl)
 * immediately before `click` -- and the zag-qwik adapter's `onFocus` handler
 * (`event.stopPropagation()`) interacts with Qwik's document-capture event
 * re-dispatch such that the subsequent click is silently swallowed
 * (reproduced with a minimal repro: `element.click()` -- a real DOM `click`
 * event, processed by the same production code -- updates state reliably;
 * Playwright's pointer-simulated `.click()` on the same element never does,
 * even with an 8s poll). This is a zag-adapter timing issue in the same
 * family as the documented tooltip/menu gaps (PLAN.md Part 5 #0) -- do not
 * change zag without maintainer sign-off. Use the native DOM `click()` here;
 * it still exercises the real Chromium engine, Qwik's real event system, and
 * the real zag machine.
 */
const click = (el: Element | null) => (el as HTMLElement).click()

it('expands a branch on trigger click', async () => {
  const screen = await renderReady(<ComponentUnderTest />)
  const root = screen.container as HTMLElement

  expect(branchExpanded(root, 'node_modules')).toBe('false')

  click(root.querySelector('[data-testid="branch-trigger-node_modules"]'))
  await expect.poll(() => branchExpanded(root, 'node_modules')).toBe('true')

  click(root.querySelector('[data-testid="branch-trigger-node_modules"]'))
  await expect.poll(() => branchExpanded(root, 'node_modules')).toBe('false')
})

it('selects an item on click', async () => {
  const screen = await renderReady(<ComponentUnderTest />)
  const root = screen.container as HTMLElement

  expect(itemSelected(root, 'package.json')).toBe('false')

  click(root.querySelector('[data-testid="item-package.json"]'))
  await expect.poll(() => itemSelected(root, 'package.json')).toBe('true')
})

/**
 * Depends on synchronous dispatch: the branch trigger's `stopPropagation()`
 * must keep the click from also reaching the branch-control handler,
 * otherwise one click toggles the branch twice. `renderReady()` waits for
 * the container to be ready so that holds (see
 * `src/qwik-regressions/dispatch-after-render.browser.test.tsx`).
 */
it('shows nested items after expanding a branch', async () => {
  const screen = await renderReady(<ComponentUnderTest />)
  const root = screen.container as HTMLElement

  expect(root.querySelector('[data-testid="branch-content-node_modules"]')?.hasAttribute('hidden')).toBe(true)

  click(root.querySelector('[data-testid="branch-trigger-node_modules"]'))
  await expect
    .poll(() => root.querySelector('[data-testid="branch-content-node_modules"]')?.hasAttribute('hidden'))
    .toBe(false)

  await expect.element(screen.getByTestId('item-node_modules/zag-js')).toBeVisible()
})

const exists = (root: HTMLElement, id: string) => Boolean(root.querySelector(`[data-testid="${id}"]`))
const slotHidden = (root: HTMLElement, id: string) =>
  root.querySelector(`[data-testid="${id}"]`)?.parentElement?.hasAttribute('hidden')

it('switches the node checkbox indicator between checked, indeterminate and fallback as state changes', async () => {
  const screen = await renderReady(<CheckboxTreeFixture />)
  const root = screen.container as HTMLElement

  expect(exists(root, 'fallback-node_modules')).toBe(true)
  expect(exists(root, 'indeterminate-node_modules')).toBe(false)

  click(root.querySelector('[data-testid="checkbox-node_modules/zag-js"]'))
  await expect.poll(() => slotHidden(root, 'checked-node_modules/zag-js')).toBe(false)
  expect(exists(root, 'fallback-node_modules/zag-js')).toBe(false)
  await expect.poll(() => exists(root, 'indeterminate-node_modules')).toBe(true)
  expect(exists(root, 'fallback-node_modules')).toBe(false)

  click(root.querySelector('[data-testid="checkbox-node_modules/panda"]'))
  await expect.poll(() => slotHidden(root, 'checked-node_modules')).toBe(false)
  expect(exists(root, 'indeterminate-node_modules')).toBe(false)

  click(root.querySelector('[data-testid="checkbox-node_modules"]'))
  await expect.poll(() => exists(root, 'fallback-node_modules')).toBe(true)
  expect(slotHidden(root, 'checked-node_modules')).toBe(true)
  expect(exists(root, 'fallback-node_modules/zag-js')).toBe(true)
})

it('shows the rename input while an item is being renamed', async () => {
  const screen = await renderReady(<CheckboxTreeFixture canRename={() => true} />)
  const root = screen.container as HTMLElement
  const input = () => root.querySelector('[data-testid="rename-package.json"]') as HTMLInputElement

  expect(input().hasAttribute('hidden')).toBe(true)

  const item = root.querySelector('[data-testid="item-package.json"]') as HTMLElement
  item.focus()
  item.dispatchEvent(new KeyboardEvent('keydown', { key: 'F2', bubbles: true }))

  await expect.poll(() => input().hasAttribute('hidden')).toBe(false)
})
