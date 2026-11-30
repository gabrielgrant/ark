import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'

export interface TocIndicatorBaseProps extends PolymorphicProps<'div'> {}
export interface TocIndicatorProps extends HTMLProps<'div'>, TocIndicatorBaseProps {}

export const TocIndicator = component$<TocIndicatorProps>((props) => {
  const api = useTocContext()
  const mergedProps = api ? mergeProps(api.getIndicatorProps(), props) : props

  return (
    <ark.div {...mergedProps}>
      <Slot />
    </ark.div>
  )
})
