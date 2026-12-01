import type { Meta, StoryObj } from '@storybook/react-vite'
import { A11yDataTable, type A11yScore } from '@olaac/ui'

const scores: A11yScore[] = [
  { url: 'https://www.sinaloa.gob.mx', score_total: 74, score_a11y: 72, score_perf: 61, score_seo: 88, score_bp: 79, measured_at: '2026-11-28T10:00:00Z' },
  { url: 'https://www.mineduc.cl', score_total: 89, score_a11y: 91, score_perf: 82, score_seo: 95, score_bp: 92, measured_at: '2026-11-27T10:00:00Z' },
  { url: 'https://www.gov.co', score_total: 58, score_a11y: 64, score_perf: 41, score_seo: null, score_bp: 70, measured_at: '2026-11-26T10:00:00Z' },
]

const meta = {
  title: 'Componentes/A11yDataTable',
  component: A11yDataTable,
  args: { scores, caption: 'Scores Lighthouse por sitio auditado' },
  parameters: {
    docs: {
      description: {
        component: `
Tabla especializada para el dashboard \`/scores\`: muestra URL, total y las cuatro categorías de Lighthouse.

**Lo que hace bien**
- \`<caption>\` y \`<th scope="col">\` (WCAG 1.3.1).
- El contenedor con desplazamiento horizontal es una región con nombre (el del \`caption\`) y recibe foco: con teclado se desplaza con las flechas (WCAG 2.1.1).
- Los enlaces externos avisan, con texto oculto, que se abren en una pestaña nueva (técnica G201).
- Las celdas vacías se leen como "Sin dato" en lugar de un guion.
- Estado vacío con \`role="status"\`.
- Las columnas secundarias se ocultan en pantallas angostas (WCAG 1.4.10 Reflujo).

**Historia de una corrección (diciembre de 2026).** La primera versión tenía cuatro problemas; compáralos con el código actual:
1. La columna *Medido* usaba \`text-gray-400\` (2.54:1) → ahora \`text-gray-600\` (7.56:1). **axe lo detectaba.**
2. \`ScoreCell\` ponía \`aria-label\` en un \`<span>\` sin rol, algo que ARIA 1.2 no permite → se eliminó, porque el número visible ya es el texto. **axe no lo detectaba.**
3. La tabla repetía el \`caption\` en \`aria-label\` → se eliminó la duplicación. **axe no lo detectaba.**
4. Los enlaces con \`target="_blank"\` no avisaban → se añadió el aviso. **axe no lo detectaba.**

Tres de los cuatro problemas solo se encontraron revisando a mano.
        `,
      },
    },
  },
} satisfies Meta<typeof A11yDataTable>

export default meta
type Story = StoryObj<typeof meta>

export const ConDatos: Story = { name: 'Con datos', parameters: { layout: 'padded' } }

export const SinDatos: Story = { name: 'Sin datos', args: { scores: [] } }
