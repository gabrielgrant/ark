import type { HTMLProps } from '../factory.tsx'
import type { RenderStrategyProps } from '../../utils/render-strategy.ts'
import { type UsePresenceReturn, usePresence } from '../presence/use-presence.ts'
import { parts } from './swap.anatomy.ts'

export interface UseSwapProps extends RenderStrategyProps {
  /**
   * Whether the swap is in the "on" state.
   * @default false
   */
  swap?: boolean
}

export interface IndicatorProps {
  type: 'on' | 'off'
}

export interface UseSwapReturn {
  /**
   * Whether the swap is in the "on" state.
   */
  swap: boolean
  /**
   * The presence instance for the "on" indicator.
   */
  onPresence: UsePresenceReturn
  /**
   * The presence instance for the "off" indicator.
   */
  offPresence: UsePresenceReturn
  /**
   * Props for the root element.
   */
  getRootProps: () => HTMLProps<'span'>
  /**
   * Props for the indicator element.
   */
  getIndicatorProps: (props: IndicatorProps) => HTMLProps<'span'>
}

export const useSwap = (props: () => UseSwapProps): UseSwapReturn => {
  const onPresence = usePresence(() => {
    const { swap = false, lazyMount, unmountOnExit } = props()
    return { present: swap, lazyMount, unmountOnExit, skipAnimationOnMount: true }
  })

  const offPresence = usePresence(() => {
    const { swap = false, lazyMount, unmountOnExit } = props()
    return { present: !swap, lazyMount, unmountOnExit, skipAnimationOnMount: true }
  })

  const swap = props().swap ?? false

  return {
    swap,
    onPresence,
    offPresence,
    getRootProps() {
      return {
        ...parts.root.attrs,
        'data-swap': swap ? 'on' : 'off',
        style: { display: 'inline-grid' },
      } as HTMLProps<'span'>
    },
    getIndicatorProps({ type }) {
      const presence = type === 'on' ? onPresence : offPresence
      return {
        ...parts.indicator.attrs,
        ...presence.presenceProps,
        'data-type': type,
        style: { gridArea: '1 / 1', display: 'inline-flex' },
      } as HTMLProps<'span'>
    },
  }
}
