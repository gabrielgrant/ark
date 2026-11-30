import { type CollectionItem, type CollectionMethods, type CollectionOptions, ListCollection } from '@zag-js/collection'

/**
 * `ListCollection` is a plain class instance -- it is not serializable. Construct it next to
 * the `Root` that consumes it, or get one from `useListCollection`; do not pass it through a
 * context provider or capture it inside a `$()` closure (PLAN.md R15).
 */
export const createListCollection = <T extends CollectionItem>(options: CollectionOptions<T>): ListCollection<T> =>
  new ListCollection(options)

export type { ListCollection, CollectionOptions, CollectionItem, CollectionMethods }
