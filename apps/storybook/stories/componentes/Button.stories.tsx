import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@olaac/ui'
import { Download, Trash2, X } from 'lucide-react'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Enviar auditoría' },
  argTypes: {
    variant: { control: 'select', options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'] },
    size: { control: 'select', options: ['default', 'sm', 'lg', 'icon'] },
    asChild: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component: `
Botón base del sistema. Renderiza un \`<button>\` nativo, así que **ya es enfocable, se activa con Enter y Espacio y el
lector lo anuncia como "botón"**, sin ARIA adicional.

**Criterios WCAG**
- **2.4.7 Foco visible:** anillo \`#005fcc\` con \`focus-visible\`.
- **4.1.2 Nombre, función, valor:** el texto del botón es su nombre accesible. Los botones de solo icono necesitan \`aria-label\`.
- **2.5.8 Tamaño del objetivo (mínimo):** 40 px de alto en tamaño por defecto (WCAG pide al menos 24×24 px).

**Teclado:** <kbd>Tab</kbd> para llegar, <kbd>Enter</kbd> o <kbd>Espacio</kbd> para activar.

**¿Botón o enlace?** Si *lleva a otra página*, es un enlace (\`<a href>\`). Si *hace algo* (enviar, abrir, borrar), es un botón.
Para un enlace con aspecto de botón usa \`asChild\`: \`<Button asChild><a href="/scores">Ver scores</a></Button>\`.
        `,
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primario: Story = {}

export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      <Button {...args} variant="default">Primario</Button>
      <Button {...args} variant="secondary">Secundario</Button>
      <Button {...args} variant="outline">Contorno</Button>
      <Button {...args} variant="ghost">Fantasma</Button>
      <Button {...args} variant="link">Enlace</Button>
      <Button {...args} variant="destructive">Eliminar</Button>
    </div>
  ),
}

export const Tamaños: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="default">Normal</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono decorativo',
  parameters: {
    docs: {
      description: {
        story:
          'Cuando hay texto visible, el icono es decorativo: lleva `aria-hidden="true"` para que el lector no lo anuncie dos veces.',
      },
    },
  },
  render: () => (
    <Button>
      <Download aria-hidden="true" />
      Descargar informe
    </Button>
  ),
}

export const SoloIcono: Story = {
  name: 'Solo icono (con aria-label)',
  parameters: {
    docs: {
      description: {
        story:
          'Sin texto visible, el botón **necesita** `aria-label`; si no, el lector solo dice "botón". Comprueba en el panel *Accessibility* que pasa la regla `button-name`.',
      },
    },
  },
  render: () => (
    <div className="flex gap-2">
      <Button size="icon" variant="outline" aria-label="Cerrar">
        <X aria-hidden="true" />
      </Button>
      <Button size="icon" variant="destructive" aria-label="Eliminar sitio">
        <Trash2 aria-hidden="true" />
      </Button>
    </div>
  ),
}

export const Deshabilitado: Story = {
  args: { disabled: true },
  parameters: {
    docs: {
      description: {
        story:
          'Un botón `disabled` sale del orden de tabulación y el lector lo anuncia como "atenuado". WCAG exime del contraste a los controles inactivos, pero explica en el texto cercano **por qué** no está disponible.',
      },
    },
  },
}

export const ComoEnlace: Story = {
  name: 'Como enlace (asChild)',
  render: () => (
    <Button asChild variant="outline">
      <a href="https://olaac.org/scores">Ver ranking de scores</a>
    </Button>
  ),
}
