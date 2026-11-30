import { isApple, isLinux } from '@zag-js/dom-query'
import type { Platform } from '@zag-js/hotkeys'
import { type ReadonlySignal, useSignal, useVisibleTask$ } from '@qwik.dev/core'

export type { Platform }

export const detectPlatform = (): Platform => {
  if (isApple()) return 'mac'
  if (isLinux()) return 'linux'
  return 'windows'
}

export const usePlatform = (): ReadonlySignal<Platform> => {
  const platform = useSignal<Platform>('windows')

  // biome-ignore lint/correctness/noQwikUseVisibleTask: the platform is read from the browser's user agent
  useVisibleTask$(
    () => {
      platform.value = detectPlatform()
    },
    { strategy: 'document-ready' },
  )

  return platform
}
