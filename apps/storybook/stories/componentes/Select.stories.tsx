import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label, Select } from '@olaac/ui'

const meta = {
  title: 'Componentes/Select',
  component: Select.Root,
  parameters: {
    docs: {
      description: {
        component: `
Lista desplegable basada en [Radix Select](https://www.radix-ui.com/primitives/docs/components/select), que sigue el
[patrón Combobox (solo selección) de la APG](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/).

\`\`\`tsx
import { Label, Select } from '@olaac/ui'
<Label htmlFor="pais">País</Label>
<Select.Root>
  <Select.Trigger id="pais"><Select.Value placeholder="Elige un país" /></Select.Trigger>
  <Select.Content>
    <Select.Item value="mx">México</Select.Item>
  </Select.Content>
</Select.Root>
\`\`\`

**Teclado:** <kbd>Enter</kbd>, <kbd>Espacio</kbd> o <kbd>↓</kbd> abre · <kbd>↑</kbd> <kbd>↓</kbd> recorren · escribir una letra salta a la opción · <kbd>Enter</kbd> elige · <kbd>Esc</kbd> cierra y devuelve el foco.

**Criterios WCAG**
- **1.3.1 y 4.1.2:** asocia un \`Label\` al \`Select.Trigger\` con \`id\`/\`htmlFor\`. El placeholder no es una etiqueta.
- **1.4.11:** el borde del disparador es \`gray-500\` (4.83:1), visible como límite del control.
- **1.4.1:** la opción elegida se marca con un ✓, no solo con color.

**¿Hace falta?** Un \`<select>\` nativo es plenamente accesible y funciona mejor en móviles. Usa este componente cuando necesites grupos con
estilos propios o coherencia visual con el resto del sistema.

**Nota para el análisis con axe:** con la lista abierta, axe puede reportar \`aria-hidden-focus\`. Radix oculta el resto de la página con
\`aria-hidden\` y atrapa el foco dentro de la lista; el disparador sigue siendo enfocable en el DOM, pero no se puede llegar a él mientras la lista
está abierta. Es un buen ejemplo de por qué un resultado automático hay que **interpretarlo**: comprueba con teclado que el foco no escapa.
        `,
      },
    },
  },
} satisfies Meta<typeof Select.Root>

export default meta
type Story = StoryObj<typeof meta>

export const ConEtiqueta: Story = {
  name: 'Con etiqueta',
  render: () => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="pais">País del sitio</Label>
      <Select.Root>
        <Select.Trigger id="pais">
          <Select.Value placeholder="Elige un país" />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="ar">Argentina</Select.Item>
          <Select.Item value="cl">Chile</Select.Item>
          <Select.Item value="co">Colombia</Select.Item>
          <Select.Item value="mx">México</Select.Item>
          <Select.Item value="pe">Perú</Select.Item>
        </Select.Content>
      </Select.Root>
    </div>
  ),
}

export const ConGrupos: Story = {
  name: 'Con grupos',
  render: () => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="criterio">Criterio WCAG</Label>
      <Select.Root defaultValue="1.4.3">
        <Select.Trigger id="criterio">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.Label>Perceptible</Select.Label>
            <Select.Item value="1.1.1">1.1.1 Contenido no textual</Select.Item>
            <Select.Item value="1.4.3">1.4.3 Contraste mínimo</Select.Item>
          </Select.Group>
          <Select.Separator />
          <Select.Group>
            <Select.Label>Operable</Select.Label>
            <Select.Item value="2.1.1">2.1.1 Teclado</Select.Item>
            <Select.Item value="2.4.7">2.4.7 Foco visible</Select.Item>
          </Select.Group>
        </Select.Content>
      </Select.Root>
    </div>
  ),
}
