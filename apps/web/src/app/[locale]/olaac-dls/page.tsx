import {
  Badge,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@olaac/ui'
import Link from 'next/link'

import { KpiList, type Kpi } from '@/components/olaac-dls/kpi-list'
import {
  NATIVO_EQUIVALENTE,
  REPO_URL,
  STORYBOOK_URL,
  formatFecha,
  getUltimoEscaneo,
  storybookDocsUrl,
} from '@/lib/olaac-dls'

export const metadata = {
  title: 'OLAAC DLS — Indicadores del sistema de diseño',
  description:
    'Uso de cada componente del sistema de diseño accesible de OLAAC en sus aplicaciones: adopción, props, cobertura en Storybook y mantenimiento.',
}

// El escáner corre en cada push a main; una hora de caché es suficiente.
export const revalidate = 3600

const linkClass =
  'font-medium text-[#005fcc] underline hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc] focus-visible:rounded'

export default async function OlaacDlsPage() {
  const { scan, metrics, error } = await getUltimoEscaneo()

  const apps = scan?.apps ?? []
  const totalComponentes = metrics.length
  const enUso = metrics.filter((m) => m.usos > 0).length
  const usosTotales = metrics.reduce((s, m) => s + m.usos, 0)
  const documentados = metrics.filter((m) => m.storybook_id).length

  const nativos = Object.entries(scan?.nativos ?? {}).map(([tag, porApp]) => {
    const equivalente = NATIVO_EQUIVALENTE[tag]
    const totalNativo = Object.values(porApp).reduce((s, n) => s + n, 0)
    const usosSistema = metrics.find((m) => m.componente === equivalente?.componente)?.usos ?? 0
    const total = totalNativo + usosSistema
    return {
      tag,
      equivalente,
      porApp,
      totalNativo,
      usosSistema,
      adopcion: total > 0 ? Math.round((usosSistema / total) * 100) : null,
    }
  })
  const totalNativos = nativos.reduce((s, n) => s + n.totalNativo, 0)

  const kpis: Kpi[] = [
    {
      id: 'en-uso',
      label: 'Componentes en uso',
      value: `${enUso}/${totalComponentes}`,
      sub: `${totalComponentes - enUso} sin ningún uso en las apps`,
    },
    {
      id: 'usos',
      label: 'Usos totales',
      value: usosTotales.toLocaleString('es-MX'),
      sub: `en ${scan?.archivos_con_uso ?? 0} archivos de ${apps.join(' y ') || 'las apps'}`,
    },
    {
      id: 'storybook',
      label: 'Documentados en Storybook',
      value: `${documentados}/${totalComponentes}`,
      sub: 'con página de documentación',
    },
    {
      id: 'nativos',
      label: 'Nativos que duplican',
      value: totalNativos.toLocaleString('es-MX'),
      sub: 'elementos HTML con equivalente en el sistema',
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <header className="mb-6">
        <p className="text-sm font-medium text-gray-600">OLAAC DLS</p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900">Indicadores del sistema de diseño</h1>
        <p className="mt-2 max-w-3xl text-sm text-gray-600">
          Cómo se usa cada componente de <code className="font-mono">@olaac/ui</code> en las aplicaciones de OLAAC.
          Los datos se obtienen analizando el código fuente con react-scanner en cada cambio a la rama principal.{' '}
          <a href={STORYBOOK_URL} className={linkClass}>
            Ver el sistema de diseño en Storybook
          </a>
          .
        </p>
        {scan && (
          <p className="mt-2 text-xs text-gray-600">
            Último escaneo: <time dateTime={scan.measured_at}>{formatFecha(scan.measured_at, true)}</time>
            {scan.commit_sha && (
              <>
                {' · '}commit{' '}
                <a href={`${REPO_URL}/commit/${scan.commit_sha}`} className={`${linkClass} font-mono`}>
                  {scan.commit_sha.slice(0, 7)}
                </a>
              </>
            )}
          </p>
        )}
      </header>

      {error && (
        <p role="alert" className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          No fue posible cargar los indicadores. Por favor intenta más tarde.
        </p>
      )}

      {!scan && !error ? (
        <p role="status" className="rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-12 text-center text-sm text-gray-600">
          Aún no hay escaneos registrados. El primero se genera al ejecutar el workflow «Design System — Scan».
        </p>
      ) : scan ? (
        <>
          <KpiList items={kpis} label="Indicadores generales del sistema de diseño" />

          {/* ── Componentes ───────────────────────────────────────────────── */}
          <section aria-labelledby="titulo-componentes" className="mt-10">
            <h2 id="titulo-componentes" className="text-lg font-semibold text-gray-900">
              Componentes
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Ordenados por número de usos. Un uso es cada vez que el componente aparece en JSX; los subcomponentes
              (por ejemplo <code className="font-mono">Select.Trigger</code>) cuentan para su componente.
            </p>
            <div className="mt-4 rounded-lg border border-gray-200 bg-white">
              <Table regionLabel="Tabla de componentes">
                <TableCaption className="sr-only">
                  Uso de cada componente de @olaac/ui por aplicación, cobertura en Storybook y último cambio
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead scope="col">Componente</TableHead>
                    <TableHead scope="col" className="text-right">Usos</TableHead>
                    {apps.map((app) => (
                      <TableHead key={app} scope="col" className="text-right">
                        <span className="sr-only">Usos en </span>
                        {app}
                      </TableHead>
                    ))}
                    <TableHead scope="col" className="text-right">Archivos</TableHead>
                    <TableHead scope="col">Storybook</TableHead>
                    <TableHead scope="col">Último cambio</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {metrics.map((m) => (
                    <TableRow key={m.componente}>
                      <TableHead scope="row" className="font-normal">
                        <Link href={`/olaac-dls/${m.componente}`} className={linkClass}>
                          {m.exports[0] ?? m.componente}
                        </Link>
                        {m.exports.length === 0 ? (
                          <Badge variant="outline" className="ml-2">No exporta componentes</Badge>
                        ) : m.usos === 0 ? (
                          <Badge variant="secondary" className="ml-2">Sin uso</Badge>
                        ) : null}
                      </TableHead>
                      <TableCell className="text-right font-semibold tabular-nums">{m.usos}</TableCell>
                      {apps.map((app) => (
                        <TableCell key={app} className="text-right tabular-nums">
                          {m.usos_por_app[app] ?? 0}
                        </TableCell>
                      ))}
                      <TableCell className="text-right tabular-nums">{m.archivos}</TableCell>
                      <TableCell>
                        {m.storybook_id ? (
                          <a href={storybookDocsUrl(m.storybook_id)} className={linkClass}>
                            Documentación<span className="sr-only"> de {m.exports[0] ?? m.componente}</span>
                          </a>
                        ) : (
                          <span className="text-gray-600">Sin página</span>
                        )}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-gray-700">
                        {m.ultimo_cambio ? (
                          <time dateTime={m.ultimo_cambio}>{formatFecha(m.ultimo_cambio)}</time>
                        ) : (
                          'Sin dato'
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>

          {/* ── Nativos ───────────────────────────────────────────────────── */}
          <section aria-labelledby="titulo-nativos" className="mt-10">
            <h2 id="titulo-nativos" className="text-lg font-semibold text-gray-900">
              Elementos nativos que duplican al sistema
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-gray-600">
              Elementos HTML escritos directamente en las apps para los que existe un componente en el sistema. La
              adopción es la proporción de usos del componente frente al total (componente + nativo). No todo uso
              nativo es un error, pero cada uno es una oportunidad de revisar si el componente cubre el caso.
            </p>
            <div className="mt-4 rounded-lg border border-gray-200 bg-white">
              <Table regionLabel="Tabla de elementos nativos">
                <TableCaption className="sr-only">
                  Elementos HTML nativos frente a su componente equivalente en @olaac/ui
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead scope="col">Elemento nativo</TableHead>
                    <TableHead scope="col">Componente</TableHead>
                    {apps.map((app) => (
                      <TableHead key={app} scope="col" className="text-right">
                        <span className="sr-only">Nativos en </span>
                        {app}
                      </TableHead>
                    ))}
                    <TableHead scope="col" className="text-right">Usos del componente</TableHead>
                    <TableHead scope="col" className="text-right">Adopción</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {nativos.map((n) => (
                    <TableRow key={n.tag}>
                      <TableHead scope="row" className="font-mono font-normal">{`<${n.tag}>`}</TableHead>
                      <TableCell>
                        {n.equivalente ? (
                          <Link href={`/olaac-dls/${n.equivalente.componente}`} className={linkClass}>
                            {n.equivalente.nombre}
                          </Link>
                        ) : (
                          '—'
                        )}
                      </TableCell>
                      {apps.map((app) => (
                        <TableCell key={app} className="text-right tabular-nums">
                          {n.porApp[app] ?? 0}
                        </TableCell>
                      ))}
                      <TableCell className="text-right tabular-nums">{n.usosSistema}</TableCell>
                      <TableCell className="text-right font-semibold tabular-nums">
                        {n.adopcion === null ? 'Sin usos' : `${n.adopcion} %`}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>

          {/* ── Metodología ───────────────────────────────────────────────── */}
          <aside
            aria-labelledby="titulo-metodologia"
            className="mt-10 rounded-lg border border-blue-100 bg-blue-50 px-4 py-4 text-sm text-blue-900"
          >
            <h2 id="titulo-metodologia" className="font-semibold">Cómo se mide</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                Se analiza el código de {apps.join(' y ')} con react-scanner. Solo se cuentan elementos JSX importados
                de <code className="font-mono">@olaac/ui</code>; los hooks y utilidades como{' '}
                <code className="font-mono">getScoreColor</code> no aparecen.
              </li>
              <li>Contar usos mide uso, no calidad: un componente muy usado puede estar mal usado.</li>
              <li>
                Las props se cuentan solo cuando se escriben de forma explícita; las que llegan por{' '}
                <code className="font-mono">{'{...props}'}</code> no se ven.
              </li>
              <li>
                «Último cambio» es la fecha del último commit en la carpeta del componente dentro de{' '}
                <code className="font-mono">packages/ui</code>.
              </li>
            </ul>
          </aside>
        </>
      ) : null}
    </div>
  )
}
