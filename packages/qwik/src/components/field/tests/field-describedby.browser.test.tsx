import { expect, it } from 'vitest'
import { render } from 'vitest-browser-qwik'
import { ComponentUnderTest as ColorPickerUnderTest } from '../../color-picker/tests/basic.tsx'
import { ComponentUnderTest as FileUploadUnderTest } from '../../file-upload/tests/basic.tsx'
import { ComponentUnderTest as PinInputUnderTest } from '../../pin-input/tests/basic.tsx'
import { ComponentUnderTest as RatingGroupUnderTest } from '../../rating-group/tests/basic.tsx'
import { ComponentUnderTest as SelectUnderTest } from '../../select/tests/basic.tsx'
import { ComponentUnderTest as SignaturePadUnderTest } from '../../signature-pad/tests/basic.tsx'
import { ComponentUnderTest as TagsInputUnderTest } from '../../tags-input/tests/basic.tsx'
import { TagsInput } from '../../tags-input/index.ts'
import { Field } from '../index.ts'

const helperId = (root: HTMLElement) => root.querySelector('[data-part="helper-text"]')?.id

const describedBy = (root: HTMLElement, testId: string) =>
  root.querySelector(`[data-testid="${testId}"]`)?.getAttribute('aria-describedby')

const cases: Array<[string, string[]]> = [
  ['color-picker', ['hex-input', 'trigger']],
  ['file-upload', ['dropzone', 'trigger']],
  ['pin-input', ['control']],
  ['rating-group', ['control', 'item-1']],
  ['select', ['trigger']],
  ['signature-pad', ['control']],
  ['tags-input', ['input']],
]

const Fixture = (props: { name: string }) => {
  const children = (
    <>
      <Field.HelperText>Helper</Field.HelperText>
      {props.name === 'color-picker' && <ColorPickerUnderTest />}
      {props.name === 'file-upload' && <FileUploadUnderTest />}
      {props.name === 'pin-input' && <PinInputUnderTest />}
      {props.name === 'rating-group' && <RatingGroupUnderTest />}
      {props.name === 'select' && <SelectUnderTest />}
      {props.name === 'signature-pad' && <SignaturePadUnderTest />}
      {props.name === 'tags-input' && <TagsInputUnderTest />}
    </>
  )
  return <Field.Root>{children}</Field.Root>
}

for (const [name, testIds] of cases) {
  it(`${name}: parts inside Field.Root point aria-describedby at the helper text`, async () => {
    const screen = await render(<Fixture name={name} />)
    const root = screen.container as HTMLElement

    await expect.poll(() => helperId(root)).toBeTruthy()
    for (const testId of testIds) {
      await expect.poll(() => describedBy(root, testId)).toBe(helperId(root))
    }
  })
}

it('a consumer aria-describedby wins over the field value', async () => {
  const screen = await render(
    <Field.Root>
      <Field.HelperText>Helper</Field.HelperText>
      <TagsInput.Root>
        <TagsInput.Control>
          <TagsInput.Input data-testid="input" aria-describedby="mine" />
        </TagsInput.Control>
      </TagsInput.Root>
    </Field.Root>,
  )
  const root = screen.container as HTMLElement

  await expect.poll(() => helperId(root)).toBeTruthy()
  await new Promise((resolve) => setTimeout(resolve, 100))
  expect(describedBy(root, 'input')).toBe('mine')
})
