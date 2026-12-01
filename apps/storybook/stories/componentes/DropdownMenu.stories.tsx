import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, DropdownMenu } from '@olaac/ui'
import { ChevronDown, Download, Pencil, Trash2 } from 'lucide-react'
import * as React from 'react'

const meta = {
  title: 'Componentes/DropdownMenu',
  component: DropdownMenu.Root,
  parameters: {
    docs: {
      description: {
        component: `
Menú de acciones basado en [Radix Dropdown Menu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu), que sigue el
[patrón Menu Button de la APG](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/).

**Semántica:** el disparador lleva \`aria-haspopup="menu"\` y \`aria-expanded\`; el contenido es \`role="menu"\` con \`role="menuitem"\`,
\`menuitemcheckbox\` o \`menuitemradio\`. Radix los pone por ti.

**Teclado:** <kbd>Enter</kbd>, <kbd>Espacio</kbd> o <kbd>↓</kbd> abre · <kbd>↑</kbd> <kbd>↓</kbd> recorren · escribir una letra salta · <kbd>Enter</kbd> activa · <kbd>Esc</kbd> cierra y devuelve el foco al disparador.

**Úsalo para acciones** (editar, descargar, eliminar). Para navegar entre páginas usa enlaces normales o \`NavigationMenu\`: \`role="menu"\` cambia el modo
de lectura de los lectores de pantalla y no es lo que esperan en una barra de navegación.

**Nota para el análisis con axe:** con la lista abierta, axe puede reportar \`aria-hidden-focus\`. Radix oculta el resto de la página con
\`aria-hidden\` y atrapa el foco dentro de la lista; el disparador sigue siendo enfocable en el DOM, pero no se puede llegar a él mientras la lista
está abierta. Es un buen ejemplo de por qué un resultado automático hay que **interpretarlo**: comprueba con teclado que el foco no escapa.
        `,
      },
    },
  },
} satisfies Meta<typeof DropdownMenu.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Acciones: Story = {
  render: () => (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline">
          Acciones del sitio
          <ChevronDown aria-hidden="true" />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start">
        <DropdownMenu.Label>www.ejemplo.gob.mx</DropdownMenu.Label>
        <DropdownMenu.Item>
          <Pencil aria-hidden="true" /> Editar datos
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          <Download aria-hidden="true" /> Descargar informe
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item className="text-a11y-error data-[highlighted]:bg-red-50 data-[highlighted]:text-a11y-error">
          <Trash2 aria-hidden="true" /> Eliminar del monitoreo
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  ),
}

function DemoOpciones() {
  const [columnas, setColumnas] = React.useState({ seo: true, rendimiento: false })
  const [orden, setOrden] = React.useState('score')
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="outline">
          Vista de la tabla
          <ChevronDown aria-hidden="true" />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" className="w-56">
        <DropdownMenu.Label>Columnas visibles</DropdownMenu.Label>
        <DropdownMenu.CheckboxItem
          checked={columnas.seo}
          onCheckedChange={(v) => setColumnas((c) => ({ ...c, seo: v }))}
          onSelect={(e) => e.preventDefault()}
        >
          SEO
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.CheckboxItem
          checked={columnas.rendimiento}
          onCheckedChange={(v) => setColumnas((c) => ({ ...c, rendimiento: v }))}
          onSelect={(e) => e.preventDefault()}
        >
          Rendimiento
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.Separator />
        <DropdownMenu.Label>Ordenar por</DropdownMenu.Label>
        <DropdownMenu.RadioGroup value={orden} onValueChange={setOrden}>
          <DropdownMenu.RadioItem value="score">Score</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="fecha">Fecha de medición</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  )
}

export const OpcionesMarcables: Story = {
  name: 'Opciones marcables',
  parameters: {
    docs: {
      description: {
        story:
          'Las casillas (`menuitemcheckbox`) y los radios (`menuitemradio`) anuncian su estado: "SEO, marcado". El estado se ve con ✓ o ●, no solo con color. Con `onSelect={(e) => e.preventDefault()}` el menú sigue abierto al marcar, para poder cambiar varias opciones seguidas.',
      },
    },
  },
  render: () => <DemoOpciones />,
}
