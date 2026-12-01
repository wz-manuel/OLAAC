import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge, Button, Input, Label } from '@olaac/ui'

/**
 * Estas historias contienen errores A PROPÓSITO. El panel de accesibilidad debe mostrarlos.
 * Se marcan con a11y.test = 'todo' para que cuenten como avisos y no como fallos en una futura ejecución automatizada.
 */
const meta = {
  title: 'Antipatrones/Errores frecuentes',
  parameters: {
    a11y: { test: 'todo' },
    docs: {
      description: {
        component: `
Cada historia muestra **un error frecuente** a la izquierda y **su corrección** a la derecha.
Abre el panel *Accessibility*: la versión incorrecta genera violaciones; la correcta no.

Algunos errores (orden del foco, teclado, anuncios) **no los detecta ninguna herramienta automática**. axe-core detecta
alrededor de un tercio de los problemas de WCAG; el resto exige pruebas manuales con teclado y lector de pantalla.
        `,
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

function Comparacion({ mal, bien, explicacion }: { mal: React.ReactNode; bien: React.ReactNode; explicacion: string }) {
  return (
    <div className="grid w-[680px] gap-4">
      <div className="grid grid-cols-2 gap-4">
        <section aria-label="Incorrecto" className="rounded-lg border-2 border-red-600 p-4">
          <p className="m-0 mb-3 text-sm font-bold text-red-700">✗ Incorrecto</p>
          {mal}
        </section>
        <section aria-label="Correcto" className="rounded-lg border-2 border-green-700 p-4">
          <p className="m-0 mb-3 text-sm font-bold text-green-800">✓ Correcto</p>
          {bien}
        </section>
      </div>
      <p className="m-0 text-sm text-gray-800">{explicacion}</p>
    </div>
  )
}

export const DivComoBoton: Story = {
  name: 'Un div como botón',
  render: () => (
    <Comparacion
      mal={
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
        <div onClick={() => alert('Enviado')} className="inline-block cursor-pointer rounded-md bg-brand-600 px-4 py-2 text-sm text-white">
          Enviar
        </div>
      }
      bien={<Button onClick={() => alert('Enviado')}>Enviar</Button>}
      explicacion="El div no recibe foco con Tab, no responde a Enter ni Espacio y el lector lo anuncia como texto. Con un <button> todo eso viene incluido. axe no siempre lo detecta: compruébalo con el teclado."
    />
  ),
}

export const PlaceholderComoEtiqueta: Story = {
  name: 'Placeholder en lugar de etiqueta',
  render: () => (
    <Comparacion
      mal={<input placeholder="Correo electrónico" className="h-10 w-full rounded-md border border-gray-300 px-3 text-sm placeholder:text-gray-400" />}
      bien={
        <div className="grid gap-2">
          <Label htmlFor="ap-correo">Correo electrónico</Label>
          <Input id="ap-correo" type="email" autoComplete="email" />
        </div>
      }
      explicacion="El placeholder desaparece al escribir, suele tener poco contraste y deja a la persona sin referencia mientras llena el campo (WCAG 3.3.2). Ojo: axe acepta el placeholder como nombre accesible y NO lo reporta. Este error solo se detecta revisando a mano."
    />
  ),
}

export const ImagenSinAlt: Story = {
  name: 'Imagen sin texto alternativo',
  render: () => (
    <Comparacion
      mal={<img src="logo-olaac.svg" width={160} />}
      bien={<img src="logo-olaac.svg" width={160} alt="OLAAC — Observatorio Latinoamericano de Accesibilidad" />}
      explicacion="Sin alt, el lector anuncia el nombre del archivo o solo 'imagen'. Si la imagen es decorativa, usa alt vacío (alt=&quot;&quot;) para que la ignore. WCAG 1.1.1."
    />
  ),
}

export const BajoContraste: Story = {
  name: 'Texto con bajo contraste',
  render: () => (
    <Comparacion
      mal={<p className="m-0 text-sm text-accent-400">El cian del logo sobre blanco: ≈ 2.2:1.</p>}
      bien={<p className="m-0 text-sm text-accent-800">accent-800 sobre blanco: ≥ 7:1.</p>}
      explicacion="El color de marca no siempre sirve para texto. Revisa la página Fundamentos → Color y contraste. WCAG 1.4.3."
    />
  ),
}

export const BotonIconoSinNombre: Story = {
  name: 'Botón de icono sin nombre',
  render: () => (
    <Comparacion
      mal={
        <Button size="icon" variant="outline">
          <span aria-hidden="true">✕</span>
        </Button>
      }
      bien={
        <Button size="icon" variant="outline" aria-label="Cerrar aviso">
          <span aria-hidden="true">✕</span>
        </Button>
      }
      explicacion="El lector solo dice 'botón', sin decir qué hace. axe reporta 'button-name'. WCAG 4.1.2."
    />
  ),
}

export const EnlaceGenerico: Story = {
  name: 'Enlaces "clic aquí"',
  render: () => (
    <Comparacion
      mal={
        <p className="m-0 text-sm">
          Para leer el informe haz <a href="#informe" className="text-brand-700 underline">clic aquí</a>.
        </p>
      }
      bien={
        <p className="m-0 text-sm">
          Lee el <a href="#informe" className="text-brand-700 underline">informe de accesibilidad 2026</a>.
        </p>
      }
      explicacion="Quien usa lector suele navegar por la lista de enlaces fuera de contexto: diez 'clic aquí' no dicen nada. axe no lo detecta. WCAG 2.4.4."
    />
  ),
}

export const SaltoDeEncabezados: Story = {
  name: 'Saltos en los niveles de encabezado',
  render: () => (
    <Comparacion
      mal={
        <div>
          <h2 className="m-0 text-lg font-bold">Scores</h2>
          <h5 className="m-0 text-base font-semibold">México</h5>
        </div>
      }
      bien={
        <div>
          <h2 className="m-0 text-lg font-bold">Scores</h2>
          <h3 className="m-0 text-base font-semibold">México</h3>
        </div>
      }
      explicacion="Elegir el nivel por su tamaño visual rompe la estructura: el lector ve un h5 sin h3 ni h4. Cambia el tamaño con CSS y conserva la jerarquía. axe reporta 'heading-order'."
    />
  ),
}

export const BadgePocoContraste: Story = {
  name: 'Etiqueta de estado con poco contraste',
  render: () => (
    <Comparacion
      mal={<span className="inline-flex items-center rounded-full bg-green-600 px-2.5 py-0.5 text-xs font-semibold text-white">Resuelto</span>}
      bien={<Badge variant="success">Resuelto</Badge>}
      explicacion="Caso real de OLAAC: la variante success del Badge usaba bg-green-600 (3.30:1). Un texto de 12 px necesita 4.5:1. Se corrigió con el token a11y.success (5.35:1). WCAG 1.4.3."
    />
  ),
}
