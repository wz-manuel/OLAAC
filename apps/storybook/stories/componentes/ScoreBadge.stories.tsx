import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScoreBadge } from '@olaac/ui'

const meta = {
  title: 'Componentes/ScoreBadge',
  component: ScoreBadge,
  args: { score: 87, size: 'md', showLabel: true },
  argTypes: {
    score: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  parameters: {
    docs: {
      description: {
        component: `
Círculo que muestra un score de accesibilidad de 0 a 100 con su color y etiqueta (Crítico, Deficiente, Moderado, Bueno, Excelente).

**Criterios WCAG**
- **1.1.1 Contenido no textual:** el conjunto se expone como \`role="img"\` con un \`aria-label\` completo:
  *"Score de accesibilidad: 87 de 100 — Bueno"*. Las piezas visuales internas llevan \`aria-hidden\` para que no se lean dos veces.
- **1.4.1 Uso del color:** el color nunca va solo; el número y la etiqueta transmiten lo mismo.
- **1.4.3 Contraste:** todos los colores de la escala tienen ≥ 4.5:1 con el número en blanco.

**Escala:** 0–49 crítico · 50–64 deficiente · 65–79 moderado · 80–89 bueno · 90–100 excelente.
        `,
      },
    },
  },
} satisfies Meta<typeof ScoreBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Interactivo: Story = {}

export const Escala: Story = {
  render: () => (
    <div className="flex gap-6">
      {[32, 58, 72, 85, 97].map((s) => (
        <ScoreBadge key={s} score={s} />
      ))}
    </div>
  ),
}

export const Tamaños: Story = {
  render: () => (
    <div className="flex items-end gap-6">
      <ScoreBadge score={91} size="sm" />
      <ScoreBadge score={91} size="md" />
      <ScoreBadge score={91} size="lg" />
    </div>
  ),
}

export const EtiquetaPersonalizada: Story = {
  args: { score: 100, label: 'Distintivo Diamante' },
}
