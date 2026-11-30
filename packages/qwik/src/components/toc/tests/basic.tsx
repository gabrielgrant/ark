import { $, component$, useSignal } from '@qwik.dev/core'
import { Toc } from '../index.ts'

export const items = [
  { value: 'introduction', depth: 2 },
  { value: 'getting-started', depth: 2 },
  { value: 'installation', depth: 2 },
  { value: 'usage', depth: 2 },
  { value: 'api-reference', depth: 2 },
]

export const ComponentUnderTest = (props: Omit<Toc.RootProps, 'items'>) => (
  <Toc.Root items={items} {...props}>
    <Toc.Content>
      <h2 id="introduction">Introduction</h2>
      <h2 id="getting-started">Getting Started</h2>
      <h2 id="installation">Installation</h2>
      <h2 id="usage">Usage</h2>
      <h2 id="api-reference">API Reference</h2>
    </Toc.Content>
    <Toc.Nav>
      <Toc.Title>On this page</Toc.Title>
      <Toc.Indicator data-testid="indicator" />
      <Toc.List>
        {items.map((item) => (
          <Toc.Item key={item.value} item={item}>
            <Toc.Link href={`#${item.value}`}>{item.value.replace(/-/g, ' ')}</Toc.Link>
          </Toc.Item>
        ))}
      </Toc.List>
    </Toc.Nav>
  </Toc.Root>
)

export const ScrollFixture = component$<{ multiple?: boolean }>((props) => {
  const changes = useSignal<string[][]>([])
  return (
    <>
      <output data-testid="changes">{changes.value.map((ids) => ids.join('+')).join('|')}</output>
      <Toc.Root
        items={items}
        multiple={props.multiple ?? false}
        autoScroll={false}
        scrollBehavior="instant"
        onActiveChange$={$((details) => {
          changes.value = [...changes.value, details.activeIds]
        })}
      >
        <Toc.Content>
          {items.map((item) => (
            <section key={item.value} style={{ height: '1200px' }}>
              <h2 id={item.value}>{item.value}</h2>
            </section>
          ))}
        </Toc.Content>
        <Toc.Nav style={{ position: 'fixed', top: '0', right: '0' }}>
          <Toc.Title>On this page</Toc.Title>
          <Toc.List>
            {items.map((item) => (
              <Toc.Item key={item.value} item={item}>
                <Toc.Link href={`#${item.value}`} data-testid={`link-${item.value}`}>
                  {item.value}
                </Toc.Link>
              </Toc.Item>
            ))}
          </Toc.List>
        </Toc.Nav>
      </Toc.Root>
    </>
  )
})
