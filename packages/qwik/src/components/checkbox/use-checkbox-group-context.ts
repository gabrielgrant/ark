import { createContext } from '../../utils/create-context.ts'
import type { ApiStore } from '../../utils/use-api-store.ts'
import type { UseCheckboxGroupReturn } from './use-checkbox-group.ts'

/**
 * Same shape as every machine context (PLAN.md R2): the group api holds closures, so it is
 * shared as a `noSerialize` value in a shallow store rewritten on every render of
 * `<Checkbox.Group>`. Checkboxes outside a group get `undefined`.
 */
export interface CheckboxGroupApiStore extends ApiStore<UseCheckboxGroupReturn> {}

export const [CheckboxGroupProvider, useCheckboxGroupStore] = createContext<CheckboxGroupApiStore | undefined>({
  name: 'ark.checkbox-group',
  hookName: 'useCheckboxGroupContext',
  providerName: '<Checkbox.Group />',
  strict: false,
})

export interface UseCheckboxGroupContext extends UseCheckboxGroupReturn {}

export const useCheckboxGroupContext = (): UseCheckboxGroupReturn | undefined => useCheckboxGroupStore()?.api
