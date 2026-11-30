import { Selection, type SelectionMode } from '@zag-js/collection'
import { $, type QRL, type Signal, noSerialize, useSignal } from '@qwik.dev/core'
import type { CollectionItem, ListCollection } from './list-collection.ts'

export interface UseListSelectionProps<T extends CollectionItem> {
  /**
   * The selection mode.
   */
  selectionMode?: SelectionMode
  /**
   * Whether the selection is deselectable.
   */
  deselectable?: boolean
  /**
   * The initial selected values.
   */
  initialSelectedValues?: string[]
  /**
   * Whether to reset the selection when the collection changes.
   */
  resetOnCollectionChange?: boolean
  /**
   * The collection to use.
   */
  collection: ListCollection<T>
}

interface SelectionBox {
  collection: ListCollection<any>
  selectionMode: SelectionMode
  deselectable: boolean
}

const createSelection = (box: SelectionBox, selected: string[] = []) => {
  const selection = new Selection(selected)
  selection.selectionMode = box.selectionMode
  selection.deselectable = box.deselectable
  return selection
}

const update = (
  values: Signal<string[]>,
  box: SelectionBox | undefined,
  next: (selection: Selection, box: SelectionBox) => Selection,
) => {
  if (!box) return
  values.value = Array.from(next(createSelection(box, values.value), box))
}

/**
 * The selected values live in a signal and the state fields are plain data. The actions are
 * QRLs (async) that reach the collection through a `noSerialize` box, because a collection is a
 * class instance. After a server render and resume the box is gone until the component
 * re-renders, so actions do nothing in that window. `isSelected`, `canSelect`, `isAllSelected`
 * and `isSomeSelected` are plain functions over the current render's selection and are for use
 * while rendering.
 */
export function useListSelection<T extends CollectionItem>(props: UseListSelectionProps<T>): UseListSelectionReturn {
  const {
    collection,
    selectionMode = 'single',
    deselectable = true,
    initialSelectedValues = [],
    resetOnCollectionChange,
  } = props

  const box = noSerialize<SelectionBox>({ collection, selectionMode, deselectable })
  const values = useSignal<string[]>(initialSelectedValues)
  const collectionKey = useSignal(collection.getValues().join('\u0000'))

  const nextKey = collection.getValues().join('\u0000')
  if (nextKey !== collectionKey.value) {
    collectionKey.value = nextKey
    if (resetOnCollectionChange) values.value = []
  }

  const current = createSelection({ collection, selectionMode, deselectable }, values.value)
  const allValues = collection.getValues()

  return {
    selectedValues: Array.from(current),
    isEmpty: current.isEmpty(),
    firstSelectedValue: current.firstSelectedValue(collection),
    lastSelectedValue: current.lastSelectedValue(collection),
    isSelected: noSerialize((value) => current.isSelected(value)) as UseListSelectionReturn['isSelected'],
    isAllSelected: noSerialize(() => allValues.length > 0 && allValues.every((value) => current.isSelected(value))) as UseListSelectionReturn['isAllSelected'],
    isSomeSelected: noSerialize(() => allValues.some((value) => current.isSelected(value))) as UseListSelectionReturn['isSomeSelected'],
    canSelect: noSerialize((value) => current.canSelect(collection, value)) as UseListSelectionReturn['canSelect'],
    select: $((value: string, forceToggle?: boolean) =>
      update(values, box, (selection, b) => selection.select(b.collection, value, forceToggle)),
    ),
    deselect: $((value: string) => update(values, box, (selection) => selection.deselect(value))),
    toggle: $((value: string) => update(values, box, (selection, b) => selection.toggleSelection(b.collection, value))),
    replace: $((value: string | null) =>
      update(values, box, (selection, b) => selection.replaceSelection(b.collection, value)),
    ),
    extend: $((anchorValue: string, targetValue: string) =>
      update(values, box, (selection, b) => selection.extendSelection(b.collection, anchorValue, targetValue)),
    ),
    setSelectedValues: $((next: string[]) => update(values, box, (selection) => selection.setSelection(next))),
    clear: $(() => update(values, box, (selection) => selection.clearSelection())),
    resetSelection: $(() => {
      values.value = []
    }),
  }
}

export interface UseListSelectionReturn {
  /**
   * The selected values as an array.
   */
  selectedValues: string[]
  /**
   * Whether the selection is empty.
   */
  isEmpty: boolean
  /**
   * The first selected value.
   */
  firstSelectedValue: string | null
  /**
   * The last selected value.
   */
  lastSelectedValue: string | null
  /**
   * Check if a value is selected.
   */
  isSelected: (value: string | null) => boolean
  /**
   * Check if a value can be selected.
   */
  canSelect: (value: string) => boolean
  /**
   * Select a value.
   */
  select: QRL<(value: string, forceToggle?: boolean) => void>
  /**
   * Deselect a value.
   */
  deselect: QRL<(value: string) => void>
  /**
   * Toggle selection of a value.
   */
  toggle: QRL<(value: string) => void>
  /**
   * Replace the selection with a single value.
   */
  replace: QRL<(value: string | null) => void>
  /**
   * Extend the selection from anchor to target.
   */
  extend: QRL<(anchorValue: string, targetValue: string) => void>
  /**
   * Set the selected values.
   */
  setSelectedValues: QRL<(values: string[]) => void>
  /**
   * Clear the selection.
   */
  clear: QRL<() => void>
  /**
   * Clear all selections.
   */
  resetSelection: QRL<() => void>
  /**
   * Returns true if all items from the collection are selected.
   */
  isAllSelected: () => boolean
  /**
   * Returns true if at least one item from the collection is selected.
   */
  isSomeSelected: () => boolean
}
