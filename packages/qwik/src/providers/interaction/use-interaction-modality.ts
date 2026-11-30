import { type Modality, getInteractionModality, trackInteractionModality } from '@zag-js/focus-visible'
import { type ReadonlySignal, useSignal, useVisibleTask$ } from '@qwik.dev/core'

export type { Modality }

/**
 * Returns a signal with the current interaction modality, `null` on the server and until the
 * client has started tracking. Tracking attaches to `globalThis.document`.
 */
export const useInteractionModality = (): ReadonlySignal<Modality | null> => {
  const modality = useSignal<Modality | null>(null)

  // biome-ignore lint/correctness/noQwikUseVisibleTask: tracks DOM input events, which only exist on the client
  useVisibleTask$(
    ({ cleanup }) => {
      modality.value = getInteractionModality()
      cleanup(
        trackInteractionModality({
          root: globalThis.document,
          onChange: () => {
            modality.value = getInteractionModality()
          },
        }),
      )
    },
    { strategy: 'document-ready' },
  )

  return modality
}
