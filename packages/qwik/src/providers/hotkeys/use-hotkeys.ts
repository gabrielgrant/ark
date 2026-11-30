import type { CommandDefinition, HotkeyAction, HotkeyOptions, HotkeyStore } from '@zag-js/hotkeys'
import { warn } from '@zag-js/utils'
import { type QRL, type ReadonlySignal, isSignal, useId, useVisibleTask$, noSerialize } from '@qwik.dev/core'
import {
  type UseHotkeyStoreProps,
  initHotkeyStore,
  resolveHotkeyStore,
  useHotkeyStore,
} from './use-hotkey-store.ts'

export interface UseHotkeysCommand extends Omit<CommandDefinition, 'id' | 'action' | 'enabled'> {
  /**
   * Identifies the command. One is generated when omitted, which is enough unless something
   * else needs to address this command by name.
   */
  id?: string | undefined
  /**
   * The action to run when the hotkey is triggered.
   *
   * A plain function is not serializable, so it only works when the component renders on the
   * client. Prefer `action$`.
   */
  action?: HotkeyAction | undefined
  /**
   * QRL variant of `action`, safe for server-rendered components. It runs asynchronously, so
   * it cannot call `preventDefault` itself: set `options.preventDefault` instead (on by
   * default).
   */
  action$?: QRL<(event: KeyboardEvent) => unknown> | undefined
  /**
   * Whether the command is enabled. Pass a signal to toggle it while mounted.
   */
  enabled?: boolean | ReadonlySignal<boolean> | undefined
}

export interface UseHotkeysProps extends UseHotkeyStoreProps {
  /**
   * The commands to register. Pass a signal to change the set while mounted.
   */
  commands: UseHotkeysCommand[] | ReadonlySignal<UseHotkeysCommand[]>
  /**
   * Prefix for the ids generated for commands that do not set their own. One is generated
   * when omitted.
   */
  id?: string | undefined
}

const warnOnForeignId = (store: HotkeyStore, id: string) => {
  warn(
    store.getState().commands.has(id),
    `[ark-ui/hotkeys] Command id "${id}" is already registered on this store by another component, so the earlier command will stop firing. Use a unique id, omit it to have one generated, or register on a separate store.`,
  )
}

export const registerHotkeyCommands = (
  store: HotkeyStore,
  commands: UseHotkeysCommand[],
  instanceId: string,
): (() => void) => {
  const ids: string[] = []

  commands.forEach((command, index) => {
    const id = command.id ?? `${instanceId}:${index}`
    const { action, action$, enabled, options, ...rest } = command
    warnOnForeignId(store, id)

    store.register({
      ...rest,
      id,
      options: options as HotkeyOptions | undefined,
      action: (event) => {
        action?.(event)
        void action$?.(event)
      },
      enabled: () => {
        if (enabled === undefined) return true
        return isSignal(enabled) ? Boolean(enabled.value) : (enabled as boolean)
      },
    })
    ids.push(id)
  })

  return () => {
    for (const id of ids) store.unregister(id)
  }
}

export const useHotkeys = (props: UseHotkeysProps) => {
  useHotkeyStore(props)
  const generatedId = useId()
  const instanceId = props.id ?? generatedId
  const hasCustom = props.store !== undefined
  const custom = noSerialize(props.store)
  const commands = props.commands

  // biome-ignore lint/correctness/noQwikUseVisibleTask: registering hotkeys attaches DOM key listeners, which only exist on the client
  useVisibleTask$(
    ({ track, cleanup }) => {
      const store = resolveHotkeyStore(custom, hasCustom)
      if (!store) return
      initHotkeyStore(store)

      const current = isSignal(commands) ? track(() => (commands as ReadonlySignal<UseHotkeysCommand[]>).value) : commands
      cleanup(registerHotkeyCommands(store, current as UseHotkeysCommand[], instanceId))
    },
    { strategy: 'document-ready' },
  )
}
