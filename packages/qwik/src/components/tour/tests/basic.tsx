import { component$ } from '@qwik.dev/core'
import { Tour, useTourContext } from '../index.ts'

const steps: Tour.StepDetails[] = [
  {
    id: 'step-1',
    type: 'dialog',
    title: 'Welcome',
    description: 'This is the first step of the tour.',
  },
  {
    id: 'step-2',
    type: 'dialog',
    title: 'Second step',
    description: 'This is the second step of the tour.',
  },
]

/**
 * Per PLAN.md R16, interactive fixtures live here (not in *.browser.test.tsx).
 * There is no `Tour.Trigger` part (starting a tour is always an app-level
 * concern) — `TourStarter` shows the supported idiom: a `component$` reads
 * `useTourContext()` at render top-level and references it inside `onClick$`.
 * Verified empirically that capturing a `useXContext()` value inside an
 * `onClick$` handler defined in the SAME component works fine (both
 * typechecks and runs correctly in a real browser).
 */
const TourStarter = component$(() => {
  const api = useTourContext()
  return (
    <button type="button" data-testid="start-tour" onClick$={() => api?.start()}>
      Start tour
    </button>
  )
})

export const ComponentUnderTest = () => (
  <Tour.Root steps={steps}>
    <TourStarter />
    {/* fixed, z-auto layers stack by DOM order: backdrop must precede the
        positioner or it paints above the dialog content (matches zag's own
        example and ark-react's story order) */}
    <Tour.Backdrop data-testid="backdrop" />
    <Tour.Positioner>
      {/* tour is headless: stacking + dialog centering live in consumer CSS
          (zag ships them in its shared tour.css as
          `z-index: calc(var(--tour-layer) + var(--tour-z-index))`). Without
          this, the fixed backdrop paints above the content and intercepts
          every pointer click in a real browser. */}
      <Tour.Content
        data-testid="content"
        style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: '102' }}
      >
        <Tour.Title data-testid="title" />
        <Tour.Description data-testid="description" />
        <Tour.ProgressText data-testid="progress" />
        <Tour.ActionTrigger data-testid="next" action={{ label: 'Next', action: 'next' }} />
        <Tour.ActionTrigger data-testid="prev" action={{ label: 'Prev', action: 'prev' }} />
        <Tour.CloseTrigger data-testid="close">Close</Tour.CloseTrigger>
      </Tour.Content>
    </Tour.Positioner>
  </Tour.Root>
)

const backdropSteps: Tour.StepDetails[] = [
  {
    id: 'step-1',
    type: 'dialog',
    title: 'Welcome',
    description: 'A step that shows the backdrop.',
    backdrop: true,
  },
]

export const BackdropFixture = () => (
  <Tour.Root steps={backdropSteps}>
    <TourStarter />
    <Tour.Backdrop data-testid="backdrop" />
    <Tour.Positioner>
      <Tour.Content
        data-testid="content"
        style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: '102' }}
      >
        <Tour.Title />
        <Tour.CloseTrigger data-testid="close">Close</Tour.CloseTrigger>
      </Tour.Content>
    </Tour.Positioner>
  </Tour.Root>
)

const actionSteps: Tour.StepDetails[] = [
  {
    id: 'step-1',
    type: 'dialog',
    title: 'Welcome',
    description: 'Step one.',
    actions: [
      { label: 'Skip', action: 'dismiss' },
      { label: 'Go next', action: 'next' },
    ],
  },
  { id: 'step-2', type: 'dialog', title: 'Done', description: 'Step two.', actions: [{ label: 'Finish', action: 'dismiss' }] },
]

export const ActionsFixture = () => (
  <Tour.Root steps={actionSteps}>
    <TourStarter />
    <Tour.Positioner>
      <Tour.Content
        data-testid="content"
        style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: '102' }}
      >
        <Tour.Title data-testid="title" />
        <div data-testid="actions">
          <Tour.Actions
            renderActions={(actions) =>
              actions.map((action) => <Tour.ActionTrigger key={action.label} action={action} />)
            }
          />
        </div>
      </Tour.Content>
    </Tour.Positioner>
  </Tour.Root>
)
