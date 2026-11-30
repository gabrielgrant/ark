import { ssrRenderToDom } from '@qwik.dev/core/testing'
import { describe, expect, it } from 'vitest'
import { HotkeyFixture, KeyStateFixture, MultipleFixture, RecorderFixture, UnmountFixture } from './basic.tsx'

const text = (document: Document, id: string) => document.querySelector(`[data-testid="${id}"]`)?.textContent

describe('hotkeys', () => {
  it('renders components using the hooks on the server', async () => {
    const { document } = await ssrRenderToDom(<HotkeyFixture />, { qwikLoader: true })

    expect(text(document, 'count')).toBe('0')
    expect(text(document, 'formatted')).toBeTruthy()
  })

  it('renders key-state defaults on the server', async () => {
    const { document } = await ssrRenderToDom(<KeyStateFixture />, { qwikLoader: true })

    expect(text(document, 'pressed')).toBe('')
    expect(text(document, 'shift')).toBe('false')
  })

  it('renders registrations and recorder defaults on the server', async () => {
    const multiple = await ssrRenderToDom(<MultipleFixture />, { qwikLoader: true })
    expect(text(multiple.document, 'log')).toBe('')
    expect(text(multiple.document, 'labels')).toBe('')

    const recorder = await ssrRenderToDom(<RecorderFixture />, { qwikLoader: true })
    expect(text(recorder.document, 'recording')).toBe('false')
    expect(text(recorder.document, 'value')).toBe('')
  })

  it.each([
    ['hotkey', HotkeyFixture],
    ['unmount', UnmountFixture],
    ['multiple', MultipleFixture],
    ['key state', KeyStateFixture],
    ['recorder', RecorderFixture],
  ])('resumes the server state of the %s fixture', async (_, Fixture) => {
    const { container, document } = await ssrRenderToDom(<Fixture />, { qwikLoader: true })
    const state = document.querySelector('script[type="qwik/state"]')?.textContent
    const rootCount = state ? JSON.parse(state).length / 2 : 0

    const failures: string[] = []
    for (let id = 0; id < rootCount; id++) {
      try {
        container.$getObjectById$(id)
      } catch (error) {
        failures.push(`root ${id}: ${(error as Error).message}`)
      }
    }
    expect(failures).toEqual([])
  })
})
