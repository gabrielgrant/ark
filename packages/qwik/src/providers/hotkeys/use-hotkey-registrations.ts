import type { HotkeyCommand } from '@zag-js/hotkeys'
import { type ReadonlySignal, noSerialize, useSignal, useVisibleTask$ } from '@qwik.dev/core'
import { bindKeyState } from './key-state.ts'
import {
  type UseHotkeyStoreProps,
  initHotkeyStore,
  resolveHotkeyStore,
  useHotkeyStore,
} from './use-hotkey-store.ts'

export const useHotkeyRegistrations = (props: UseHotkeyStoreProps = {}): ReadonlySignal<HotkeyCommand[]> => {
  useHotkeyStore(props)
  const registrations = useSignal<HotkeyCommand[]>([])
  const hasCustom = props.store !== undefined
  const custom = noSerialize(props.store)

  // biome-ignore lint/correctness/noQwikUseVisibleTask: registrations live in a store that only exists on the client
  useVisibleTask$(
    ({ cleanup }) => {
      const store = resolveHotkeyStore(custom, hasCustom)
      if (!store) return
      initHotkeyStore(store)
      cleanup(bindKeyState(store, 'registrations', '', registrations))
    },
    { strategy: 'document-ready' },
  )

  return registrations
}
