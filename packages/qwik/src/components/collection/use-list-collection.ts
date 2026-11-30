import { $, type QRL, type Signal, noSerialize, useSignal } from '@qwik.dev/core'
import { type CollectionOptions, type ListCollection, createListCollection } from './list-collection.ts'

export interface UseListCollectionProps<T> extends Omit<CollectionOptions<T>, 'items'> {
  /**
   * The initial items to display in the collection.
   */
  initialItems: T[] | readonly T[]
  /**
   * The filter function to use to filter the items.
   */
  filter?: (itemText: string, filterText: string, item: T) => boolean
  /**
   * The maximum number of items to display in the collection.
   * Useful for performance when you have a large number of items.
   */
  limit?: number
}

type Items<T> = T[] | readonly T[]

const mutate = <T>(
  items: Signal<Items<T>>,
  filterText: Signal<string>,
  optionsRef: { options: object } | undefined,
  next: (collection: ListCollection<T>) => ListCollection<T>,
) => {
  const collection = createListCollection({ ...optionsRef?.options, items: items.value } as CollectionOptions<T>)
  items.value = next(collection).items
  filterText.value = ''
}

/**
 * Qwik notes: the item list lives in a signal, so the returned `collection` is rebuilt whenever
 * it changes. The mutators are QRLs (async, safe to call from `$()` handlers such as
 * `onInputValueChange$`). They reach the non-`items`/`filter`/`limit` collection options
 * (`itemToString`, `itemToValue`, ...) through a `noSerialize` box, because a `$()` closure
 * cannot capture functions. After a server render and resume the box is gone until the
 * component re-renders, so mutators fall back to the default options (`item.value` /
 * `item.label`) in that window.
 */
export function useListCollection<T>(props: UseListCollectionProps<T>): UseListCollectionReturn<T> {
  const { initialItems = [], filter, limit, ...collectionOptions } = props

  // the options may hold functions (itemToString, ...), which a `$()` closure cannot capture; the
  // box is dropped on server -> client resume (mutators then fall back to the default options)
  const optionsRef = noSerialize({ options: collectionOptions })
  const items = useSignal<Items<T>>(initialItems)
  const filterText = useSignal('')

  let activeItems = items.value
  if (filterText.value && filter) {
    activeItems = createListCollection({ ...collectionOptions, items: activeItems } as CollectionOptions<T>).filter(
      (itemString, _index, item) => filter(itemString, filterText.value, item),
    ).items
  }
  const limitedItems = limit == null ? activeItems : activeItems.slice(0, limit)
  // class instance: keep it out of the serialization graph when a handler captures this hook's return value
  const collection = noSerialize(
    createListCollection({ ...collectionOptions, items: limitedItems } as CollectionOptions<T>),
  ) as ListCollection<T>

  return {
    collection,
    filter: $((inputValue?: string) => {
      filterText.value = inputValue || ''
    }),
    set: $((newItems: T[]) => {
      items.value = newItems
      filterText.value = ''
    }),
    reset: $(() => {
      items.value = initialItems
      filterText.value = ''
    }),
    clear: $(() => {
      items.value = []
      filterText.value = ''
    }),
    insert: $((index: number, ...itemsToInsert: T[]) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.insert(index, ...itemsToInsert)),
    ),
    insertBefore: $((value: string, ...itemsToInsert: T[]) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.insertBefore(value, ...itemsToInsert)),
    ),
    insertAfter: $((value: string, ...itemsToInsert: T[]) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.insertAfter(value, ...itemsToInsert)),
    ),
    remove: $((...itemOrValues: Array<T | string>) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.remove(...itemOrValues)),
    ),
    move: $((value: string, to: number) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.move(value, to)),
    ),
    moveBefore: $((value: string, ...values: string[]) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.moveBefore(value, ...values)),
    ),
    moveAfter: $((value: string, ...values: string[]) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.moveAfter(value, ...values)),
    ),
    reorder: $((from: number, to: number) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.reorder(from, to)),
    ),
    append: $((...itemsToAppend: T[]) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.append(...itemsToAppend)),
    ),
    upsert: $((value: string, item: T, mode: 'append' | 'prepend' = 'append') =>
      mutate<T>(items, filterText, optionsRef, (c) => c.upsert(value, item, mode)),
    ),
    prepend: $((...itemsToPrepend: T[]) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.prepend(...itemsToPrepend)),
    ),
    update: $((value: string, item: T) =>
      mutate<T>(items, filterText, optionsRef, (c) => c.update(value, item)),
    ),
  }
}

export interface UseListCollectionReturn<T> {
  /**
   * The collection of items.
   */
  collection: ListCollection<T>
  /**
   * The function to filter the items.
   */
  filter: QRL<(inputValue?: string) => void>
  /**
   * The function to set the items.
   */
  set: QRL<(items: T[]) => void>
  /**
   * The function to reset the items.
   */
  reset: QRL<() => void>
  /**
   * The function to clear the items.
   */
  clear: QRL<() => void>
  /**
   * The function to insert items at a specific index.
   */
  insert: QRL<(index: number, ...items: T[]) => void>
  /**
   * The function to insert items before a specific value.
   */
  insertBefore: QRL<(value: string, ...items: T[]) => void>
  /**
   * The function to insert items after a specific value.
   */
  insertAfter: QRL<(value: string, ...items: T[]) => void>
  /**
   * The function to remove items.
   */
  remove: QRL<(...itemOrValues: Array<T | string>) => void>
  /**
   * The function to move an item to a specific index.
   */
  move: QRL<(value: string, to: number) => void>
  /**
   * The function to move an item before a specific value.
   */
  moveBefore: QRL<(value: string, ...values: string[]) => void>
  /**
   * The function to move an item after a specific value.
   */
  moveAfter: QRL<(value: string, ...values: string[]) => void>
  /**
   * The function to reorder items.
   */
  reorder: QRL<(from: number, to: number) => void>
  /**
   * The function to append items.
   */
  append: QRL<(...items: T[]) => void>
  /**
   * The function to upsert an item.
   */
  upsert: QRL<(value: string, item: T, mode?: 'append' | 'prepend') => void>
  /**
   * The function to prepend items.
   */
  prepend: QRL<(...items: T[]) => void>
  /**
   * The function to update an item.
   */
  update: QRL<(value: string, item: T) => void>
}
