import type { Meta, StoryObj } from '@storybook/react-vite'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@olaac/ui'

const meta = {
  title: 'Componentes/Table',
  component: Table,
  parameters: {
    docs: {
      description: {
        component: `
Piezas para construir tablas de datos: \`Table\`, \`TableCaption\`, \`TableHeader\`, \`TableBody\`, \`TableRow\`, \`TableHead\` y \`TableCell\`.

**Criterio WCAG 1.3.1 Información y relaciones:** una tabla de datos necesita
- un \`<caption>\` que diga de qué trata (\`TableCaption\`);
- encabezados \`<th>\` con \`scope="col"\` o \`scope="row"\`, para que el lector anuncie "Sitio, Portal de Sinaloa" al moverse por las celdas;
- **nunca** usarse para maquetar: las tablas son para datos tabulares.

**Navegación con lector:** en NVDA, <kbd>T</kbd> salta a la siguiente tabla y <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+flechas recorren las celdas.

**Tablas anchas: \`regionLabel\`.** Si la tabla puede no caber, pasa \`regionLabel\`. El contenedor se convierte en una región con ese nombre
y recibe foco con <kbd>Tab</kbd>, para desplazarla con las flechas (WCAG 2.1.1; regla de axe \`scrollable-region-focusable\`).

*Historia de una corrección:* antes todas las tablas se envolvían en una región llamada "Tabla de datos" que no recibía foco. Con varias
tablas en una página todas se llamaban igual, y las tablas anchas no se podían desplazar con el teclado. Queda como mejora pendiente.
        `,
      },
    },
  },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

const datos = [
  { sitio: 'Portal del Gobierno de Sinaloa', pais: 'México', score: 72, problemas: 14 },
  { sitio: 'Ministerio de Educación', pais: 'Chile', score: 91, problemas: 3 },
  { sitio: 'Gobierno Digital', pais: 'Colombia', score: 64, problemas: 22 },
]

export const TablaDeDatos: Story = {
  name: 'Tabla de datos',
  render: () => (
    <Table className="w-[560px]">
      <TableCaption>Resultados de la auditoría de noviembre de 2026</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Sitio</TableHead>
          <TableHead scope="col">País</TableHead>
          <TableHead scope="col" className="text-right">Score</TableHead>
          <TableHead scope="col" className="text-right">Problemas</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {datos.map((d) => (
          <TableRow key={d.sitio}>
            <TableHead scope="row" className="font-medium">{d.sitio}</TableHead>
            <TableCell>{d.pais}</TableCell>
            <TableCell className="text-right tabular-nums">{d.score}</TableCell>
            <TableCell className="text-right tabular-nums">{d.problemas}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

export const TablaAncha: Story = {
  name: 'Tabla ancha con regionLabel',
  parameters: {
    docs: {
      description: {
        story:
          'Pulsa <kbd>Tab</kbd> hasta la tabla (verás el anillo de foco en el contenedor) y usa ← → para desplazarla. El lector anuncia "Histórico mensual de scores, región".',
      },
    },
  },
  render: () => {
    const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
    return (
      <div className="w-[420px]">
        <Table regionLabel="Histórico mensual de scores" className="min-w-[900px]">
          <TableCaption>Score de accesibilidad mensual, 2026</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Sitio</TableHead>
              {meses.map((m) => (
                <TableHead key={m} scope="col" className="text-right">{m}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {datos.map((d, i) => (
              <TableRow key={d.sitio}>
                <TableHead scope="row" className="font-medium">{d.sitio}</TableHead>
                {meses.map((m, j) => (
                  <TableCell key={m} className="text-right tabular-nums">{Math.min(100, d.score - 10 + ((i + j) % 12))}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  },
}
