import { ssrRenderToDom } from '@qwik.dev/core/testing'
import { describe, expect, it } from 'vitest'
import { createGridCollection, createListCollection, createTreeCollection, createFileTreeCollection } from '../index.ts'
import { AsyncFixture, ListFixture, SelectionFixture } from './basic.tsx'

const text = (document: Document, id: string) => document.querySelector(`[data-testid="${id}"]`)?.textContent

describe('collection', () => {
  it('creates list, grid and tree collections', () => {
    expect(createListCollection({ items: [{ label: 'A', value: 'a' }] }).size).toBe(1)
    expect(createGridCollection({ items: [{ label: 'A', value: 'a' }], columnCount: 1 }).size).toBe(1)
    expect(
      createTreeCollection({ rootNode: { value: 'root', children: [{ value: 'a' }] } }).getValues().length,
    ).toBeGreaterThan(0)
    expect(createFileTreeCollection(['a/b.txt']).getValues().length).toBeGreaterThan(0)
  })

  it('renders useListCollection items on the server', async () => {
    const { document } = await ssrRenderToDom(<ListFixture />, { qwikLoader: true })
    expect(text(document, 'items')).toBe('React,Solid,Vue')
  })

  it('renders with function collection options on the server', async () => {
    const { document } = await ssrRenderToDom(<ListFixture custom />, { qwikLoader: true })
    expect(text(document, 'items')).toBe('React,Solid,Vue')
  })

  it('applies limit', async () => {
    const { document } = await ssrRenderToDom(<ListFixture limit={2} />, { qwikLoader: true })
    expect(text(document, 'items')).toBe('React,Solid')
  })

  it('renders useAsyncList defaults on the server', async () => {
    const { document } = await ssrRenderToDom(<AsyncFixture />, { qwikLoader: true })
    expect(document.querySelector('[data-testid="names"]')).toBeTruthy()
  })

  it('renders useListSelection defaults on the server', async () => {
    const { document } = await ssrRenderToDom(<SelectionFixture />, { qwikLoader: true })
    expect(text(document, 'selected')).toBe('')
  })
})
