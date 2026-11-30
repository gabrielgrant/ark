import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useNumberInputContext } from './use-number-input-context.ts'

export interface NumberInputValueTextBaseProps extends PolymorphicProps<'span'> {}
export interface NumberInputValueTextProps extends HTMLProps<'span'>, NumberInputValueTextBaseProps {}

export const NumberInputValueText = component$<NumberInputValueTextProps>((props) => {
  const api = useNumberInputContext()
  const valueTextProps = api ? mergeProps(api.getValueTextProps(), props) : props

  // rule R13: the default content is a sibling expression next to an
  // always-claimed Slot. Unlike react/solid (`children || api.value`), slotted
  // children cannot replace it: `props.children` is always defined in Qwik, so
  // render-time code cannot tell whether any were supplied.
  return (
    <ark.span {...valueTextProps}>
      {api?.value}
      <Slot />
    </ark.span>
  )
})
