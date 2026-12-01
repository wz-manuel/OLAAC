import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, useAnnounce, useFocusTrap, useReducedMotion } from '@olaac/ui'
import * as React from 'react'

const meta = {
  title: 'Hooks/Accesibilidad',
  parameters: {
    docs: {
      description: {
        component: `
Hooks de React para resolver necesidades de accesibilidad que los componentes por sí solos no cubren.

| Hook | Para qué sirve | WCAG |
|---|---|---|
| \`useAnnounce()\` | Anunciar cambios dinámicos al lector de pantalla mediante una región \`aria-live\` | 4.1.3 Mensajes de estado |
| \`useFocusTrap(activo)\` | Mantener el foco dentro de un contenedor propio (no Radix) | 2.1.2 Sin trampa de teclado |
| \`useReducedMotion()\` | Saber si la persona pidió reducir el movimiento | 2.3.3 Animación desde interacciones |
        `,
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

function DemoAnnounce() {
  const { announce } = useAnnounce()
  const [n, setN] = React.useState(0)
  return (
    <div className="grid w-96 gap-3">
      <p className="m-0 text-sm text-gray-700">
        Activa tu lector de pantalla y pulsa el botón. Oirás el mensaje aunque el foco siga en el botón.
      </p>
      <Button
        onClick={() => {
          const total = n + 1
          setN(total)
          announce(`Sitio agregado. Tienes ${total} ${total === 1 ? 'sitio' : 'sitios'} en monitoreo.`)
        }}
      >
        Agregar sitio al monitoreo
      </Button>
      <p className="m-0 text-sm text-gray-700">Sitios en monitoreo: {n}</p>
    </div>
  )
}

export const UseAnnounce: Story = {
  name: 'useAnnounce',
  parameters: {
    docs: {
      description: {
        story:
          'Usa `"polite"` (predeterminado) para confirmaciones: el lector espera a terminar lo que está leyendo. Usa `"assertive"` solo para errores urgentes, porque interrumpe.\n\n```tsx\nconst { announce } = useAnnounce()\nannounce(\'Cambios guardados\')\nannounce(\'Se perdió la conexión\', \'assertive\')\n```',
      },
    },
  },
  render: () => <DemoAnnounce />,
}

function DemoFocusTrap() {
  const [abierto, setAbierto] = React.useState(false)
  const ref = useFocusTrap(abierto)
  const disparador = React.useRef<HTMLButtonElement>(null)
  const cerrar = () => {
    setAbierto(false)
    disparador.current?.focus()
  }
  return (
    <div className="grid w-96 gap-3">
      <Button ref={disparador} onClick={() => setAbierto(true)} aria-expanded={abierto} aria-controls="panel-filtros">
        Abrir panel de filtros
      </Button>
      {abierto && (
        <div
          id="panel-filtros"
          ref={ref as React.RefObject<HTMLDivElement>}
          role="group"
          aria-label="Filtros"
          onKeyDown={(e) => e.key === 'Escape' && cerrar()}
          className="grid gap-2 rounded-lg border border-brand-200 bg-brand-50 p-4"
        >
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" /> Solo sitios de gobierno
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" /> Score menor a 50
          </label>
          <Button variant="outline" onClick={cerrar}>
            Cerrar filtros
          </Button>
        </div>
      )}
    </div>
  )
}

export const UseFocusTrap: Story = {
  name: 'useFocusTrap',
  parameters: {
    docs: {
      description: {
        story:
          'Abre el panel y pulsa <kbd>Tab</kbd>: el foco circula solo por los filtros. <kbd>Esc</kbd> o el botón lo cierran y devuelven el foco al disparador. **Toda trampa de foco necesita una salida por teclado.** Para diálogos usa `Dialog`, que ya lo hace con Radix.',
      },
    },
  },
  render: () => <DemoFocusTrap />,
}

function DemoReducedMotion() {
  const reducir = useReducedMotion()
  return (
    <div className="grid w-96 justify-items-center gap-4">
      <div
        aria-hidden="true"
        className="h-12 w-12 rounded-full bg-accent-400"
        style={reducir ? undefined : { animation: 'rebote 1s ease-in-out infinite alternate' }}
      />
      <style>{'@keyframes rebote { from { transform: translateY(0) } to { transform: translateY(-24px) } }'}</style>
      <p className="m-0 text-center text-sm text-gray-700" role="status">
        {reducir
          ? 'Tu sistema pide reducir el movimiento: la animación está desactivada.'
          : 'Tu sistema no pide reducir el movimiento: la animación está activa.'}
      </p>
    </div>
  )
}

export const UseReducedMotion: Story = {
  name: 'useReducedMotion',
  parameters: {
    docs: {
      description: {
        story:
          'Actívalo en macOS en *Ajustes → Accesibilidad → Pantalla → Reducir movimiento*, o en Windows en *Configuración → Accesibilidad → Efectos visuales → Efectos de animación*. La historia se actualiza al momento.',
      },
    },
  },
  render: () => <DemoReducedMotion />,
}
