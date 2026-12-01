import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Toast } from '@olaac/ui'
import * as React from 'react'

const meta = {
  title: 'Componentes/Toast',
  component: Toast.Root,
  parameters: {
    docs: {
      description: {
        component: `
Notificación temporal basada en [Radix Toast](https://www.radix-ui.com/primitives/docs/components/toast).
En la web se usa para confirmar el envío de una URL a auditar (\`solicitar-url-form.tsx\`).

**Criterios WCAG**
- **4.1.3 Mensajes de estado:** Radix anuncia el toast mediante una región \`aria-live\` **sin mover el foco**: quien usa lector de pantalla se entera aunque esté en otro lugar.
- **2.2.1 Tiempo ajustable:** el temporizador se detiene al pasar el ratón o al enfocar el toast. Aun así, usa duraciones generosas (≥ 8 s) y
  **nunca pongas en un toast información o acciones que solo estén ahí**: también debe estar en la página.
- **2.1.1 Teclado:** <kbd>F8</kbd> lleva el foco a la zona de notificaciones; <kbd>Esc</kbd> cierra la notificación enfocada.

**\`type\`:** \`"foreground"\` (predeterminado) se anuncia de inmediato; \`"background"\` espera a que el lector termine. Usa \`background\` para avisos no urgentes.

**\`Toast.Close\`:** sin hijos muestra una ✕ con el texto oculto "Cerrar notificación".
        `,
      },
    },
  },
} satisfies Meta<typeof Toast.Root>

export default meta
type Story = StoryObj<typeof meta>

function Demo() {
  const [abierto, setAbierto] = React.useState(false)
  return (
    <Toast.Provider swipeDirection="right" duration={10_000}>
      <Button
        onClick={() => {
          setAbierto(false)
          window.setTimeout(() => setAbierto(true), 50)
        }}
      >
        Solicitar auditoría
      </Button>
      <Toast.Root open={abierto} onOpenChange={setAbierto}>
        <div className="flex-1 space-y-1">
          <Toast.Title>Solicitud recibida</Toast.Title>
          <Toast.Description>
            Tu folio es <span className="font-mono font-semibold text-gray-900">OLAAC-2026-0142</span>. Te avisaremos por correo.
          </Toast.Description>
        </div>
        <Toast.Close />
      </Toast.Root>
      <Toast.Viewport />
    </Toast.Provider>
  )
}

export const Confirmacion: Story = {
  name: 'Confirmación',
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, iframeHeight: 260 } } },
  render: () => (
    <div className="grid min-h-[240px] place-items-center">
      <Demo />
    </div>
  ),
}
