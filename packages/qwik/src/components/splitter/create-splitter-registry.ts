import * as splitter from '@zag-js/splitter'

export interface SplitterRegistryProps extends splitter.SplitterRegistryOptions {}

export interface SplitterRegistryReturn extends splitter.SplitterRegistry {}

/**
 * The registry is a bag of closures, so it is client-only (not serializable).
 * Pass it to `<Splitter.Root registry={...}>` from a module-level singleton;
 * `Splitter.Root` tags it with `noSerialize` (R15) so it can cross the prop
 * boundary during SSR.
 */
export const createSplitterRegistry = (props?: splitter.SplitterRegistryOptions): splitter.SplitterRegistry => {
  return splitter.registry(props)
}
