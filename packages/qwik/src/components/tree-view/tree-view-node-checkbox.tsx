import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTreeViewContext } from './use-tree-view-context.ts'
import { useTreeViewNodePropsContext } from './use-tree-view-node-props-context.ts'

export interface TreeViewNodeCheckboxBaseProps extends PolymorphicProps<'span'> {}
export interface TreeViewNodeCheckboxProps extends HTMLProps<'span'>, TreeViewNodeCheckboxBaseProps {}

export const TreeViewNodeCheckbox = component$<TreeViewNodeCheckboxProps>((props) => {
  const api = useTreeViewContext()
  const nodeProps = useTreeViewNodePropsContext()
  const checkboxProps = api ? mergeProps(api.getNodeCheckboxProps(nodeProps), props) : props

  return (
    <ark.span {...checkboxProps}>
      <Slot />
    </ark.span>
  )
})
