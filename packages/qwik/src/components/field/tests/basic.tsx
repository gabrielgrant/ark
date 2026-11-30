import { Field } from '../index.ts'

export const AutoresizeFixture = (props: { autoresize?: boolean }) => (
  <Field.Root>
    <Field.Textarea
      data-testid="textarea"
      autoresize={props.autoresize}
      rows={1}
      style={{ width: '200px', boxSizing: 'border-box', overflow: 'hidden' }}
    />
  </Field.Root>
)
