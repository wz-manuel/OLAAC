import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@olaac/ui'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { KpiList, type Kpi } from '@/components/olaac-dls/kpi-list'
import { UsageTrendChart } from '@/components/olaac-dls/usage-trend-chart'
import {
  REPO_URL,
  formatFecha,
  getHistorialComponente,
  getUltimoEscaneo,
  sourceUrl,
  storybookDocsUrl,
} from '@/lib/olaac-dls'

export const revalidate = 3600

interface Props {
  params: { componente: string }
}

const SLUG = /^[a-z0-9-]+$/

const linkClass =
  'font-medium text-[#005fcc] underline hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc] focus-visible:rounded'

async function getComponente(slug: string) {
  if (!SLUG.test(slug)) return null
  const { scan, metrics } = await getUltimoEscaneo()
  const metric = metrics.find((m) => m.componente === slug)
  return scan && metric ? { scan, metric } : null
}

export async function generateMetadata({ params }: Props) {
  const data = await getComponente(params.componente)
  if (!data) return { title: 'Componente no encontrado — OLAAC DLS' }
  const nombre = data.metric.exports[0] ?? data.metric.componente
  return {
    title: `${nombre} — OLAAC DLS`,
    description: `Uso del componente ${nombre} del sistema de diseño de OLAAC: ${data.metric.usos} usos en ${data.metric.archivos} archivos.`,
  }
}

export default async function ComponenteDlsPage({ params }: Props) {
  const data = await getComponente(params.componente)
  if (!data) notFound()

  const { scan, metric: m } = data
  const historial = await getHistorialComponente(m.componente)
  const nombre = m.exports[0] ?? m.componente
  const apps = scan.apps

  const props = Object.entries(m.props).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  const appsConUso = apps.filter((a) => (m.usos_por_app[a] ?? 0) > 0)

  const kpis: Kpi[] = [
    {
      id: 'usos',
      label: 'Usos',
      value: m.usos.toLocaleString('es-MX'),
      sub: `en ${m.archivos} ${m.archivos === 1 ? 'archivo' : 'archivos'}`,
    },
    {
      id: 'apps',
      label: 'Apps que lo usan',
      value: `${appsConUso.length}/${apps.length}`,
      sub: appsConUso.length ? appsConUso.join(', ') : 'ninguna',
    },
    {
      id: 'storybook',
      label: 'Usos en Storybook',
      value: m.usos_en_storybook.toLocaleString('es-MX'),
      sub: m.storybook_id ? 'con página de documentación' : 'sin página de documentación',
    },
    {
      id: 'cambios',
      label: 'Commits en 90 días',
      value: m.cambios_90d.toLocaleString('es-MX'),
      sub: m.ultimo_cambio ? `último: ${formatFecha(m.ultimo_cambio)}` : 'sin historial',
    },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <nav aria-label="Miga de pan">
        <ol className="flex items-center gap-2 text-sm text-gray-600">
          <li>
            <Link href="/olaac-dls" className={linkClass}>
              OLAAC DLS
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="truncate font-medium text-gray-800" aria-current="page">
            {nombre}
          </li>
        </ol>
      </nav>

      <header className="mb-8 mt-4">
        <h1 className="text-2xl font-semibold text-gray-900">{nombre}</h1>
        <p className="mt-1 font-mono text-sm text-gray-600">packages/ui/src/components/{m.componente}</p>
        {m.exports.length > 1 && (
          <p className="mt-2 text-sm text-gray-700">
            Exporta: <span className="font-mono">{m.exports.join(', ')}</span>
          </p>
        )}
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {m.storybook_id && (
            <li>
              <a href={storybookDocsUrl(m.storybook_id)} className={linkClass}>
                Documentación en Storybook
              </a>
            </li>
          )}
          <li>
            <a href={`${REPO_URL}/tree/main/packages/ui/src/components/${m.componente}`} className={linkClass}>
              Código fuente en GitHub
            </a>
          </li>
        </ul>
      </header>

      <KpiList items={kpis} label={`Indicadores de ${nombre}`} />

      <section aria-labelledby="titulo-tendencia" className="mt-10">
        <h2 id="titulo-tendencia" className="sr-only">
          Tendencia
        </h2>
        <UsageTrendChart puntos={historial} nombre={nombre} />
      </section>

      <section aria-labelledby="titulo-props" className="mt-10">
        <h2 id="titulo-props" className="text-lg font-semibold text-gray-900">
          Props
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          Cuántas instancias pasan cada prop de forma explícita. Las props que nadie usa son candidatas a
          simplificarse; las que todos pasan con el mismo valor, a convertirse en valor por defecto.
        </p>
        {props.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">Ninguna instancia pasa props explícitas.</p>
        ) : (
          <div className="mt-4 rounded-lg border border-gray-200 bg-white">
            <Table>
              <TableCaption className="sr-only">Props usadas en las instancias de {nombre}</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">Prop</TableHead>
                  <TableHead scope="col" className="text-right">Instancias</TableHead>
                  <TableHead scope="col" className="text-right">% de los usos</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {props.map(([prop, n]) => (
                  <TableRow key={prop}>
                    <TableHead scope="row" className="font-mono font-normal">{prop}</TableHead>
                    <TableCell className="text-right tabular-nums">{n}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {m.usos ? Math.round((n / m.usos) * 100) : 0} %
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <section aria-labelledby="titulo-ubicaciones" className="mt-10">
        <h2 id="titulo-ubicaciones" className="text-lg font-semibold text-gray-900">
          Dónde se usa
        </h2>
        {m.ubicaciones.length === 0 ? (
          <p className="mt-2 text-sm text-gray-600">
            Ninguna app usa este componente. Si no está previsto usarlo, considera retirarlo del sistema.
          </p>
        ) : (
          <div className="mt-4 rounded-lg border border-gray-200 bg-white">
            <Table regionLabel={`Ubicaciones de ${nombre}`}>
              <TableCaption className="sr-only">
                Archivos y líneas donde se usa {nombre}, enlazados al código en GitHub
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">App</TableHead>
                  <TableHead scope="col">Archivo</TableHead>
                  <TableHead scope="col">Elemento</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {m.ubicaciones.map((u) => (
                  <TableRow key={`${u.archivo}:${u.linea}:${u.elemento}`}>
                    <TableCell>{u.app}</TableCell>
                    <TableCell className="break-all font-mono text-xs">
                      <a href={sourceUrl(u, scan.commit_sha)} className={linkClass}>
                        {u.archivo.replace(/^apps\/[^/]+\/src\//, '')}:{u.linea}
                      </a>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{u.elemento}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
    </div>
  )
}
