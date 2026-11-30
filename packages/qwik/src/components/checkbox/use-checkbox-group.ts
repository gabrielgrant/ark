import { useSignal } from '@qwik.dev/core'
import { useFieldsetContext } from '../fieldset/use-fieldset-context.ts'

export interface UseCheckboxGroupProps {
  /**
   * The initial value of `value` when uncontrolled
   */
  defaultValue?: string[] | undefined
  /**
   * The controlled value of the checkbox group
   */
  value?: string[] | undefined
  /**
   * The name of the input fields in the checkbox group
   * (Useful for form submission).
   */
  name?: string | undefined
  /**
   * The callback to call when the value changes. A plain function is not serializable, so it
   * only works when the component renders on the client. Prefer `onValueChange$` on
   * `Checkbox.Group`.
   */
  onValueChange?: ((value: string[]) => void) | undefined
  /**
   * If `true`, the checkbox group is disabled
   */
  disabled?: boolean | undefined
  /**
   * If `true`, the checkbox group is read-only
   */
  readOnly?: boolean | undefined
  /**
   * If `true`, the checkbox group is invalid
   */
  invalid?: boolean | undefined
  /**
   * The maximum number of selected values
   */
  maxSelectedValues?: number | undefined
}

export interface CheckboxGroupItemProps {
  value: string | undefined
}

export const useCheckboxGroup = (props: UseCheckboxGroupProps = {}) => {
  const fieldset = useFieldsetContext()
  const {
    defaultValue,
    value: controlledValue,
    onValueChange,
    disabled = fieldset?.disabled,
    readOnly,
    name,
    invalid = fieldset?.invalid,
    maxSelectedValues,
  } = props

  const interactive = !(disabled || readOnly)

  const internal = useSignal<string[]>(defaultValue ?? [])
  const value = controlledValue ?? internal.value

  const setValue = (next: string[]) => {
    if (controlledValue === undefined) internal.value = next
    onValueChange?.(next)
  }

  const isChecked = (val: string | undefined) => value.some((v) => String(v) === String(val))

  const isAtMax = maxSelectedValues != null && value.length >= maxSelectedValues

  const addValue = (val: string) => {
    if (!interactive) return
    if (isChecked(val)) return
    if (isAtMax) return
    setValue(value.concat(val))
  }

  const removeValue = (val: string) => {
    if (!interactive) return
    setValue(value.filter((v) => String(v) !== String(val)))
  }

  const toggleValue = (val: string) => {
    if (isChecked(val)) removeValue(val)
    else addValue(val)
  }

  const getItemProps = (itemProps: CheckboxGroupItemProps) => {
    const checked = itemProps.value != null ? isChecked(itemProps.value) : undefined
    return {
      checked,
      onCheckedChange() {
        if (itemProps.value != null) toggleValue(itemProps.value)
      },
      name,
      disabled: disabled || (isAtMax && !checked),
      readOnly,
      invalid,
    }
  }

  return {
    isChecked,
    value,
    name,
    disabled: !!disabled,
    readOnly: !!readOnly,
    invalid: !!invalid,
    setValue,
    addValue,
    toggleValue,
    getItemProps,
  }
}

export type UseCheckboxGroupReturn = ReturnType<typeof useCheckboxGroup>
