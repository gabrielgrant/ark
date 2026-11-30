import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'

export interface TocContentBaseProps extends PolymorphicProps<'article'> {}
export interface TocContentProps extends HTMLProps<'article'>, TocContentBaseProps {}

export const TocContent = component$<TocContentProps>((props) => {
  return (
    <ark.article {...props}>
      <Slot />
    </ark.article>
  )
})
