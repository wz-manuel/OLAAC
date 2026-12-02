export interface Kpi {
  id: string
  label: string
  value: string
  sub: string
}

/** Tarjetas de indicadores. Cada <li> se lee como una sola frase: "label: value, sub". */
export function KpiList({ items, label }: { items: Kpi[]; label: string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label={label}>
      {items.map((k) => (
        <li key={k.id} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-600">
            {k.label}
            <span className="sr-only">:</span>
          </p>
          <p className="mt-2 text-3xl font-bold tabular-nums text-[#252858]">{k.value}</p>
          <p className="mt-1 text-xs text-gray-600">{k.sub}</p>
        </li>
      ))}
    </ul>
  )
}
