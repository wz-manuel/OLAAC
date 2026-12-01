/**
 * Evolución del número de usos de un componente del sistema de diseño.
 * SVG puro, sin dependencias. Mismo enfoque accesible que ScoreTrendChart:
 * la figura tiene nombre y resumen, y los datos van en una tabla para
 * lectores de pantalla. Textos del eje en gris 600 (7.5:1 sobre blanco).
 */

interface Punto {
  measured_at: string
  usos: number
}

interface UsageTrendChartProps {
  puntos: Punto[]
  nombre: string
}

const W = 600
const H = 200
const PAD = { top: 16, right: 20, bottom: 40, left: 44 }
const PLOT_W = W - PAD.left - PAD.right
const PLOT_H = H - PAD.top - PAD.bottom
const EJE = '#4b5563'
const LINEA = '#252858'

function fechaCorta(iso: string): string {
  return new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })
}

function fechaLarga(iso: string): string {
  return new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Máximo "redondo" para el eje Y (1, 2, 5 × 10ⁿ). */
function techo(max: number): number {
  if (max <= 4) return 4
  const pot = 10 ** Math.floor(Math.log10(max))
  for (const m of [1, 2, 5, 10]) if (m * pot >= max) return m * pot
  return max
}

export function UsageTrendChart({ puntos, nombre }: UsageTrendChartProps) {
  if (puntos.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-10 text-center text-sm text-gray-600">
        Sin escaneos anteriores.
      </p>
    )
  }

  const yMax = techo(Math.max(...puntos.map((p) => p.usos)))
  // Divisiones enteras: 50 → 0,10…50; 20 → 0,5…20; 4 → 0,1…4
  const divisiones = [4, 5, 2].find((n) => yMax % n === 0) ?? 1
  const ticks = Array.from({ length: divisiones + 1 }, (_, i) => (yMax / divisiones) * i)
  const y = (v: number) => PAD.top + PLOT_H - (v / yMax) * PLOT_H
  const x = (i: number) => (puntos.length <= 1 ? PAD.left + PLOT_W / 2 : PAD.left + (i / (puntos.length - 1)) * PLOT_W)

  const coords = puntos.map((p, i) => ({ x: x(i), y: y(p.usos), ...p }))
  const paso = Math.max(1, Math.ceil(puntos.length / 6))
  const etiquetasX = coords.filter((_, i) => i === 0 || i === coords.length - 1 || i % paso === 0)

  const primero = puntos[0]!
  const ultimo = puntos[puntos.length - 1]!
  const delta = ultimo.usos - primero.usos
  const resumen =
    puntos.length === 1
      ? `Un escaneo: ${ultimo.usos} usos.`
      : `${puntos.length} escaneos. Pasó de ${primero.usos} a ${ultimo.usos} usos (${delta >= 0 ? '+' : ''}${delta}).`

  return (
    <figure>
      <figcaption className="mb-2 flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-gray-700">Usos en el tiempo</span>
        <span className="text-xs text-gray-600">{resumen}</span>
      </figcaption>

      <div
        className="overflow-x-auto rounded-xl border border-gray-200 bg-white"
        role="img"
        aria-label={`Gráfica de línea: usos de ${nombre} por escaneo. ${resumen}`}
      >
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" aria-hidden="true" focusable="false" className="block" style={{ minWidth: 320 }}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} y1={y(t)} x2={PAD.left + PLOT_W} y2={y(t)} stroke={t === 0 ? '#6b7280' : '#e5e7eb'} />
              <text x={PAD.left - 8} y={y(t) + 4} textAnchor="end" fontSize={11} fill={EJE}>
                {t}
              </text>
            </g>
          ))}
          {coords.length > 1 && (
            <polyline
              points={coords.map((c) => `${c.x},${c.y}`).join(' ')}
              fill="none"
              stroke={LINEA}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}
          {coords.map((c, i) => (
            <circle key={i} cx={c.x} cy={c.y} r={4} fill={LINEA} stroke="white" strokeWidth={1.5} />
          ))}
          {etiquetasX.map((c, i) => (
            <text key={i} x={c.x} y={H - 10} textAnchor="middle" fontSize={11} fill={EJE}>
              {fechaCorta(c.measured_at)}
            </text>
          ))}
        </svg>
      </div>

      <table className="sr-only">
        <caption>Usos de {nombre} por escaneo</caption>
        <thead>
          <tr>
            <th scope="col">Fecha del escaneo</th>
            <th scope="col">Usos</th>
          </tr>
        </thead>
        <tbody>
          {puntos.map((p, i) => (
            <tr key={i}>
              <td>
                <time dateTime={p.measured_at}>{fechaLarga(p.measured_at)}</time>
              </td>
              <td>{p.usos}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
