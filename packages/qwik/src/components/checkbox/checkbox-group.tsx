import { type QRL, Slot, component$ } from '@qwik.dev/core'
import type { Assign } from '../../types.ts'
import { useApiStore } from '../../utils/use-api-store.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { checkboxAnatomy } from './checkbox.anatomy.ts'
import { CheckboxGroupProvider } from './use-checkbox-group-context.ts'
import { type UseCheckboxGroupProps, useCheckboxGroup } from './use-checkbox-group.ts'

const groupPropKeys = [
  'defaultValue',
  'value',
  'onValueChange',
  'disabled',
  'invalid',
  'readOnly',
  'name',
  'maxSelectedValues',
] as const

const ownKeySet = new Set<string>([...groupPropKeys, 'onValueChange$'])

export interface CheckboxGroupBaseProps extends UseCheckboxGroupProps, PolymorphicProps<'div'> {
  /**
   * QRL variant of `onValueChange`. Prefer this in Qwik apps: plain function
   * props cannot be serialized when the component is server-rendered.
   */
  onValueChange$?: QRL<(value: string[]) => void>
}
export interface CheckboxGroupProps extends Assign<HTMLProps<'div'>, CheckboxGroupBaseProps> {}

export const CheckboxGroup = component$<CheckboxGroupProps>((props) => {
  const record = props as unknown as Record<string, unknown>

  const groupProps: Record<string, unknown> = {}
  for (const key of groupPropKeys) {
    if (key in record) groupProps[key] = record[key]
  }
  const plain = record.onValueChange as ((value: string[]) => void) | undefined
  const qrl = record.onValueChange$ as QRL<(value: string[]) => void> | undefined
  if (plain || qrl) {
    groupProps.onValueChange = (value: string[]) => {
      plain?.(value)
      void qrl?.(value)
    }
  }

  const api = useCheckboxGroup(groupProps as UseCheckboxGroupProps)
  const store = useApiStore(api)
  CheckboxGroupProvider(store)

  const rest: Record<string, unknown> = {}
  for (const key in record) {
    if (!ownKeySet.has(key)) rest[key] = record[key]
  }

  return (
    <ark.div role="group" {...rest} {...(checkboxAnatomy.build().group.attrs as Record<string, string>)}>
      <Slot />
    </ark.div>
  )
})
