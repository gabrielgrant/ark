import { Slot, component$ } from '@qwik.dev/core'
import { useApiStore } from '../../utils/use-api-store.ts'
import { parts } from './field.anatomy.ts'
import { FieldProvider, useFieldContext } from './use-field-context.ts'
import type { UseFieldReturn } from './use-field.ts'

export interface FieldItemBaseProps {
  value: string
}

export interface FieldItemProps extends FieldItemBaseProps {}

/**
 * Re-provides the field context with ids scoped to this item, so the label
 * and control of a group member (e.g. one radio) point at each other.
 * Renders no element. The scoped api is rebuilt on every render and written
 * to a fresh shallow store (R2/R21), so parts below follow the parent field.
 */
export const FieldItem = component$<FieldItemProps>((props) => {
  const parent = useFieldContext()

  if (!parent) {
    throw new Error('Field.Item must be used within Field.Root')
  }

  const controlId = `field::${parent.ids.control}::item::${props.value}`
  const labelId = `${controlId}::label`

  const getControlProps = (): Record<string, any> => ({
    ...parent.getInputProps(),
    id: controlId,
  })

  const itemField: UseFieldReturn = {
    ...parent,
    ids: {
      ...parent.ids,
      control: controlId,
      label: labelId,
    },
    getLabelProps: (): Record<string, any> => ({
      ...parent.getLabelProps(),
      id: labelId,
      for: controlId,
    }),
    getInputProps: (): Record<string, any> => ({
      ...getControlProps(),
      ...parts.input.attrs,
    }),
    getSelectProps: (): Record<string, any> => ({
      ...getControlProps(),
      ...parts.select.attrs,
    }),
    getTextareaProps: (): Record<string, any> => ({
      ...getControlProps(),
      ...parts.textarea.attrs,
    }),
  }

  FieldProvider(useApiStore(itemField))

  return <Slot />
})
