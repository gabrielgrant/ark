import * as asyncList from '@zag-js/async-list'
import { useMachine } from '@zag-js/qwik'
import { $, type QRL, useId } from '@qwik.dev/core'
import { isServer } from '@qwik.dev/core/build'

export interface UseAsyncListProps<T, C = string> extends Omit<asyncList.Props<T, C>, 'load'> {
  /**
   * Loads a page of items. A plain function is not serializable, so it only works when the
   * component renders on the client. Prefer `load$`.
   */
  load?: asyncList.Props<T, C>['load']
  /**
   * QRL variant of `load`, safe for server-rendered components.
   */
  load$?: QRL<asyncList.Props<T, C>['load']>
  /**
   * QRL variant of `sort`.
   */
  sort$?: QRL<(args: asyncList.SortDetails<T>) => Promise<{ items: T[] }> | { items: T[] } | undefined>
  /**
   * QRL variant of `onSuccess`.
   */
  onSuccess$?: QRL<(details: { items: T[] }) => void>
  /**
   * QRL variant of `onError`.
   */
  onError$?: QRL<(details: { error: Error }) => void>
}

type AsyncListActions = 'abort' | 'reload' | 'loadMore' | 'sort' | 'setFilterText' | 'clearFilter'

/**
 * The state fields are plain data. The actions are QRLs (async), so the returned object can be
 * captured by `$()` handlers of server-rendered components. They resolve the live machine
 * through a client-side registry, so they do nothing until the machine has started.
 */
export interface UseAsyncListReturn<T, C = string>
  extends Omit<asyncList.Api<T, C>, AsyncListActions> {
  abort: QRL<() => void>
  reload: QRL<() => void>
  loadMore: QRL<() => void>
  sort: QRL<(sortDescriptor: asyncList.SortDescriptor<T>) => void>
  setFilterText: QRL<(filterText: string) => void>
  clearFilter: QRL<() => void>
}

const services = new Map<string, asyncList.Service<any, any>>()

const run = (id: string, name: AsyncListActions, args: unknown[]) => {
  const service = services.get(id)
  if (!service) return
  const api = asyncList.connect(service) as unknown as Record<string, (...args: unknown[]) => void>
  api[name]?.(...args)
}

export function useAsyncList<T, C = string>(props: () => UseAsyncListProps<T, C>): UseAsyncListReturn<T, C> {
  const id = useId()

  const service = useMachine(asyncList.machine as asyncList.Machine<T, C>, () => {
    const { load, load$, sort, sort$, onSuccess, onSuccess$, onError, onError$, ...rest } = props()
    const machineProps: Record<string, unknown> = { ...rest }
    if (load || load$) {
      machineProps.load = (details: asyncList.LoadDetails<T, C>) => (load ? load(details) : load$?.(details))
    }
    if (sort || sort$) {
      machineProps.sort = (details: asyncList.SortDetails<T>) => (sort ? sort(details) : sort$?.(details))
    }
    if (onSuccess || onSuccess$) {
      machineProps.onSuccess = (details: { items: T[] }) => {
        onSuccess?.(details)
        void onSuccess$?.(details)
      }
    }
    if (onError || onError$) {
      machineProps.onError = (details: { error: Error }) => {
        onError?.(details)
        void onError$?.(details)
      }
    }
    return machineProps as unknown as asyncList.Props<T, C>
  })

  if (!isServer) services.set(id, service as asyncList.Service<any, any>)

  const { abort, reload, loadMore, sort, setFilterText, clearFilter, ...state } = asyncList.connect(service)

  return {
    ...state,
    abort: $(() => run(id, 'abort', [])),
    reload: $(() => run(id, 'reload', [])),
    loadMore: $(() => run(id, 'loadMore', [])),
    sort: $((descriptor: asyncList.SortDescriptor<T>) => run(id, 'sort', [descriptor])),
    setFilterText: $((filterText: string) => run(id, 'setFilterText', [filterText])),
    clearFilter: $(() => run(id, 'clearFilter', [])),
  } as UseAsyncListReturn<T, C>
}
