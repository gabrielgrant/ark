import { beforeEach, expect, it } from 'vitest'
import { render } from 'vitest-browser-qwik'
import { ScrollFixture } from './basic.tsx'

const active = (root: HTMLElement) =>
  Array.from(root.querySelectorAll('[data-part="link"][data-active]')).map((el) => el.getAttribute('data-value'))

const scrollToHeading = (id: string) => {
  const el = document.getElementById(id) as HTMLElement
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 10, behavior: 'instant' })
}

beforeEach(() => {
  window.scrollTo({ top: 0, behavior: 'instant' })
})

it('activates the first heading in view and follows the page scroll', async () => {
  const screen = await render(<ScrollFixture />)
  const root = screen.container as HTMLElement

  await expect.poll(() => active(root)).toEqual(['introduction'])

  scrollToHeading('installation')
  await expect.poll(() => active(root)).toEqual(['installation'])

  scrollToHeading('api-reference')
  await expect.poll(() => active(root)).toEqual(['api-reference'])

  scrollToHeading('getting-started')
  await expect.poll(() => active(root)).toEqual(['getting-started'])
})

it('calls onActiveChange$ when the active heading changes', async () => {
  const screen = await render(<ScrollFixture />)
  const root = screen.container as HTMLElement
  const changes = () => root.querySelector('[data-testid="changes"]')?.textContent ?? ''

  await expect.poll(changes).toContain('introduction')
  scrollToHeading('usage')
  await expect.poll(changes).toContain('usage')
})

it('activates a link and scrolls to its heading when clicked', async () => {
  const screen = await render(<ScrollFixture />)
  const root = screen.container as HTMLElement

  await screen.getByTestId('link-installation').click()
  await expect.poll(() => active(root)).toEqual(['installation'])
  await expect.poll(() => Math.round((document.getElementById('installation') as HTMLElement).getBoundingClientRect().top)).toBeLessThan(200)
})

it('marks every visible heading active with multiple', async () => {
  const screen = await render(<ScrollFixture multiple />)
  const root = screen.container as HTMLElement

  scrollToHeading('installation')
  await expect.poll(() => active(root)).toContain('installation')
})
