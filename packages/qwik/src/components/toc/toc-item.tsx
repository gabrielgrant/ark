import { mergeProps } from '@zag-js/qwik'
import type { ItemProps } from '@zag-js/toc'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'
import { TocItemPropsProvider } from './use-toc-item-props-context.ts'

export interface TocItemBaseProps extends ItemProps, PolymorphicProps<'li'> {}
export interface TocItemProps extends HTMLProps<'li'>, TocItemBaseProps {}

export const TocItem = component$<TocItemProps>((props) => {
  const { item, ...rest } = props
  const itemProps: ItemProps = { item }

  const api = useTocContext()
  TocItemPropsProvider(itemProps)

  const mergedProps = api ? mergeProps(api.getItemProps(itemProps), rest) : rest

  return (
    <ark.li {...mergedProps}>
      <Slot />
    </ark.li>
  )
})
