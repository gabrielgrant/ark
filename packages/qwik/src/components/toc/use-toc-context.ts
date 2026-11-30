import { createContext } from '../../utils/create-context.ts'
import type { ApiStore } from '../../utils/use-api-store.ts'
import type { UseTocReturn } from './use-toc.ts'

export interface TocApiStore extends ApiStore<UseTocReturn> {}

export const [TocProvider, useTocStore] = createContext<TocApiStore>({
  name: 'ark.toc',
  hookName: 'useTocContext',
  providerName: '<Toc.Root />',
})

export interface UseTocContext extends UseTocReturn {}

export const useTocContext = (): UseTocReturn | undefined => useTocStore().api
