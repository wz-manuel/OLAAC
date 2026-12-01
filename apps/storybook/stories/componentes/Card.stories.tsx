import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, ScoreBadge } from '@olaac/ui'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  parameters: {
    docs: {
      description: {
        component: `
Contenedor visual compuesto por \`CardHeader\`, \`CardTitle\`, \`CardDescription\`, \`CardContent\` y \`CardFooter\`.

**Criterios WCAG**
- **1.3.1 Información y relaciones:** \`CardTitle\` es un \`<h3>\` real, así que el lector de pantalla puede saltar entre tarjetas con la tecla de encabezados (<kbd>H</kbd> en NVDA, <kbd>VO</kbd>+<kbd>Cmd</kbd>+<kbd>H</kbd> en VoiceOver).
- **Jerarquía:** \`CardTitle\` renderiza \`<h3>\` por defecto. Con la prop \`as\` (\`h2\`–\`h6\`) eliges el nivel que corresponda a la página, sin saltar niveles. El tamaño visual no cambia: lo que cambia es la estructura que oye el lector.

**Tarjetas clicables:** no envuelvas toda la tarjeta en un \`<a>\`: el lector leería todo su contenido como nombre del enlace.
Pon el enlace en el título y, si quieres que toda la tarjeta responda al clic, extiende su área con CSS (\`after:absolute after:inset-0\`).
        `,
      },
    },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Ejemplo: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Portal del Gobierno de Sinaloa</CardTitle>
        <CardDescription>Última auditoría: 28 de noviembre de 2026</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        <ScoreBadge score={72} />
        <p className="text-sm text-gray-700">14 problemas detectados, 3 de ellos críticos.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" asChild>
          <a href="#informe">Ver informe completo</a>
        </Button>
      </CardFooter>
    </Card>
  ),
}

export const TarjetaClicable: Story = {
  name: 'Tarjeta clicable (patrón correcto)',
  render: () => (
    <Card className="relative w-96 transition-shadow hover:shadow-md focus-within:ring-2 focus-within:ring-[#005fcc]">
      <CardHeader>
        <CardTitle>
          <a href="#curso" className="after:absolute after:inset-0 focus:outline-none">
            Curso: Fundamentos de WCAG 2.2
          </a>
        </CardTitle>
        <CardDescription>6 lecciones · Certificado al finalizar</CardDescription>
      </CardHeader>
    </Card>
  ),
}

export const NivelDeEncabezado: Story = {
  name: 'Nivel de encabezado (as)',
  render: () => (
    <section aria-labelledby="cursos-titulo" className="grid w-96 gap-3">
      <h1 id="cursos-titulo" className="m-0 text-2xl font-bold">Cursos disponibles</h1>
      <Card>
        <CardHeader>
          <CardTitle as="h2">WCAG 2.2 para equipos de desarrollo</CardTitle>
          <CardDescription>Bajo un h1, la tarjeta usa h2: la jerarquía no salta niveles.</CardDescription>
        </CardHeader>
      </Card>
    </section>
  ),
}
