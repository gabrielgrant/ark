import { isFocusVisible, trackFocusVisible } from '@zag-js/focus-visible'
import { type ReadonlySignal, useSignal, useVisibleTask$ } from '@qwik.dev/core'

export interface UseFocusVisibleProps {
  isTextInput?: boolean
  autoFocus?: boolean
}

/**
 * Returns a signal that is `true` while focus should be shown. It is `false` on the server and
 * until the client has started tracking. Tracking attaches to `globalThis.document`: a custom
 * environment root node is a closure and cannot be captured by the client task (PLAN.md R20).
 */
export const useFocusVisible = (props: UseFocusVisibleProps = {}): ReadonlySignal<boolean> => {
  const { isTextInput, autoFocus } = props
  const focusVisible = useSignal(false)

  // biome-ignore lint/correctness/noQwikUseVisibleTask: tracks DOM focus and key events, which only exist on the client
  useVisibleTask$(
    ({ cleanup }) => {
      focusVisible.value = Boolean(autoFocus) || isFocusVisible()
      cleanup(
        trackFocusVisible({
          root: globalThis.document,
          isTextInput,
          autoFocus,
          onChange: () => {
            focusVisible.value = Boolean(autoFocus) || isFocusVisible()
          },
        }),
      )
    },
    { strategy: 'document-ready' },
  )

  return focusVisible
}
