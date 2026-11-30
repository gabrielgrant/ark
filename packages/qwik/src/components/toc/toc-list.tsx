import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'

export interface TocListBaseProps extends PolymorphicProps<'ul'> {}
export interface TocListProps extends HTMLProps<'ul'>, TocListBaseProps {}

export const TocList = component$<TocListProps>((props) => {
  const api = useTocContext()
  const mergedProps = api ? mergeProps(api.getListProps(), props) : props

  return (
    <ark.ul {...mergedProps}>
      <Slot />
    </ark.ul>
  )
})
