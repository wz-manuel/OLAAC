import type { Meta, StoryObj } from '@storybook/react-vite'
import { OlaacLogo } from '@olaac/ui'

const meta = {
  title: 'Componentes/OlaacLogo',
  component: OlaacLogo,
  args: { variant: 'full' },
  argTypes: { variant: { control: 'inline-radio', options: ['full', 'symbol'] } },
  parameters: {
    docs: {
      description: {
        component: `
Logo oficial en SVG, dibujado en línea para que escale sin perder nitidez y no dependa de una petición de imagen.

**Criterio WCAG 1.1.1 Contenido no textual:** el SVG tiene \`role="img"\` y \`aria-label="OLAAC — Observatorio Latinoamericano de Accesibilidad"\`.

**Si el logo está dentro de un enlace al inicio**, el nombre del enlace sale del \`aria-label\` del SVG. No añadas además un texto
"Logo de…": el lector ya anuncia "imagen" o "enlace".

**Si es puramente decorativo** (por ejemplo, repetido junto al nombre escrito), pasa \`aria-hidden="true"\` y elimina \`role\`.
        `,
      },
    },
  },
} satisfies Meta<typeof OlaacLogo>

export default meta
type Story = StoryObj<typeof meta>

export const Completo: Story = {}
export const Simbolo: Story = { name: 'Símbolo', args: { variant: 'symbol', width: 80, height: 80 } }

export const EnlaceAlInicio: Story = {
  name: 'Como enlace al inicio',
  render: () => (
    <a href="https://olaac.org" className="inline-block rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc]">
      <OlaacLogo />
    </a>
  ),
}
