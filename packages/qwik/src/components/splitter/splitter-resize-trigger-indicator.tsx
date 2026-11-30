import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useSplitterContext } from './use-splitter-context.ts'
import { useSplitterResizeTriggerPropsContext } from './use-splitter-resize-trigger-props-context.ts'

// Renders a `span` (not `div`, unlike the other frameworks): the indicator
// lives inside `<Splitter.ResizeTrigger>`, a `button`, and Qwik's SSR enforces
// the button content model strictly (R11).
export interface SplitterResizeTriggerIndicatorBaseProps extends PolymorphicProps<'span'> {}
export interface SplitterResizeTriggerIndicatorProps
  extends HTMLProps<'span'>,
    SplitterResizeTriggerIndicatorBaseProps {}

export const SplitterResizeTriggerIndicator = component$<SplitterResizeTriggerIndicatorProps>((props) => {
  const api = useSplitterContext()
  const triggerProps = useSplitterResizeTriggerPropsContext()
  const indicatorProps = api ? mergeProps(api.getResizeTriggerIndicator(triggerProps), props) : props

  return (
    <ark.span {...indicatorProps}>
      <Slot />
    </ark.span>
  )
})
