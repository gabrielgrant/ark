import type { StepAction } from '@zag-js/tour'
import { type JSXOutput, component$, noSerialize } from '@qwik.dev/core'
import { useTourContext } from './use-tour-context.ts'

export interface TourActionsProps {
  /**
   * Renders the actions of the current step. Invoked synchronously during
   * `Tour.Actions`' own render with the step's actions (an empty array when
   * there is no step) -- NOT a QRL, so it is CSR-only (same exception as
   * `Toaster`'s `renderToast`, see `toaster.tsx`: Qwik has no
   * children-as-function idiom, R6). Named `renderActions` rather than
   * `children` because Qwik's `component$` typing collapses a bare function
   * `children` prop to `never`.
   */
  renderActions: (actions: StepAction[]) => JSXOutput
}

export const TourActions = component$<TourActionsProps>((props) => {
  const api = useTourContext()

  const renderActions = (props as unknown as Record<string, unknown>).renderActions as TourActionsProps['renderActions']
  noSerialize(renderActions)

  return <>{renderActions(api?.step?.actions ?? [])}</>
})
