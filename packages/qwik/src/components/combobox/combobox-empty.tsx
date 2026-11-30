import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { comboboxAnatomy } from './combobox.anatomy.ts'
import { useComboboxContext } from './use-combobox-context.ts'

const parts = comboboxAnatomy.build()

export interface ComboboxEmptyBaseProps extends PolymorphicProps<'div'> {}
export interface ComboboxEmptyProps extends HTMLProps<'div'>, ComboboxEmptyBaseProps {}

export const ComboboxEmpty = component$<ComboboxEmptyProps>((props) => {
  const api = useComboboxContext()

  if (api?.collection.size !== 0) return null

  const emptyProps = mergeProps(parts.empty.attrs as Record<string, string>, props as Record<string, unknown>, {
    role: 'presentation',
  })

  return (
    <ark.div {...emptyProps}>
      <Slot />
    </ark.div>
  )
})
