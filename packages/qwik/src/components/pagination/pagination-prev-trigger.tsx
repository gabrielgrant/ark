import { mergeProps } from '@zag-js/qwik'
import { Slot, component$ } from '@qwik.dev/core'
import type { Assign } from '../../types.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import type { PaginationAnchorProps } from './use-pagination.ts'
import { usePaginationContext } from './use-pagination-context.ts'

export interface PaginationPrevTriggerBaseProps extends PolymorphicProps<'button' | 'a'> {}
export interface PaginationPrevTriggerProps
  extends Assign<HTMLProps<'button'>, PaginationAnchorProps>,
    PaginationPrevTriggerBaseProps {}

export const PaginationPrevTrigger = component$<PaginationPrevTriggerProps>((props) => {
  const api = usePaginationContext()
  const triggerProps = api ? mergeProps(api.getPrevTriggerProps(), props) : props

  if (api && api.type !== 'button') {
    return (
      <ark.a {...(triggerProps as unknown as HTMLProps<'a'>)}>
        <Slot />
      </ark.a>
    )
  }

  return (
    <ark.button {...(triggerProps as unknown as HTMLProps<'button'>)}>
      <Slot />
    </ark.button>
  )
})
