import type { HotkeyCommand, HotkeyStore, HotkeyStoreState } from '@zag-js/hotkeys'
import type { Signal } from '@qwik.dev/core'

export type KeyStateKind = 'pressed' | 'registrations' | 'key'

const getPressedVersion = (state: HotkeyStoreState) => Array.from(state.pressedKeys).join('|')

const getRegistrationsVersion = (state: HotkeyStoreState) =>
  Array.from(state.commands.values(), (command) => `${command.id}:${command.hotkey}:${command.label ?? ''}`).join('|')

const read = (store: HotkeyStore, kind: KeyStateKind, hotkey: string): string[] | HotkeyCommand[] | boolean => {
  if (kind === 'pressed') return Array.from(store.getState().pressedKeys)
  if (kind === 'registrations') return Array.from(store.getState().commands.values())
  return store.isPressed(hotkey)
}

export const bindKeyState = (
  store: HotkeyStore,
  kind: KeyStateKind,
  hotkey: string,
  target: Signal<unknown>,
): (() => void) => {
  const selector = (state: HotkeyStoreState) => {
    if (kind === 'pressed') return getPressedVersion(state)
    if (kind === 'registrations') return getRegistrationsVersion(state)
    return store.isPressed(hotkey)
  }
  target.value = read(store, kind, hotkey)
  return store.subscribe(selector, () => {
    target.value = read(store, kind, hotkey)
  })
}
