import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { usePopoverContext } from './use-popover-context.ts'

export interface PopoverTitleBaseProps extends PolymorphicProps<'h2'> {}
export interface PopoverTitleProps extends HTMLProps<'h2'>, PopoverTitleBaseProps {}

export const PopoverTitle = component$<PopoverTitleProps>((props) => {
  const api = usePopoverContext()
  const titleProps = api ? mergeProps(api.getTitleProps(), props) : props

  return (
    <ark.h2 {...titleProps}>
      <Slot />
    </ark.h2>
  )
})
