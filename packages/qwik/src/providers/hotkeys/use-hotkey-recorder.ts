import {
  type HotkeyRecorder,
  type HotkeyRecorderOptions,
  type RecordedHotkey,
  createHotkeyRecorder,
} from '@zag-js/hotkeys'
import { $, type QRL, type ReadonlySignal, useId, useSignal, useVisibleTask$ } from '@qwik.dev/core'

export interface UseHotkeyRecorderProps extends Omit<HotkeyRecorderOptions, 'target' | 'onRecord' | 'onCancel' | 'onClear'> {
  /**
   * Called when a hotkey is successfully recorded. A plain function is not serializable, so
   * it only works when the component renders on the client. Prefer `onRecord$`.
   */
  onRecord?: ((hotkey: RecordedHotkey) => void) | undefined
  /** QRL variant of `onRecord`. */
  onRecord$?: QRL<(hotkey: RecordedHotkey) => unknown> | undefined
  /** Called when recording is cancelled (via Escape). */
  onCancel?: (() => void) | undefined
  /** QRL variant of `onCancel`. */
  onCancel$?: QRL<() => unknown> | undefined
  /** Called when the recorded hotkey is cleared (via Backspace/Delete). */
  onClear?: (() => void) | undefined
  /** QRL variant of `onClear`. */
  onClear$?: QRL<() => unknown> | undefined
}

export interface UseHotkeyRecorderReturn {
  /**
   * Whether the recorder is currently listening for key events.
   */
  recording: ReadonlySignal<boolean>
  /**
   * The hotkey recorded so far, or `null` if nothing has been recorded.
   */
  value: ReadonlySignal<RecordedHotkey | null>
  /**
   * Start listening for key events.
   */
  start: QRL<() => void>
  /**
   * Stop listening and finalize the recorded hotkey.
   */
  stop: QRL<() => void>
  /**
   * Stop listening and discard the recorded hotkey.
   */
  cancel: QRL<() => void>
  /**
   * Clear the recorded hotkey.
   */
  clear: QRL<() => void>
}

const recorders = new Map<string, HotkeyRecorder>()

export const useHotkeyRecorder = (props: UseHotkeyRecorderProps = {}): UseHotkeyRecorderReturn => {
  const id = useId()
  const recording = useSignal(false)
  const value = useSignal<RecordedHotkey | null>(null)
  const { formatOptions, sequenceTimeoutMs, onRecord, onRecord$, onCancel, onCancel$, onClear, onClear$ } = props

  // biome-ignore lint/correctness/noQwikUseVisibleTask: the recorder listens to DOM key events, which only exist on the client
  useVisibleTask$(
    ({ cleanup }) => {
      const recorder = createHotkeyRecorder()
      recorders.set(id, recorder)
      recorder.init(globalThis.document)
      recorder.setOptions({
        onRecord: (hotkey) => {
          onRecord?.(hotkey)
          void onRecord$?.(hotkey)
        },
        onCancel: () => {
          onCancel?.()
          void onCancel$?.()
        },
        onClear: () => {
          onClear?.()
          void onClear$?.()
        },
        ...(formatOptions && { formatOptions }),
        ...(sequenceTimeoutMs !== undefined && { sequenceTimeoutMs }),
      })

      const sync = () => {
        const state = recorder.getState()
        recording.value = state.recording
        value.value = state.value
      }
      sync()
      const unsubscribe = recorder.subscribe(sync)

      cleanup(() => {
        unsubscribe()
        recorder.destroy()
        recorders.delete(id)
      })
    },
    { strategy: 'document-ready' },
  )

  return {
    recording,
    value,
    start: $(() => void recorders.get(id)?.start()),
    stop: $(() => void recorders.get(id)?.stop()),
    cancel: $(() => void recorders.get(id)?.cancel()),
    clear: $(() => void recorders.get(id)?.clear()),
  }
}
