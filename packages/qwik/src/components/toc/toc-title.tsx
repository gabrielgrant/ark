import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'

export interface TocTitleBaseProps extends PolymorphicProps<'h2'> {}
export interface TocTitleProps extends HTMLProps<'h2'>, TocTitleBaseProps {}

export const TocTitle = component$<TocTitleProps>((props) => {
  const api = useTocContext()
  const mergedProps = api ? mergeProps(api.getTitleProps(), props) : props

  return (
    <ark.h2 {...mergedProps}>
      <Slot />
    </ark.h2>
  )
})
