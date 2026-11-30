import { component$, useSignal } from '@qwik.dev/core'
import { Swap } from '../index.ts'

export const ComponentUnderTest = (props: Omit<Swap.RootProps, 'children'>) => (
  <Swap.Root data-testid="root" {...props}>
    <Swap.Indicator type="on" data-testid="on">
      ON
    </Swap.Indicator>
    <Swap.Indicator type="off" data-testid="off">
      OFF
    </Swap.Indicator>
  </Swap.Root>
)

export const ToggleFixture = component$<{ lazyMount?: boolean; unmountOnExit?: boolean }>((props) => {
  const swap = useSignal(false)
  return (
    <>
      <button type="button" data-testid="toggle" onClick$={() => (swap.value = !swap.value)}>
        toggle
      </button>
      <ComponentUnderTest swap={swap.value} lazyMount={props.lazyMount} unmountOnExit={props.unmountOnExit} />
    </>
  )
})
