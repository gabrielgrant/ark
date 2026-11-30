import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'
import { useTocItemPropsContext } from './use-toc-item-props-context.ts'

export interface TocLinkBaseProps extends PolymorphicProps<'a'> {}
export interface TocLinkProps extends HTMLProps<'a'>, TocLinkBaseProps {}

export const TocLink = component$<TocLinkProps>((props) => {
  const api = useTocContext()
  const itemProps = useTocItemPropsContext()
  const linkProps = api ? mergeProps(api.getLinkProps(itemProps), props) : props

  return (
    <ark.a {...linkProps}>
      <Slot />
    </ark.a>
  )
})
