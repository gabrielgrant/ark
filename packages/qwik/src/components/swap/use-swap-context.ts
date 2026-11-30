import { createContext } from '../../utils/create-context.ts'
import type { ApiStore } from '../../utils/use-api-store.ts'
import type { UseSwapReturn } from './use-swap.ts'

export interface SwapApiStore extends ApiStore<UseSwapReturn> {}

export const [SwapProvider, useSwapStore] = createContext<SwapApiStore>({
  name: 'ark.swap',
  hookName: 'useSwapContext',
  providerName: '<Swap.Root />',
})

export interface UseSwapContext extends UseSwapReturn {}

export const useSwapContext = (): UseSwapReturn | undefined => useSwapStore().api
