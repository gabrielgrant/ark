import { autoresizeTextarea } from '@zag-js/auto-resize'
import { mergeProps } from '@zag-js/qwik'
import { component$, useSignal, useVisibleTask$ } from '@qwik.dev/core'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useFieldContext } from './use-field-context.ts'

export interface FieldTextareaBaseProps extends PolymorphicProps<'textarea'> {
  /**
   * Whether the textarea should autoresize
   * @default false
   */
  autoresize?: boolean
}
export interface FieldTextareaProps extends HTMLProps<'textarea'>, FieldTextareaBaseProps {}

export const FieldTextarea = component$<FieldTextareaProps>((props) => {
  const record = props as unknown as Record<string, unknown>
  const api = useFieldContext()
  const textareaRef = useSignal<HTMLTextAreaElement>()

  // biome-ignore lint/correctness/noQwikUseVisibleTask: autoresize measures and writes the real element's height (client-only, mirrors solid's onMount + cleanup)
  useVisibleTask$(
    ({ track, cleanup }) => {
      const autoresize = track(() => record.autoresize as boolean | undefined)
      const node = track(() => textareaRef.value)
      if (!autoresize || !node) return
      const dispose = autoresizeTextarea(node)
      cleanup(() => dispose?.())
    },
    { strategy: 'document-ready' },
  )

  const rest: Record<string, unknown> = {}
  for (const key in record) {
    if (key !== 'autoresize') rest[key] = record[key]
  }

  const resizeStyle = { style: { resize: record.autoresize ? 'none' : undefined } }
  const textareaProps = api
    ? mergeProps(api.getTextareaProps(), resizeStyle, rest)
    : mergeProps(resizeStyle, rest)

  return <ark.textarea {...textareaProps} ref={textareaRef} />
})
