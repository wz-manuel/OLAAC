import * as React from 'react'

/**
 * Utilidades didácticas para calcular contraste según WCAG 2.x (criterios 1.4.3, 1.4.6 y 1.4.11).
 * Fórmula oficial: https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio
 */

function canal(c: number): number {
  const s = c / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

export function luminancia(hex: string): number {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.replace(/./g, (x) => x + x) : h, 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b)
}

export function contraste(a: string, b: string): number {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x) as [number, number]
  return (l1 + 0.05) / (l2 + 0.05)
}

type Nivel = 'AAA' | 'AA' | 'AA grande' | 'Falla'

export function nivel(ratio: number): Nivel {
  if (ratio >= 7) return 'AAA'
  if (ratio >= 4.5) return 'AA'
  if (ratio >= 3) return 'AA grande'
  return 'Falla'
}

const estiloNivel: Record<Nivel, string> = {
  AAA: 'bg-green-100 text-green-900',
  AA: 'bg-green-50 text-green-800',
  'AA grande': 'bg-amber-50 text-amber-900',
  Falla: 'bg-red-50 text-red-800',
}

function Resultado({ fondo, texto }: { fondo: string; texto: string }) {
  const r = contraste(fondo, texto)
  const n = nivel(r)
  return (
    <span className={`rounded px-1.5 py-0.5 text-xs font-semibold tabular-nums ${estiloNivel[n]}`}>
      {r.toFixed(2)}:1 · {n}
    </span>
  )
}

export function Muestra({ nombre, hex, nota }: { nombre: string; hex: string; nota?: string }) {
  return (
    <li className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3">
      <span
        className="h-12 w-12 shrink-0 rounded-md border border-black/10"
        style={{ backgroundColor: hex }}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="m-0 text-sm font-semibold text-gray-900">{nombre}</p>
        <p className="m-0 font-mono text-xs text-gray-700">{hex}</p>
        {nota && <p className="m-0 text-xs text-gray-700">{nota}</p>}
      </div>
      <dl className="m-0 grid grid-cols-[auto_auto] items-center gap-x-2 gap-y-1 text-xs text-gray-700">
        <dt>vs. blanco</dt>
        <dd className="m-0">
          <Resultado fondo={hex} texto="#ffffff" />
        </dd>
        <dt>vs. negro</dt>
        <dd className="m-0">
          <Resultado fondo={hex} texto="#000000" />
        </dd>
      </dl>
    </li>
  )
}

export function Paleta({ titulo, escala }: { titulo: string; escala: Record<string, string> }) {
  return (
    <section className="my-6">
      <h3 className="text-base font-semibold">{titulo}</h3>
      <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
        {Object.entries(escala).map(([k, v]) => (
          <Muestra key={k} nombre={k} hex={v} />
        ))}
      </ul>
    </section>
  )
}

/** Calculadora interactiva: el alumnado prueba combinaciones y ve el resultado al instante. */
export function CalculadoraContraste() {
  const [texto, setTexto] = React.useState('#252858')
  const [fondo, setFondo] = React.useState('#ffffff')
  const r = contraste(texto, fondo)
  const idTexto = React.useId()
  const idFondo = React.useId()
  const valido = (v: string) => /^#[0-9a-f]{6}$/i.test(v)

  return (
    <div className="not-prose my-6 grid gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2">
      <div className="grid gap-3">
        {[
          { id: idTexto, label: 'Color del texto', value: texto, set: setTexto },
          { id: idFondo, label: 'Color de fondo', value: fondo, set: setFondo },
        ].map((c) => (
          <div key={c.id} className="grid gap-1">
            <label htmlFor={c.id} className="text-sm font-medium text-gray-900">
              {c.label}
            </label>
            <div className="flex gap-2">
              <input
                id={c.id}
                type="color"
                value={c.value}
                onChange={(e) => c.set(e.target.value)}
                className="h-10 w-12 cursor-pointer rounded border border-gray-300"
              />
              <input
                aria-label={`${c.label} en hexadecimal`}
                value={c.value}
                onChange={(e) => valido(e.target.value) && c.set(e.target.value)}
                className="h-10 flex-1 rounded-md border border-gray-300 px-2 font-mono text-sm"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="grid gap-2">
        <div className="rounded-lg p-4" style={{ backgroundColor: fondo, color: texto }}>
          <p className="m-0 text-sm">Texto normal de ejemplo (14 px)</p>
          <p className="m-0 text-2xl font-bold">Texto grande (24 px)</p>
        </div>
        <p className="m-0 text-sm text-gray-900" aria-live="polite">
          Contraste: <strong className="tabular-nums">{r.toFixed(2)}:1</strong>
        </p>
        <ul className="m-0 list-none space-y-1 p-0 text-sm text-gray-900">
          <li>{r >= 4.5 ? '✅' : '❌'} AA texto normal (4.5:1) — WCAG 1.4.3</li>
          <li>{r >= 3 ? '✅' : '❌'} AA texto grande y componentes de interfaz (3:1) — WCAG 1.4.3 / 1.4.11</li>
          <li>{r >= 7 ? '✅' : '❌'} AAA texto normal (7:1) — WCAG 1.4.6</li>
        </ul>
      </div>
    </div>
  )
}
