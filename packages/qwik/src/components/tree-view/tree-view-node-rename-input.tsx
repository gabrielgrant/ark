import { mergeProps } from '@zag-js/qwik'
import { component$ } from '@qwik.dev/core'
import type { Assign } from '../../types.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTreeViewContext } from './use-tree-view-context.ts'
import { useTreeViewNodePropsContext } from './use-tree-view-node-props-context.ts'

export interface TreeViewNodeRenameInputBaseProps extends PolymorphicProps<'input'> {}
export interface TreeViewNodeRenameInputProps extends Assign<HTMLProps<'input'>, TreeViewNodeRenameInputBaseProps> {}

export const TreeViewNodeRenameInput = component$<TreeViewNodeRenameInputProps>((props) => {
  const api = useTreeViewContext()
  const nodeProps = useTreeViewNodePropsContext()
  const inputProps = api ? mergeProps(api.getNodeRenameInputProps(nodeProps), props) : props

  return <ark.input {...inputProps} />
})
