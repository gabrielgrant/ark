import type { TriggerProps } from '@zag-js/menu'
import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import type { Assign } from '../../types.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useMenuContext } from './use-menu-context.ts'

const contextTriggerPropKeys = ['value'] as const

const ownKeySet = new Set<string>(contextTriggerPropKeys)

export interface MenuContextTriggerBaseProps extends TriggerProps, PolymorphicProps<'button'> {}
export interface MenuContextTriggerProps extends Assign<HTMLProps<'button'>, MenuContextTriggerBaseProps> {}

export const MenuContextTrigger = component$<MenuContextTriggerProps>((props) => {
  const record = props as unknown as Record<string, unknown>

  const contextTriggerProps: TriggerProps = {}
  for (const key of contextTriggerPropKeys) {
    if (key in record) (contextTriggerProps as Record<string, unknown>)[key] = record[key]
  }

  const api = useMenuContext()

  const rest: Record<string, unknown> = {}
  for (const key in record) {
    if (!ownKeySet.has(key)) rest[key] = record[key]
  }

  const contextTriggerButtonProps = api ? mergeProps(api.getContextTriggerProps(contextTriggerProps), rest) : rest

  return (
    <ark.button {...contextTriggerButtonProps}>
      <Slot />
    </ark.button>
  )
})
