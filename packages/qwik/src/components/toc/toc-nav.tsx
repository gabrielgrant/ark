import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTocContext } from './use-toc-context.ts'

export interface TocNavBaseProps extends PolymorphicProps<'nav'> {
  placement?: 'left' | 'right'
}
export interface TocNavProps extends HTMLProps<'nav'>, TocNavBaseProps {}

export const TocNav = component$<TocNavProps>((props) => {
  const { placement, ...rest } = props
  const api = useTocContext()
  const navProps = api ? mergeProps(api.getNavProps(), rest) : rest

  return (
    <ark.nav {...navProps} data-placement={placement}>
      <Slot />
    </ark.nav>
  )
})
