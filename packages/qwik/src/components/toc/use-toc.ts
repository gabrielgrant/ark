import { type PropTypes, normalizeProps, useMachine } from '@zag-js/qwik'
import * as toc from '@zag-js/toc'
import { useId } from '@qwik.dev/core'
import { useEnvironmentContext } from '../../providers/environment/index.ts'
import { useLocaleContext } from '../../providers/locale/index.ts'
import type { Optional } from '../../types.ts'

export interface UseTocProps extends Optional<Omit<toc.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseTocReturn extends toc.Api<PropTypes> {}

export const useToc = (props: () => UseTocProps): UseTocReturn => {
  const id = useId()
  const env = useEnvironmentContext()
  const locale = useLocaleContext()

  const service = useMachine(toc.machine, () => {
    const machineProps = props()
    return {
      id,
      dir: locale.dir,
      getRootNode: env.getRootNode,
      ...machineProps,
      items: machineProps.items ?? [],
    } as toc.Props
  })

  return toc.connect(service, normalizeProps)
}
