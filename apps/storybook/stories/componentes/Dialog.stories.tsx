import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@olaac/ui'

const meta = {
  title: 'Componentes/Dialog',
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component: `
Ventana modal basada en [Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog), que sigue el
[patrón Dialog (Modal) de la APG](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

**Lo que Radix resuelve por ti**
- \`role="dialog"\` y \`aria-modal="true"\`, con \`aria-labelledby\` → \`DialogTitle\` y \`aria-describedby\` → \`DialogDescription\`.
- **Foco atrapado** dentro del diálogo mientras está abierto (WCAG 2.1.2 permite la trampa si hay una salida conocida: <kbd>Esc</kbd>).
- **El foco vuelve** al botón que abrió el diálogo al cerrarlo (WCAG 2.4.3).
- El resto de la página queda inerte para el lector de pantalla.

**Lo que aporta OLAAC:** botón de cierre con texto oculto "Cerrar diálogo" y anillo de foco visible.

**Teclado:** <kbd>Enter</kbd> o <kbd>Espacio</kbd> abre · <kbd>Tab</kbd> recorre solo el interior · <kbd>Esc</kbd> cierra.

**Regla:** \`DialogTitle\` es obligatorio. Si no quieres mostrarlo, ocúltalo con \`className="sr-only"\`, pero no lo quites.
        `,
      },
    },
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Confirmacion: Story = {
  name: 'Confirmación',
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Eliminar sitio</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Eliminar este sitio del monitoreo?</DialogTitle>
          <DialogDescription>
            Se borrará el historial de scores de www.ejemplo.gob.mx. Esta acción no se puede deshacer.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4 gap-2">
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">Sí, eliminar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}
