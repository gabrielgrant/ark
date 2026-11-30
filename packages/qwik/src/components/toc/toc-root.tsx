import { mergeProps } from '@zag-js/qwik'
import type { ActiveChangeDetails } from '@zag-js/toc'
import { type QRL, Slot, component$ } from '@qwik.dev/core'
import type { Assign } from '../../types.ts'
import { useApiStore } from '../../utils/use-api-store.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { TocProvider } from './use-toc-context.ts'
import { type UseTocProps, useToc } from './use-toc.ts'

const machinePropKeys = [
  'activeIds',
  'autoScroll',
  'defaultActiveIds',
  'scrollEl',
  'id',
  'ids',
  'items',
  'multiple',
  'onActiveChange',
  'rootMargin',
  'scrollBehavior',
  'threshold',
] as const

const ownKeySet = new Set<string>([...machinePropKeys, 'onActiveChange$'])

export interface TocRootBaseProps extends UseTocProps, PolymorphicProps<'div'> {
  /**
   * QRL variant of `onActiveChange`. Prefer this in Qwik apps: plain function
   * props cannot be serialized when the component is server-rendered.
   */
  onActiveChange$?: QRL<(details: ActiveChangeDetails) => void>
}
export interface TocRootProps extends Assign<HTMLProps<'div'>, TocRootBaseProps> {}

export const TocRoot = component$<TocRootProps>((props) => {
  const record = props as unknown as Record<string, unknown>

  const api = useToc(() => {
    const machineProps: Record<string, unknown> = {}
    for (const key of machinePropKeys) {
      if (key in record) machineProps[key] = record[key]
    }
    const plain = record.onActiveChange as ((details: ActiveChangeDetails) => void) | undefined
    const qrl = record.onActiveChange$ as QRL<(details: ActiveChangeDetails) => void> | undefined
    if (plain || qrl) {
      machineProps.onActiveChange = (details: ActiveChangeDetails) => {
        plain?.(details)
        void qrl?.(details)
      }
    }
    return machineProps as UseTocProps
  })

  const store = useApiStore(api)
  TocProvider(store)

  const rest: Record<string, unknown> = {}
  for (const key in record) {
    if (!ownKeySet.has(key)) rest[key] = record[key]
  }

  const rootProps = mergeProps(api.getRootProps(), rest)

  return (
    <ark.div {...rootProps}>
      <Slot />
    </ark.div>
  )
})
