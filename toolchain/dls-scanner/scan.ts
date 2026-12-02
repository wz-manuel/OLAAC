/**
 * OLAAC DLS — Indicadores por componente del sistema de diseño (@olaac/ui)
 *
 * Usa react-scanner para contar, en las apps que consumen el sistema de diseño,
 * cuántas veces se usa cada componente, con qué props y en qué archivos. Agrega:
 *   - Cobertura en Storybook (el componente aparece en alguna historia).
 *   - Mantenimiento (último commit y commits en 90 días por carpeta del componente).
 *   - Elementos HTML nativos que duplican al sistema (<button> en lugar de <Button>).
 *
 * Escribe un escaneo en `dls_scans` y una fila por componente en
 * `dls_component_metrics` (migración 025). El dashboard vive en /olaac-dls.
 *
 * Uso:
 *   pnpm dls:scan             # escanea y escribe en Supabase
 *   pnpm dls:dry-run          # escanea e imprime el resumen, sin escribir
 *   pnpm dls:dry-run --json   # además imprime todas las métricas en JSON
 *
 * Variables de entorno (solo sin --dry-run):
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 */

import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { createClient } from '@supabase/supabase-js'
import ts from 'typescript'

const require = createRequire(import.meta.url)
// react-scanner es CommonJS y no publica tipos.
const scanner = require('react-scanner') as {
  run: (config: Record<string, unknown>, configDir: string, method: 'programmatic') => Promise<unknown>
}

// ── Configuración ────────────────────────────────────────────────────────────

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const UI_DIR = path.join(ROOT, 'packages/ui/src')
const COMPONENTS_DIR = path.join(UI_DIR, 'components')
const STORIES_DIR = path.join(ROOT, 'apps/storybook/stories')

/** Apps que consumen el sistema de diseño. La clave es el nombre que se guarda. */
const APPS: Record<string, string> = {
  web: path.join(ROOT, 'apps/web/src'),
  academy: path.join(ROOT, 'apps/academy/src'),
}

/**
 * Elementos nativos que tienen equivalente en el sistema de diseño.
 * Un conteo alto indica que la app reimplementa algo que @olaac/ui ya resuelve.
 */
const NATIVOS: Record<string, string> = {
  button: 'button',
  input: 'input',
  label: 'label',
  select: 'select',
  table: 'table',
  dialog: 'dialog',
}

const IMPORTED_FROM = /^@olaac\/ui(\/|$)/
const DRY_RUN = process.argv.includes('--dry-run') || process.env.DRY_RUN === 'true'
const IS_CI = process.env.CI === 'true'

// ── Tipos del raw-report de react-scanner ────────────────────────────────────

interface Instance {
  props: Record<string, unknown>
  propsSpread: boolean
  location: { file: string; start: { line: number; column: number } }
}

interface RawNode {
  instances?: Instance[]
  components?: Record<string, RawNode>
}

type RawReport = Record<string, RawNode>

interface Ubicacion {
  app: string
  archivo: string
  linea: number
  elemento: string
}

interface ComponentMetric {
  componente: string
  exports: string[]
  usos: number
  usos_por_app: Record<string, number>
  archivos: number
  props: Record<string, number>
  ubicaciones: Ubicacion[]
  usos_en_storybook: number
  storybook_id: string | null
  ultimo_cambio: string | null
  cambios_90d: number
}

// ── Utilidades ───────────────────────────────────────────────────────────────

function log(msg: string) {
  console.log(msg)
}

async function group(title: string, fn: () => Promise<void>): Promise<void> {
  if (IS_CI) console.log(`::group::${title}`)
  else console.log(`\n▸ ${title}`)
  try {
    await fn()
  } finally {
    if (IS_CI) console.log('::endgroup::')
  }
}

function rel(file: string): string {
  return path.relative(ROOT, file).split(path.sep).join('/')
}

/** Aplana el raw-report: { 'Toast.Root': [instancias], 'Button': [...] } */
function flatten(report: RawReport, prefix = ''): Map<string, Instance[]> {
  const out = new Map<string, Instance[]>()
  for (const [name, node] of Object.entries(report)) {
    const full = prefix ? `${prefix}.${name}` : name
    if (node.instances?.length) out.set(full, node.instances)
    if (node.components) {
      for (const [k, v] of flatten(node.components, full)) out.set(k, v)
    }
  }
  return out
}

async function rawScan(crawlFrom: string, importedFrom?: RegExp): Promise<Map<string, Instance[]>> {
  const report = (await scanner.run(
    {
      crawlFrom,
      includeSubComponents: true,
      ...(importedFrom ? { importedFrom } : {}),
      exclude: ['node_modules', '.next', 'dist'],
      processors: ['raw-report'],
    },
    ROOT,
    'programmatic',
  )) as RawReport
  return flatten(report)
}

// ── 1. Mapa export → carpeta del componente ──────────────────────────────────

