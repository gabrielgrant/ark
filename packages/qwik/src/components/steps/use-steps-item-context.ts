import type { ItemState } from '@zag-js/steps'
import { type NoSerialize, noSerialize, useStore } from '@qwik.dev/core'
import { createContext } from '../../utils/create-context.ts'

/**
 * Item-level context: a second store context, keyed the same way as the main
 * `StepsApiStore` (R2), carrying the per-item `ItemState` snapshot
 * (`current`, `completed`, `first`/`last`, ...). `ItemState` carries an
 * `isValid` closure, so it is `noSerialize`d in a shallow store (R21). The
 * store is rewritten on every render of `<Steps.Item>`, so consumers deep in
 * the tree that read it during their own render stay subscribed and up to
 * date.
 */
export interface StepsItemStore {
  state: NoSerialize<ItemState> | undefined
}

export const [StepsItemProvider, useStepsItemStore] = createContext<StepsItemStore>({
  name: 'ark.steps-item',
  hookName: 'useStepsItemContext',
  providerName: '<Steps.Item />',
})

export interface UseStepsItemContext extends ItemState {}

export const useStepsItemContext = (): ItemState | undefined => useStepsItemStore().state

export const useStepsItemStoreValue = (state: ItemState | undefined): StepsItemStore => {
  const store = useStore<StepsItemStore>({ state: state && noSerialize(state) }, { deep: false })
  store.state = state && noSerialize(state)
  return store
}
