import { component$ } from '@qwik.dev/core'
import { useFocusVisible, useInteractionModality } from '../index.ts'

export const ComponentUnderTest = component$(() => {
  const focusVisible = useFocusVisible()
  const modality = useInteractionModality()

  return (
    <div>
      <button type="button" data-testid="button" data-focus-visible={focusVisible.value ? '' : undefined}>
        button
      </button>
      <output data-testid="modality">{modality.value ?? 'none'}</output>
    </div>
  )
})
