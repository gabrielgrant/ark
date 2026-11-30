import { component$ } from '@qwik.dev/core'
import { Steps, useStepsItemContext } from '../index.ts'

const items = [
  { title: 'First', description: 'Contact Info' },
  { title: 'Second', description: 'Date & Time' },
  { title: 'Third', description: 'Select Rooms' },
]

export const ComponentUnderTest = (props: Steps.RootProps) => (
  <Steps.Root data-testid="root" count={items.length} {...props}>
    <Steps.List data-testid="list">
      {items.map((item, index) => (
        <Steps.Item key={item.title} data-testid={`item-${index}`} index={index}>
          <Steps.Trigger data-testid={`trigger-${index}`}>
            <Steps.Indicator data-testid={`indicator-${index}`}>{index + 1}</Steps.Indicator>
            <span>{item.title}</span>
          </Steps.Trigger>
          <Steps.Separator data-testid={`separator-${index}`} />
        </Steps.Item>
      ))}
    </Steps.List>

    {items.map((item, index) => (
      <Steps.Content key={item.title} data-testid={`content-${index}`} index={index}>
        {item.title} - {item.description}
      </Steps.Content>
    ))}

    <Steps.CompletedContent data-testid="completed-content">
      Steps Complete - Thank you for filling out the form!
    </Steps.CompletedContent>

    <div>
      <Steps.PrevTrigger data-testid="prev-trigger">Back</Steps.PrevTrigger>
      <Steps.NextTrigger data-testid="next-trigger">Next</Steps.NextTrigger>
    </div>

    <Steps.Progress data-testid="progress" />
  </Steps.Root>
)

const ItemStateLabel = component$(() => {
  const state = useStepsItemContext()
  return (
    <span data-testid="item-state">
      {state?.current ? 'current' : state?.completed ? 'completed' : 'incomplete'}:{state?.index}
    </span>
  )
})

export const ItemContextFixture = (props: Steps.RootProps) => (
  <Steps.Root count={2} {...props}>
    <Steps.List>
      {[0, 1].map((index) => (
        <Steps.Item key={index} index={index} data-testid={`item-${index}`}>
          <ItemStateLabel />
        </Steps.Item>
      ))}
    </Steps.List>
    <Steps.NextTrigger data-testid="next-trigger">Next</Steps.NextTrigger>
  </Steps.Root>
)
