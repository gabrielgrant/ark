import { ssrRenderToDom } from '@qwik.dev/core/testing'
import { describe, expect, it } from 'vitest'
import { Checkbox } from '../../checkbox/index.ts'
import { Field } from '../index.ts'
import { AutoresizeFixture } from './basic.tsx'

const ComponentUnderTest = (props: Field.RootProps) => (
  <Field.Root {...props}>
    <Field.Label>Label</Field.Label>
    <Field.Input data-testid="input" />
    <Field.HelperText>Some helper text</Field.HelperText>
    <Field.ErrorText>Error text</Field.ErrorText>
    <Field.RequiredIndicator data-testid="indicator" />
  </Field.Root>
)

describe('Field', () => {
  it('wires label, input and data attributes', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

    const root = document.querySelector('[data-part="root"]')
    const label = document.querySelector('[data-part="label"]')
    const input = document.querySelector('[data-testid="input"]') as HTMLInputElement

    expect(root?.getAttribute('role')).toBe('group')
    expect(label?.getAttribute('for')).toBe(input?.id)
    expect(input?.hasAttribute('disabled')).toBe(false)
  })

  it('reflects disabled/invalid/required states', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest disabled invalid required />, {
      qwikLoader: true,
    })

    const input = document.querySelector('[data-testid="input"]') as HTMLInputElement
    expect(input?.hasAttribute('disabled')).toBe(true)
    expect(input?.getAttribute('aria-invalid')).toBe('true')
    expect(input?.hasAttribute('required')).toBe(true)
    expect(document.querySelector('[data-part="error-text"]')).toBeTruthy()
    expect(document.querySelector('[data-testid="indicator"]')?.textContent).toBe('*')
  })

  it('hides error text and indicator when valid and optional', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

    expect(document.querySelector('[data-part="error-text"]')).toBeFalsy()
    expect(document.querySelector('[data-testid="indicator"]')).toBeFalsy()
  })

  it('propagates field state into an embedded checkbox', async () => {
    const { document } = await ssrRenderToDom(
      <Field.Root disabled invalid>
        <Checkbox.Root>
          <Checkbox.Label>Agree</Checkbox.Label>
          <Checkbox.Control data-testid="control" />
          <Checkbox.HiddenInput data-testid="hidden-input" />
        </Checkbox.Root>
      </Field.Root>,
      { qwikLoader: true },
    )

    const control = document.querySelector('[data-testid="control"]')
    const input = document.querySelector('[data-testid="hidden-input"]') as HTMLInputElement
    expect(control?.hasAttribute('data-disabled')).toBe(true)
    expect(input?.hasAttribute('disabled')).toBe(true)
    expect(input?.getAttribute('aria-invalid')).toBe('true')
  })

  it('puts ids.root on the root and ids.control on the control', async () => {
    const { document } = await ssrRenderToDom(
      <Field.Root ids={{ root: 'my-root', control: 'my-control' }}>
        <Field.Label>Label</Field.Label>
        <Field.Input data-testid="input" />
      </Field.Root>,
      { qwikLoader: true },
    )

    const root = document.querySelector('[data-part="root"]')
    const label = document.querySelector('[data-part="label"]')
    const input = document.querySelector('[data-testid="input"]') as HTMLInputElement
    expect(root?.id).toBe('my-root')
    expect(input.id).toBe('my-control')
    expect(label?.getAttribute('for')).toBe('my-control')
  })

  it('uses distinct default ids for root and control', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest id="abc" />, { qwikLoader: true })

    expect(document.querySelector('[data-part="root"]')?.id).toBe('field::abc')
    expect((document.querySelector('[data-testid="input"]') as HTMLInputElement).id).toBe('abc')
  })

  it('omits aria-describedby when there is no helper or error text yet', async () => {
    const { document } = await ssrRenderToDom(<ComponentUnderTest />, { qwikLoader: true })

    expect(document.querySelector('[data-testid="input"]')?.hasAttribute('aria-describedby')).toBe(false)
  })

  it('scopes ids per Field.Item so each label points at its own control', async () => {
    const { document } = await ssrRenderToDom(
      <Field.Root>
        <Field.Item value="a">
          <Field.Label data-testid="label-a">A</Field.Label>
          <Field.Input data-testid="input-a" />
        </Field.Item>
        <Field.Item value="b">
          <Field.Label data-testid="label-b">B</Field.Label>
          <Field.Input data-testid="input-b" />
        </Field.Item>
      </Field.Root>,
      { qwikLoader: true },
    )

    const inputA = document.querySelector('[data-testid="input-a"]') as HTMLInputElement
    const inputB = document.querySelector('[data-testid="input-b"]') as HTMLInputElement
    const labelA = document.querySelector('[data-testid="label-a"]')
    const labelB = document.querySelector('[data-testid="label-b"]')

    expect(inputA.id).toMatch(/^field::.+::item::a$/)
    expect(inputB.id).toMatch(/^field::.+::item::b$/)
    expect(labelA?.getAttribute('for')).toBe(inputA.id)
    expect(labelB?.getAttribute('for')).toBe(inputB.id)
    expect(labelA?.id).toBe(`${inputA.id}::label`)
    expect(inputA.getAttribute('data-part')).toBe('input')
  })

  it('keeps the parent field state inside a Field.Item', async () => {
    const { document } = await ssrRenderToDom(
      <Field.Root disabled invalid>
        <Field.Item value="a">
          <Field.Input data-testid="input-a" />
        </Field.Item>
      </Field.Root>,
      { qwikLoader: true },
    )

    const input = document.querySelector('[data-testid="input-a"]') as HTMLInputElement
    expect(input.hasAttribute('disabled')).toBe(true)
    expect(input.getAttribute('aria-invalid')).toBe('true')
  })

  it('disables native resizing on an autoresize textarea and does not leak the prop', async () => {
    const on = await ssrRenderToDom(<AutoresizeFixture autoresize />, { qwikLoader: true })
    const textarea = on.document.querySelector('[data-testid="textarea"]') as HTMLTextAreaElement
    expect(textarea.getAttribute('style')).toContain('resize:none')
    expect(textarea.hasAttribute('autoresize')).toBe(false)

    const off = await ssrRenderToDom(<AutoresizeFixture />, { qwikLoader: true })
    const plain = off.document.querySelector('[data-testid="textarea"]') as HTMLTextAreaElement
    expect(plain.getAttribute('style') ?? '').not.toContain('resize')
  })
})
