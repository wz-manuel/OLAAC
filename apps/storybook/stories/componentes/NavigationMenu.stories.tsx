import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavigationMenu } from '@olaac/ui'

const meta = {
  title: 'Componentes/NavigationMenu',
  component: NavigationMenu.Root,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Navegación principal con submenús, basada en [Radix Navigation Menu](https://www.radix-ui.com/primitives/docs/components/navigation-menu).

**Semántica:** renderiza \`<nav>\` con una lista de enlaces. Los submenús se abren con botones que llevan \`aria-expanded\`
(patrón [Disclosure Navigation Menu de la APG](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)).
**No** usa \`role="menu"\`: en una navegación, los lectores deben poder recorrer los enlaces con normalidad.

**Teclado:** <kbd>Tab</kbd> recorre los elementos · <kbd>Enter</kbd> o <kbd>Espacio</kbd> abre un submenú · <kbd>↓</kbd> entra en él · <kbd>Esc</kbd> lo cierra.

**Criterios WCAG**
- **1.3.1 y 2.4.1:** ponle \`aria-label\` al \`NavigationMenu.Root\` (por ejemplo, "Principal") si hay más de un \`<nav>\` en la página.
- **Página actual:** usa \`active\` en \`NavigationMenu.Link\`. Radix añade \`aria-current="page"\` y el estilo la subraya.
- **2.4.4:** los textos de los enlaces deben tener sentido fuera de contexto.

**Nota para el análisis con axe:** con un submenú abierto, axe puede reportar \`aria-hidden-focus\` sobre un \`<span>\` interno de Radix.
Es un "guardián de foco": un elemento invisible que, al recibir el foco con <kbd>Tab</kbd>, lo redirige al contenido del submenú. Compruébalo con teclado:
el foco nunca se queda en él.
        `,
      },
    },
  },
} satisfies Meta<typeof NavigationMenu.Root>

export default meta
type Story = StoryObj<typeof meta>

const herramientas = [
  { href: '#scores', titulo: 'Scores', texto: 'Ranking de accesibilidad de sitios públicos.' },
  { href: '#evaluadores', titulo: 'Evaluadores automáticos', texto: 'Comparativa de herramientas de prueba.' },
  { href: '#distintivo', titulo: 'Distintivo', texto: 'Certifica la accesibilidad de tu sitio.' },
]

export const Principal: Story = {
  render: () => (
    <div className="min-h-[260px]">
      <NavigationMenu.Root aria-label="Principal">
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="#inicio" active>
              Inicio
            </NavigationMenu.Link>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger>Herramientas</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <ul className="m-0 grid w-[360px] list-none gap-1 p-0">
                {herramientas.map((h) => (
                  <li key={h.href}>
                    <NavigationMenu.Link
                      href={h.href}
                      className="block h-auto w-full rounded-md p-3 font-normal hover:bg-brand-50"
                    >
                      <span className="block text-sm font-semibold text-brand-900">{h.titulo}</span>
                      <span className="block text-sm text-gray-700">{h.texto}</span>
                    </NavigationMenu.Link>
                  </li>
                ))}
              </ul>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="#academia">Academia</NavigationMenu.Link>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="#voluntariado">Voluntariado</NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>
    </div>
  ),
}
