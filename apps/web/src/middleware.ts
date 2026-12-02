import { NextRequest, NextResponse } from 'next/server'
import createIntlMiddleware from 'next-intl/middleware'

import { routing } from '@/i18n/routing'
import { checkRateLimit } from '@/lib/rate-limit'
import { updateSession } from '@/lib/supabase/middleware'

const handleI18nRouting = createIntlMiddleware(routing)

const PROTECTED_ROUTES = [
  '/tickets',
  '/admin',
  '/voluntarios/inscribirse',
  '/voluntarios/mi-panel',
  '/distintivo/mi-organizacion',
  '/distintivo/solicitar',
  '/registro/completar',
]

// OLAAC DLS: dls.olaac.org sirve el dashboard del sistema de diseño (/olaac-dls).
// En local se puede probar con http://dls.localhost:3000.
const DLS_HOSTS = new Set(['dls.olaac.org', 'dls.localhost'])
const DLS_BASE = '/olaac-dls'

const API_V1_RATE_LIMIT = 120
const API_V1_WINDOW_MS  = 60 * 1000

function stripLocale(pathname: string): string {
  return pathname.replace(/^\/(en|pt)(\/|$)/, '/') || '/'
}

function getLocalePrefix(pathname: string): string {
  const match = pathname.match(/^\/(en|pt)(\/|$)/)
  return match ? `/${match[1]}` : ''
}

/**
 * En el subdominio del DLS, la raíz muestra /olaac-dls y las rutas /olaac-dls/*
 * se sirven tal cual. Cualquier otra ruta (enlaces del encabezado, login…)
 * redirige al dominio principal para no duplicar el sitio en el subdominio.
 */
function handleDlsHost(request: NextRequest): NextResponse {
  const { pathname, search, protocol, port } = request.nextUrl
  const cleanPath = stripLocale(pathname)

  if (cleanPath === '/') {
    const url = request.nextUrl.clone()
    url.pathname = `${getLocalePrefix(pathname)}${DLS_BASE}`
    return handleI18nRouting(new NextRequest(url, request))
  }

  if (cleanPath === DLS_BASE || cleanPath.startsWith(`${DLS_BASE}/`)) {
    return handleI18nRouting(request)
  }

  const host = request.headers.get('host')?.split(':')[0] ?? ''
  const main = new URL(`${protocol}//${host.replace(/^dls\./, '')}${port ? `:${port}` : ''}`)
  return NextResponse.redirect(new URL(`${pathname}${search}`, main), 308)
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/api/')) {
    if (pathname.startsWith('/api/v1')) {
      const ip =
        request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
        request.headers.get('x-real-ip') ??
        'anonymous'
      const rl = checkRateLimit(`api:${ip}`, API_V1_RATE_LIMIT, API_V1_WINDOW_MS)
      if (!rl.success) {
        return new NextResponse(
          JSON.stringify({ error: 'Too many requests. Límite: 120 req/min por IP.' }),
          {
            status: 429,
            headers: {
              'Content-Type': 'application/json',
              'X-RateLimit-Limit':     String(API_V1_RATE_LIMIT),
              'X-RateLimit-Remaining': '0',
              'X-RateLimit-Reset':     String(Math.ceil(rl.resetAt / 1000)),
              'Retry-After':           String(Math.ceil((rl.resetAt - Date.now()) / 1000)),
            },
          },
        )
      }
      const response = NextResponse.next()
      response.headers.set('X-RateLimit-Limit',     String(API_V1_RATE_LIMIT))
      response.headers.set('X-RateLimit-Remaining', String(rl.remaining))
      response.headers.set('X-RateLimit-Reset',     String(Math.ceil(rl.resetAt / 1000)))
      return response
    }
    return NextResponse.next()
  }

  if (pathname.startsWith('/auth/')) return NextResponse.next()

  const host = request.headers.get('host')?.split(':')[0] ?? ''
  if (DLS_HOSTS.has(host)) return handleDlsHost(request)

  const intlResponse = handleI18nRouting(request)
  const isI18nRedirect = intlResponse.status >= 300 && intlResponse.status < 400

  const { supabaseResponse, user } = await updateSession(request)

  // Mezclar cookies de sesión Supabase en la respuesta i18n (cubre redirects y rewrites)
  supabaseResponse.cookies.getAll().forEach((cookie) => {
    intlResponse.cookies.set(cookie.name, cookie.value, cookie)
  })

  if (isI18nRedirect) {
    return intlResponse
  }

  const cleanPath = stripLocale(pathname)
  const localePrefix = getLocalePrefix(pathname)

  const isProtected = PROTECTED_ROUTES.some((r) => cleanPath.startsWith(r))

  if (isProtected && !user) {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = `${localePrefix}/login`
    loginUrl.searchParams.set('next', pathname)
    return NextResponse.redirect(loginUrl)
  }

  if (cleanPath === '/login' && user) {
    const homeUrl = request.nextUrl.clone()
    homeUrl.pathname = localePrefix || '/'
    homeUrl.searchParams.delete('next')
    return NextResponse.redirect(homeUrl)
  }

  // Retornar intlResponse (puede tener rewrite para el locale por defecto)
  return intlResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
