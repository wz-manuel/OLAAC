/**
 * OLAAC DLS — lectura de los indicadores del sistema de diseño (@olaac/ui).
 * Los datos los escribe toolchain/dls-scanner (migración 025).
 */
import { createClient } from '@/lib/supabase/server'
import type { Tables } from '@/lib/supabase/types'

export const STORYBOOK_URL = 'https://olaac-storybook.vercel.app'
export const REPO_URL = 'https://github.com/wz-manuel/OLAAC'

/** Equivalente en el sistema de cada elemento nativo que mide el escáner. */
export const NATIVO_EQUIVALENTE: Record<string, { componente: string; nombre: string }> = {
  button: { componente: 'button', nombre: 'Button' },
  input: { componente: 'input', nombre: 'Input' },
  label: { componente: 'label', nombre: 'Label' },
  select: { componente: 'select', nombre: 'Select' },
  table: { componente: 'table', nombre: 'Table' },
  dialog: { componente: 'dialog', nombre: 'Dialog' },
}

export interface Ubicacion {
  app: string
  archivo: string
  linea: number
  elemento: string
}

export type DlsScan = Omit<Tables<'dls_scans'>, 'nativos'> & {
  nativos: Record<string, Record<string, number>>
}

export type DlsComponentMetric = Omit<
  Tables<'dls_component_metrics'>,
  'usos_por_app' | 'props' | 'ubicaciones'
> & {
  usos_por_app: Record<string, number>
  props: Record<string, number>
  ubicaciones: Ubicacion[]
}

export function storybookDocsUrl(id: string): string {
  return `${STORYBOOK_URL}/?path=/docs/${encodeURIComponent(id)}`
}

export function sourceUrl(u: Pick<Ubicacion, 'archivo' | 'linea'>, sha: string | null): string {
  return `${REPO_URL}/blob/${sha ?? 'main'}/${u.archivo.split('/').map(encodeURIComponent).join('/')}#L${u.linea}`
}

export function formatFecha(iso: string, conHora = false): string {
  return new Date(iso).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(conHora ? { hour: '2-digit', minute: '2-digit', timeZone: 'America/Mazatlan' } : {}),
  })
}

/** Último escaneo con sus métricas por componente. */
export async function getUltimoEscaneo(): Promise<{
  scan: DlsScan | null
  metrics: DlsComponentMetric[]
  error: boolean
}> {
  const supabase = await createClient()
  const { data: scan, error } = await supabase
    .from('dls_scans')
    .select('*')
    .order('measured_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) return { scan: null, metrics: [], error: true }
  if (!scan) return { scan: null, metrics: [], error: false }

  const { data: metrics, error: mErr } = await supabase
    .from('dls_component_metrics')
    .select('*')
    .eq('scan_id', scan.id)
    .order('usos', { ascending: false })
    .order('componente', { ascending: true })

  return {
    scan: scan as unknown as DlsScan,
    metrics: (metrics ?? []) as unknown as DlsComponentMetric[],
    error: Boolean(mErr),
  }
}

/** Serie de usos de un componente, del escaneo más antiguo al más reciente (máx. 52). */
export async function getHistorialComponente(
  componente: string,
): Promise<{ measured_at: string; usos: number }[]> {
  const supabase = await createClient()
  const { data: scans } = await supabase
    .from('dls_scans')
    .select('id, measured_at')
    .order('measured_at', { ascending: false })
    .limit(52)
  if (!scans?.length) return []

  const { data } = await supabase
    .from('dls_component_metrics')
    .select('scan_id, usos')
    .eq('componente', componente)
    .in('scan_id', scans.map((s) => s.id))

  const fecha = new Map(scans.map((s) => [s.id, s.measured_at]))
  return (data ?? [])
    .map((r) => ({ measured_at: fecha.get(r.scan_id)!, usos: r.usos }))
    .sort((a, b) => a.measured_at.localeCompare(b.measured_at))
}
