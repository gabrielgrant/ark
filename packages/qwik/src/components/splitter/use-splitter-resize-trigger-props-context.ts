import type { ResizeTriggerProps } from '@zag-js/splitter'
import { createContext } from '../../utils/create-context.ts'

export const [SplitterResizeTriggerPropsProvider, useSplitterResizeTriggerPropsContext] =
  createContext<ResizeTriggerProps>({
    name: 'ark.splitter.resize-trigger-props',
    hookName: 'useSplitterResizeTriggerPropsContext',
    providerName: '<Splitter.ResizeTrigger />',
  })
