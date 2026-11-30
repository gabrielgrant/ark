import { type HotkeyStore, createHotkeyStore } from '@zag-js/hotkeys'
import { noSerialize, useVisibleTask$ } from '@qwik.dev/core'

export interface UseHotkeyStoreProps {
  /**
   * The store to read from and register on. Defaults to a store shared by every hook that
   * does not name one.
   *
   * Keep it stable: build it outside the component. A store is not serializable, so a custom
   * store is only honored when the component renders on the client; after a server render and
   * resume the hooks skip it instead of silently falling back to the shared store.
   */
  store?: HotkeyStore | undefined
}

let defaultHotkeyStore: HotkeyStore | undefined

export const getDefaultHotkeyStore = (): HotkeyStore => {
  defaultHotkeyStore ??= createHotkeyStore()
  return defaultHotkeyStore
}

const initialized = new WeakSet<HotkeyStore>()

export const initHotkeyStore = (store: HotkeyStore) => {
  if (initialized.has(store)) return
  initialized.add(store)
  store.init({ target: globalThis.document })
}

export const resolveHotkeyStore = (custom: HotkeyStore | undefined, hasCustom: boolean): HotkeyStore | undefined => {
  if (custom) return custom
  return hasCustom ? undefined : getDefaultHotkeyStore()
}

export const useHotkeyStore = (props: UseHotkeyStoreProps = {}): HotkeyStore => {
  const hasCustom = props.store !== undefined
  const custom = noSerialize(props.store)

  // biome-ignore lint/correctness/noQwikUseVisibleTask: the store attaches DOM key listeners, which only exist on the client
  useVisibleTask$(
    () => {
      const store = resolveHotkeyStore(custom, hasCustom)
      if (store) initHotkeyStore(store)
    },
    { strategy: 'document-ready' },
  )

  return props.store ?? getDefaultHotkeyStore()
}
