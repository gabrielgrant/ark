import type { SwatchProps } from '@zag-js/color-picker'
import { createContext } from '../../utils/create-context.ts'

/**
 * A shallow store (`useStore(..., { deep: false })`) owned by the swatch: the
 * swatch rewrites `value`/`respectAlpha` on every render, and parts that read
 * them (e.g. `<ColorPicker.SwatchIndicator>`) are subscribed and re-render
 * when they change. A plain object here would go stale when the swatch's
 * props change without the picker's api changing.
 */
export interface UseColorPickerSwatchPropsContext extends SwatchProps {}

export const [ColorPickerSwatchPropsProvider, useColorPickerSwatchPropsContext] =
  createContext<UseColorPickerSwatchPropsContext>({
    name: 'ark.color-picker.swatch-props',
    hookName: 'useColorPickerSwatchContext',
    providerName: '<ColorPicker.Swatch />',
    strict: true,
  })
