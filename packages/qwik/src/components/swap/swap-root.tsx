import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import type { Assign } from '../../types.ts'
import { useApiStore } from '../../utils/use-api-store.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { SwapProvider } from './use-swap-context.ts'
import { type UseSwapProps, useSwap } from './use-swap.ts'

const swapPropKeys = ['swap', 'lazyMount', 'unmountOnExit'] as const

const ownKeySet = new Set<string>(swapPropKeys)

export interface SwapRootBaseProps extends UseSwapProps, PolymorphicProps<'span'> {}
export interface SwapRootProps extends Assign<HTMLProps<'span'>, SwapRootBaseProps> {}

export const SwapRoot = component$<SwapRootProps>((props) => {
  const record = props as Record<string, unknown>

  const api = useSwap(() => {
    const swapProps: Record<string, unknown> = {}
    for (const key of swapPropKeys) {
      if (key in record) swapProps[key] = record[key]
    }
    return swapProps as UseSwapProps
  })

  const store = useApiStore(api)
  SwapProvider(store)

  const rest: Record<string, unknown> = {}
  for (const key in record) {
    if (!ownKeySet.has(key)) rest[key] = record[key]
  }

  const rootProps = mergeProps(api.getRootProps() as Record<string, unknown>, rest)

  return (
    <ark.span {...rootProps}>
      <Slot />
    </ark.span>
  )
})