/** Nombres de valor (no tipos) que exporta un archivo. */
function valueExports(file: string): string[] {
  const src = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const names: string[] = []
  const isExported = (n: ts.Node) =>
    ts.canHaveModifiers(n) && (ts.getModifiers(n) ?? []).some((m) => m.kind === ts.SyntaxKind.ExportKeyword)

  for (const st of src.statements) {
    if (ts.isVariableStatement(st) && isExported(st)) {
      for (const d of st.declarationList.declarations) if (ts.isIdentifier(d.name)) names.push(d.name.text)
    } else if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st)) && isExported(st) && st.name) {
      names.push(st.name.text)
    } else if (ts.isExportDeclaration(st) && !st.isTypeOnly && st.exportClause && ts.isNamedExports(st.exportClause)) {
      for (const el of st.exportClause.elements) if (!el.isTypeOnly) names.push(el.name.text)
    }
  }
  return names
}

/**
 * Devuelve { exportName → carpeta }. Las carpetas re-exportadas con namespace
 * en src/index.ts (`export * as Select from './components/select'`) se
 * registran con el nombre del namespace; react-scanner reporta sus
 * subcomponentes como `Select.Trigger`.
 */
function buildExportMap(): { exportMap: Map<string, string>; folders: string[]; exportsByFolder: Map<string, string[]> } {
  const index = readFileSync(path.join(UI_DIR, 'index.ts'), 'utf8')
  const namespaces = new Map<string, string>()
  for (const m of index.matchAll(/export \* as (\w+) from '\.\/components\/([\w-]+)'/g)) {
    namespaces.set(m[2]!, m[1]!)
  }

  const folders = readdirSync(COMPONENTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()

  const exportMap = new Map<string, string>()
  const exportsByFolder = new Map<string, string[]>()

  for (const folder of folders) {
    const ns = namespaces.get(folder)
    const names = ns ? [ns] : valueExports(path.join(COMPONENTS_DIR, folder, 'index.tsx'))
    // Solo componentes (PascalCase); las utilidades como getScoreColor no son JSX.
    const components = names.filter((n) => /^[A-Z]/.test(n))
    exportsByFolder.set(folder, components)
    for (const n of components) exportMap.set(n, folder)
  }
  return { exportMap, folders, exportsByFolder }
}

// ── 2. Storybook ─────────────────────────────────────────────────────────────

/** Réplica de `sanitize` de Storybook para construir los ids de las páginas de docs. */
function sbSanitize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ ’–—―′¿'`~!@#$%^&*()_|+\-=?;:'",.<>{}[\]\\/]/gi, '-')
    .replace(/-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '')
}

function storybookDocsName(): string {
  const main = readFileSync(path.join(ROOT, 'apps/storybook/.storybook/main.ts'), 'utf8')
  return main.match(/defaultName:\s*['"]([^'"]+)['"]/)?.[1] ?? 'Docs'
}

// ── 3. Git ───────────────────────────────────────────────────────────────────

function git(args: string[]): string {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}

// ── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const { exportMap, folders, exportsByFolder } = buildExportMap()
  const folderOf = (name: string) => exportMap.get(name.split('.')[0]!)

  const metrics = new Map<string, ComponentMetric>(
    folders.map((f) => [
      f,
      {
        componente: f,
        exports: exportsByFolder.get(f) ?? [],
        usos: 0,
        usos_por_app: Object.fromEntries(Object.keys(APPS).map((a) => [a, 0])),
        archivos: 0,
        props: {},
        ubicaciones: [],
        usos_en_storybook: 0,
        storybook_id: null,
        ultimo_cambio: null,
        cambios_90d: 0,
      },
    ]),
  )
  const archivosPorComponente = new Map<string, Set<string>>(folders.map((f) => [f, new Set()]))
  const nativos: Record<string, Record<string, number>> = Object.fromEntries(
    Object.keys(NATIVOS).map((n) => [n, Object.fromEntries(Object.keys(APPS).map((a) => [a, 0]))]),
  )
  const noMapeados = new Set<string>()

  // 3a. Uso en las apps
  await group('Uso de @olaac/ui en las apps', async () => {
    for (const [app, dir] of Object.entries(APPS)) {
      const usage = await rawScan(dir, IMPORTED_FROM)
      for (const [name, instances] of usage) {
        const folder = folderOf(name)
        const m = folder ? metrics.get(folder) : undefined
        if (!m || !folder) {
          noMapeados.add(name)
          continue
        }
        for (const inst of instances) {
          m.usos++
          m.usos_por_app[app] = (m.usos_por_app[app] ?? 0) + 1
          for (const prop of Object.keys(inst.props)) m.props[prop] = (m.props[prop] ?? 0) + 1
          const archivo = rel(inst.location.file)
          archivosPorComponente.get(folder)!.add(archivo)
          m.ubicaciones.push({ app, archivo, linea: inst.location.start.line, elemento: name })
        }
      }
      // Todos los elementos JSX (sin filtro de import) para contar nativos.
      const all = await rawScan(dir)
      for (const tag of Object.keys(NATIVOS)) nativos[tag]![app] = all.get(tag)?.length ?? 0
      log(`  ${app}: ${[...usage.values()].reduce((s, i) => s + i.length, 0)} instancias de @olaac/ui`)
    }
  })

  for (const [folder, files] of archivosPorComponente) metrics.get(folder)!.archivos = files.size

  // 3b. Cobertura en Storybook
  const docsName = storybookDocsName()
  log('\n▸ Cobertura en Storybook')
  const storyUsage = await rawScan(STORIES_DIR, IMPORTED_FROM)
  const storyFilesByFolder = new Map<string, Set<string>>()
  for (const [name, instances] of storyUsage) {
    const folder = folderOf(name)
    if (!folder) continue
    const m = metrics.get(folder)!
    m.usos_en_storybook += instances.length
    for (const inst of instances) {
      if (!storyFilesByFolder.has(folder)) storyFilesByFolder.set(folder, new Set())
      storyFilesByFolder.get(folder)!.add(inst.location.file)
    }
  }
  // Página de docs: la historia cuyo `component:` es un export del componente;
  // si no hay, la primera historia de Componentes/ que lo usa.
  const storyFiles = readdirSync(path.join(STORIES_DIR, 'componentes')).map((f) =>
    path.join(STORIES_DIR, 'componentes', f),
  )
  for (const file of storyFiles) {
    const src = readFileSync(file, 'utf8')
    const title = src.match(/title:\s*['"]([^'"]+)['"]/)?.[1]
    const comp = src.match(/component:\s*(\w+(?:\.\w+)?)/)?.[1]
    const folder = comp ? folderOf(comp) : undefined
    if (title && folder) metrics.get(folder)!.storybook_id = `${sbSanitize(title)}--${sbSanitize(docsName)}`
  }
  for (const [folder, files] of storyFilesByFolder) {
    const m = metrics.get(folder)!
    if (m.storybook_id) continue
    const file = [...files].sort().find((f) => f.includes(`${path.sep}componentes${path.sep}`))
    const title = file ? readFileSync(file, 'utf8').match(/title:\s*['"]([^'"]+)['"]/)?.[1] : undefined
    if (title) m.storybook_id = `${sbSanitize(title)}--${sbSanitize(docsName)}`
  }

  // 3c. Mantenimiento (requiere historial completo: fetch-depth: 0 en CI)
  for (const folder of folders) {
    const dir = path.join('packages/ui/src/components', folder)
    const m = metrics.get(folder)!
    m.ultimo_cambio = git(['log', '-1', '--format=%cI', '--', dir]) || null
    const commits = git(['log', '--since=90 days ago', '--format=%H', '--', dir])
    m.cambios_90d = commits ? commits.split('\n').length : 0
  }

  // Orden estable de ubicaciones
  for (const m of metrics.values()) {
    m.ubicaciones.sort((a, b) => a.archivo.localeCompare(b.archivo) || a.linea - b.linea)
  }

  // ── Resumen ────────────────────────────────────────────────────────────────
  const rows = [...metrics.values()].sort((a, b) => b.usos - a.usos)
  console.table(
    rows.map((m) => ({
      componente: m.componente,
      usos: m.usos,
      ...m.usos_por_app,
      archivos: m.archivos,
      storybook: m.usos_en_storybook,
      cambios_90d: m.cambios_90d,
    })),
  )
  log('Nativos que duplican al sistema: ' + JSON.stringify(nativos))
  if (noMapeados.size) log(`⚠ Nombres sin componente asociado: ${[...noMapeados].join(', ')}`)

  const commitSha = process.env.GITHUB_SHA ?? (git(['rev-parse', 'HEAD']) || null)

  if (DRY_RUN) {
    if (process.argv.includes('--json')) console.log(JSON.stringify({ commitSha, nativos, rows }, null, 2))
    log('\nDry-run: no se escribió en Supabase.')
    return
  }

  // ── Escritura ──────────────────────────────────────────────────────────────
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error('Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY')
  const supabase = createClient(url, key, { auth: { persistSession: false } })

  const archivosEscaneados = new Set(rows.flatMap((m) => m.ubicaciones.map((u) => u.archivo))).size

  const { data: scan, error: scanError } = await supabase
    .from('dls_scans')
    .insert({
      commit_sha: commitSha,
      apps: Object.keys(APPS),
      archivos_con_uso: archivosEscaneados,
      nativos,
    })
    .select('id')
    .single()
  if (scanError || !scan) throw new Error(`No se pudo crear el escaneo: ${scanError?.message}`)

  const { error: metricsError } = await supabase
    .from('dls_component_metrics')
    .insert(rows.map((m) => ({ ...m, scan_id: scan.id })))
  if (metricsError) {
    // Sin métricas el escaneo no sirve: se elimina para no dejar un punto vacío en la serie.
    await supabase.from('dls_scans').delete().eq('id', scan.id)
    throw new Error(`No se pudieron guardar las métricas: ${metricsError.message}`)
  }

  log(`\n✓ Escaneo ${scan.id} guardado (${rows.length} componentes, commit ${commitSha?.slice(0, 7) ?? '—'}).`)
}

main().catch((err) => {
  console.error(IS_CI ? `::error::${err.message}` : err)
  process.exit(1)
})
