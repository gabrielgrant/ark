import { type JSXOutput, Slot, component$ } from '@qwik.dev/core'
import { useTreeViewNodeContext } from './use-tree-view-node-context.ts'

export interface TreeViewNodeCheckboxIndicatorBaseProps {
  /**
   * Content for the `indeterminate` state (a JSX prop, rendered only while
   * the node is partially checked).
   */
  indeterminate?: JSXOutput
  /**
   * Content for the unchecked state.
   */
  fallback?: JSXOutput
}
export interface TreeViewNodeCheckboxIndicatorProps extends TreeViewNodeCheckboxIndicatorBaseProps {}

/**
 * The slotted children are the `checked` content. Following the same shape as
 * `Toggle.Indicator`: the default `<Slot/>` is always claimed (R11) and shown
 * or hidden with `hidden` (delivered through a spread, R17), while the
 * `indeterminate`/`fallback` JSX props render conditionally.
 *
 * Unlike solid/react (`Switch`/`Match`), Qwik cannot tell whether children
 * were supplied, so a node that is `true`-checked always shows the slot, and
 * `fallback` renders for every non-checked state that `indeterminate` does
 * not claim.
 */
export const TreeViewNodeCheckboxIndicator = component$<TreeViewNodeCheckboxIndicatorProps>((props) => {
  const nodeState = useTreeViewNodeContext()
  const checked = nodeState?.checked
  const showIndeterminate = checked === 'indeterminate' && props.indeterminate != null
  const showFallback = checked !== true && !showIndeterminate

  const slotWrapperProps = { hidden: checked !== true }

  return (
    <>
      <span {...slotWrapperProps}>
        <Slot />
      </span>
      {showIndeterminate ? props.indeterminate : null}
      {showFallback ? props.fallback : null}
    </>
  )
})
