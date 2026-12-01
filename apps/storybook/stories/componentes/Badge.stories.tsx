import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@olaac/ui'

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Publicado' },
  argTypes: {
    variant: { control: 'select', options: ['default', 'secondary', 'destructive', 'outline', 'success'] },
  },
  parameters: {
    docs: {
      description: {
        component: `
Etiqueta corta de estado (por ejemplo, el estado de un ticket o de una auditoría). Es un \`<span>\` no interactivo.

**Criterios WCAG**
- **1.4.3 Contraste mínimo:** el texto es pequeño (12 px), así que necesita 4.5:1. Revisa el panel *Accessibility* en cada variante.
- **1.4.1 Uso del color:** el estado debe quedar claro **por el texto**, no solo por el color.

**Historia de una corrección:** hasta diciembre de 2026 la variante \`success\` usaba \`bg-green-600\` con texto blanco (3.30:1), que
**no alcanza 4.5:1** para texto de 12 px. Se cambió a \`bg-a11y-success\` (\`#1a7a4a\`, 5.35:1). En la web, esto afecta a la etiqueta
"Resuelto" de los tickets. La versión anterior se conserva en *Antipatrones → Etiqueta de estado con poco contraste*.
        `,
      },
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Predeterminado: Story = {}

export const Variantes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Publicado</Badge>
      <Badge variant="secondary">Borrador</Badge>
      <Badge variant="outline">En revisión</Badge>
      <Badge variant="destructive">Rechazado</Badge>
    </div>
  ),
}

export const Exito: Story = {
  name: 'Éxito',
  args: { variant: 'success', children: 'Resuelto' },
}
