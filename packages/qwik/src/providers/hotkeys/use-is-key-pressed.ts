import { type ReadonlySignal, noSerialize, useSignal, useVisibleTask$ } from '@qwik.dev/core'
import { bindKeyState } from './key-state.ts'
import {
  type UseHotkeyStoreProps,
  initHotkeyStore,
  resolveHotkeyStore,
  useHotkeyStore,
} from './use-hotkey-store.ts'

export interface UseIsKeyPressedProps extends UseHotkeyStoreProps {
  /**
   * The key or combination to watch.
   */
  hotkey: string
}

export const useIsKeyPressed = (props: UseIsKeyPressedProps): ReadonlySignal<boolean> => {
  useHotkeyStore(props)
  const pressed = useSignal(false)
  const hotkey = props.hotkey
  const hasCustom = props.store !== undefined
  const custom = noSerialize(props.store)

  // biome-ignore lint/correctness/noQwikUseVisibleTask: key state comes from DOM key listeners, which only exist on the client
  useVisibleTask$(
    ({ cleanup }) => {
      const store = resolveHotkeyStore(custom, hasCustom)
      if (!store) return
      initHotkeyStore(store)
      cleanup(bindKeyState(store, 'key', hotkey, pressed))
    },
    { strategy: 'document-ready' },
  )

  return pressed
}
