import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Tooltip } from '@olaac/ui'
import { Info } from 'lucide-react'

const meta = {
  title: 'Componentes/Tooltip',
  component: Tooltip.Root,
  decorators: [
    (Story) => (
      <Tooltip.Provider delayDuration={300}>
        <Story />
      </Tooltip.Provider>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Texto de ayuda breve basado en [Radix Tooltip](https://www.radix-ui.com/primitives/docs/components/tooltip).
Requiere un \`Tooltip.Provider\` una vez, cerca de la raíz de la app.

**Criterio WCAG 1.4.13 Contenido al pasar el cursor o al enfocar.** El tooltip debe ser:
- **Descartable:** se cierra con <kbd>Esc</kbd> sin mover el foco.
- **Persistente:** si el puntero pasa sobre el tooltip, no desaparece (útil con lupa o zoom).
- **Disponible con teclado:** aparece también al enfocar el disparador con <kbd>Tab</kbd>, no solo al pasar el ratón.

Radix lo cumple y enlaza el texto con \`aria-describedby\`, así que el lector lo lee como descripción del control.

**Límites:** el tooltip *complementa*. Un botón de solo icono necesita igualmente su \`aria-label\`, y en pantallas táctiles no hay "hover".
No pongas en un tooltip información imprescindible ni elementos interactivos (para eso existe un *popover*).
        `,
      },
    },
  },
} satisfies Meta<typeof Tooltip.Root>

export default meta
type Story = StoryObj<typeof meta>

export const BotonConAyuda: Story = {
  name: 'Botón con ayuda',
  render: () => (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <Button variant="outline">Recalcular score</Button>
      </Tooltip.Trigger>
      <Tooltip.Content>Vuelve a ejecutar Lighthouse sobre la URL. Tarda unos 30 segundos.</Tooltip.Content>
    </Tooltip.Root>
  ),
}

export const IconoInformativo: Story = {
  name: 'Icono informativo',
  render: () => (
    <p className="m-0 flex items-center gap-1 text-sm text-gray-800">
      Score total
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <Button variant="ghost" size="icon" className="h-6 w-6" aria-label="Qué es el score total">
            <Info aria-hidden="true" />
          </Button>
        </Tooltip.Trigger>
        <Tooltip.Content>Promedio de accesibilidad, rendimiento, SEO y buenas prácticas.</Tooltip.Content>
      </Tooltip.Root>
    </p>
  ),
}
