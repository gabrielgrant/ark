import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import type { Assign } from '../../types.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useSwapContext } from './use-swap-context.ts'

export interface SwapIndicatorBaseProps extends PolymorphicProps<'span'> {
  type: 'on' | 'off'
}
export interface SwapIndicatorProps extends Assign<HTMLProps<'span'>, SwapIndicatorBaseProps> {}

export const SwapIndicator = component$<SwapIndicatorProps>((props) => {
  const { type, ...rest } = props as SwapIndicatorProps & Record<string, unknown>
  const api = useSwapContext()
  const presence = type === 'on' ? api?.onPresence : api?.offPresence

  if (presence?.unmounted) return null

  const indicatorProps = api
    ? mergeProps(api.getIndicatorProps({ type }) as Record<string, unknown>, rest)
    : { 'data-type': type, ...rest }
  const indicatorRef = presence?.ref

  return (
    <ark.span {...indicatorProps} ref={indicatorRef}>
      <Slot />
    </ark.span>
  )
})
