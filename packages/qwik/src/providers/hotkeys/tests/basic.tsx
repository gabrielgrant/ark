import { $, type Signal, component$, useSignal } from '@qwik.dev/core'
import { useFormatHotkey, useHotkey, useHotkeyRecorder, useHotkeyRegistrations, useHotkeys, useIsKeyPressed, usePressedKeys } from '../index.ts'

export const HotkeyFixture = component$(() => {
  const count = useSignal(0)
  const enabled = useSignal(true)
  const format = useFormatHotkey()

  useHotkey({ hotkey: 'ctrl+k', action$: $(() => count.value++) })
  useHotkey({ hotkey: 'ctrl+e', enabled, action$: $(() => count.value += 100) })

  return (
    <div>
      <output data-testid="count">{count.value}</output>
      <output data-testid="formatted">{format('mod+K')}</output>
      <button type="button" data-testid="toggle-enabled" onClick$={() => (enabled.value = !enabled.value)}>
        toggle
      </button>
    </div>
  )
})

const Child = component$<{ hits: Signal<number> }>((props) => {
  useHotkey({ hotkey: 'ctrl+j', action$: $(() => props.hits.value++) })
  return <span data-testid="child">mounted</span>
})

export const UnmountFixture = component$(() => {
  const show = useSignal(true)
  const hits = useSignal(0)

  return (
    <div>
      <output data-testid="hits">{hits.value}</output>
      <button type="button" data-testid="toggle-child" onClick$={() => (show.value = !show.value)}>
        toggle
      </button>
      {show.value && <Child hits={hits} />}
    </div>
  )
})

export const MultipleFixture = component$(() => {
  const log = useSignal('')

  useHotkeys({
    commands: [
      { hotkey: 'ctrl+1', label: 'First', action$: $(() => (log.value += 'a')) },
      { hotkey: 'ctrl+2', label: 'Second', action$: $(() => (log.value += 'b')) },
    ],
  })
  const registrations = useHotkeyRegistrations()

  return (
    <div>
      <output data-testid="log">{log.value}</output>
      <output data-testid="labels">{registrations.value.map((command) => command.label).join(',')}</output>
    </div>
  )
})

export const KeyStateFixture = component$(() => {
  const pressed = usePressedKeys()
  const shift = useIsKeyPressed({ hotkey: 'shift' })

  return (
    <div>
      <output data-testid="pressed">{pressed.value.join('+')}</output>
      <output data-testid="shift">{String(shift.value)}</output>
    </div>
  )
})

export const RecorderFixture = component$(() => {
  const recorded = useSignal('')
  const recorder = useHotkeyRecorder({ onRecord$: $((hotkey) => (recorded.value = hotkey.value)) })

  return (
    <div>
      <button type="button" data-testid="start" onClick$={() => recorder.start()}>
        start
      </button>
      <output data-testid="recording">{String(recorder.recording.value)}</output>
      <output data-testid="value">{recorder.value.value?.value ?? ''}</output>
      <output data-testid="recorded">{recorded.value}</output>
    </div>
  )
})

export const ComponentUnderTest = HotkeyFixture
