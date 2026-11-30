import { $, component$ } from '@qwik.dev/core'
import { useAsyncList, useListCollection, useListSelection } from '../index.ts'

const initialItems = [
  { label: 'React', value: 'react' },
  { label: 'Solid', value: 'solid' },
  { label: 'Vue', value: 'vue' },
]

export const ListFixture = component$<{ limit?: number; custom?: boolean }>((props) => {
  const list = useListCollection({
    initialItems,
    ...(props.custom ? { itemToString: (item: { label: string }) => item.label.toUpperCase() } : {}),
    limit: props.limit,
    filter: (text, filterText) => text.toLowerCase().includes(filterText.toLowerCase()),
  })

  return (
    <div>
      <output data-testid="items">{list.collection.items.map((item) => item.label).join(',')}</output>
      <button type="button" data-testid="filter" onClick$={() => list.filter('o')}>
        filter
      </button>
      <button type="button" data-testid="append" onClick$={() => list.append({ label: 'Svelte', value: 'svelte' })}>
        append
      </button>
      <button type="button" data-testid="remove" onClick$={() => list.remove('solid')}>
        remove
      </button>
      <button type="button" data-testid="reorder" onClick$={() => list.reorder(0, 2)}>
        reorder
      </button>
      <button type="button" data-testid="reset" onClick$={() => list.reset()}>
        reset
      </button>
    </div>
  )
})

export const AsyncFixture = component$(() => {
  const list = useAsyncList<{ name: string }>(() => ({
    autoReload: true,
    load$: $(async ({ filterText }) => ({ items: [{ name: `one${filterText}` }, { name: `two${filterText}` }] })),
  }))

  return (
    <div>
      <output data-testid="loading">{String(list.loading)}</output>
      <output data-testid="names">{list.items.map((item) => item.name).join(',')}</output>
      <button type="button" data-testid="filter" onClick$={() => list.setFilterText('x')}>
        filter
      </button>
    </div>
  )
})

export const SelectionFixture = component$(() => {
  const list = useListCollection({ initialItems })
  const selection = useListSelection({ collection: list.collection, selectionMode: 'multiple' })

  return (
    <div>
      <output data-testid="selected">{selection.selectedValues.join(',')}</output>
      <output data-testid="all">{String(selection.isAllSelected())}</output>
      <button type="button" data-testid="toggle-react" onClick$={() => selection.toggle('react')}>
        react
      </button>
      <button type="button" data-testid="toggle-vue" onClick$={() => selection.toggle('vue')}>
        vue
      </button>
      <button type="button" data-testid="clear" onClick$={() => selection.clear()}>
        clear
      </button>
    </div>
  )
})

export const ComponentUnderTest = ListFixture
