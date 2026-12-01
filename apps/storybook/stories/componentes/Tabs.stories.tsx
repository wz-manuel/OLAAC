import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from '@olaac/ui'

const meta = {
  title: 'Componentes/Tabs',
  component: Tabs.Root,
  parameters: {
    docs: {
      description: {
        component: `
Pestañas basadas en [Radix Tabs](https://www.radix-ui.com/primitives/docs/components/tabs), que siguen el
[patrón Tabs de la APG](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

\`\`\`tsx
import { Tabs } from '@olaac/ui'
<Tabs.Root defaultValue="resumen">
  <Tabs.List aria-label="Informe de auditoría">
    <Tabs.Trigger value="resumen">Resumen</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="resumen">…</Tabs.Content>
</Tabs.Root>
\`\`\`

**Semántica:** \`role="tablist"\`, \`role="tab"\` con \`aria-selected\` y \`aria-controls\`, y \`role="tabpanel"\` con \`aria-labelledby\`. Radix los pone por ti.

**Teclado:** <kbd>Tab</kbd> entra a la pestaña activa (solo una parada) · <kbd>←</kbd> <kbd>→</kbd> cambian de pestaña · <kbd>Inicio</kbd>/<kbd>Fin</kbd> van a la primera o la última · <kbd>Tab</kbd> otra vez pasa al panel.

**Criterios WCAG**
- **4.1.2:** la \`Tabs.List\` necesita \`aria-label\` para que el lector diga de qué son las pestañas.
- **1.4.1 Uso del color:** la pestaña activa se distingue por un subrayado de 3 px y texto en negrita, no solo por el color.
- **¿Pestañas o enlaces?** Si cada "pestaña" cambia la URL, son enlaces de navegación, no tabs.
        `,
      },
    },
  },
} satisfies Meta<typeof Tabs.Root>

export default meta
type Story = StoryObj<typeof meta>

export const InformeDeAuditoria: Story = {
  name: 'Informe de auditoría',
  render: () => (
    <Tabs.Root defaultValue="resumen" className="w-[520px]">
      <Tabs.List aria-label="Informe de auditoría">
        <Tabs.Trigger value="resumen">Resumen</Tabs.Trigger>
        <Tabs.Trigger value="problemas">Problemas (14)</Tabs.Trigger>
        <Tabs.Trigger value="historial">Historial</Tabs.Trigger>
        <Tabs.Trigger value="exportar" disabled>
          Exportar
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="resumen">
        <p className="m-0 text-sm text-gray-800">El sitio obtuvo 72 de 100 en accesibilidad. Hay 3 problemas críticos.</p>
      </Tabs.Content>
      <Tabs.Content value="problemas">
        <ul className="m-0 list-disc pl-5 text-sm text-gray-800">
          <li>Imágenes sin texto alternativo (6)</li>
          <li>Campos de formulario sin etiqueta (5)</li>
          <li>Contraste insuficiente (3)</li>
        </ul>
      </Tabs.Content>
      <Tabs.Content value="historial">
        <p className="m-0 text-sm text-gray-800">Sep: 64 · Oct: 68 · Nov: 72</p>
      </Tabs.Content>
    </Tabs.Root>
  ),
}
