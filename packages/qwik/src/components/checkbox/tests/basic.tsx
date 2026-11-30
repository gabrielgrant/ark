import { Checkbox } from '../index.ts'

export const ComponentUnderTest = (props: Checkbox.RootProps) => (
  <Checkbox.Root {...props}>
    <Checkbox.Label>Checkbox</Checkbox.Label>
    <Checkbox.Control data-testid="control">
      <Checkbox.Indicator>✓</Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
)

const fruits = ['apple', 'banana', 'cherry']

export const GroupFixture = (props: Checkbox.GroupProps) => (
  <Checkbox.Group data-testid="group" {...props}>
    {fruits.map((fruit) => (
      <Checkbox.Root key={fruit} value={fruit} data-testid={`root-${fruit}`}>
        <Checkbox.Label>{fruit}</Checkbox.Label>
        <Checkbox.Control data-testid={`control-${fruit}`}>
          <Checkbox.Indicator>✓</Checkbox.Indicator>
        </Checkbox.Control>
        <Checkbox.HiddenInput data-testid={`input-${fruit}`} />
      </Checkbox.Root>
    ))}
  </Checkbox.Group>
)
