'use client'

/**
 * Tooltip — Texto de ayuda breve (Radix Tooltip) con estilos OLAAC.
 * Uso: <Tooltip.Provider><Tooltip.Root><Tooltip.Trigger asChild>…</Tooltip.Trigger><Tooltip.Content>…</Tooltip.Content></Tooltip.Root></Tooltip.Provider>
 *
 * WCAG
 * - 1.4.13 Contenido al pasar el cursor o al enfocar: aparece también con el foco del teclado,
 *   se puede descartar con Esc, se mantiene si el puntero pasa sobre él y no desaparece solo.
 * - 4.1.2: Radix enlaza el contenido al disparador con aria-describedby.
 * El tooltip complementa; nunca debe ser la única forma de saber qué hace un control
 * (en pantallas táctiles no hay "hover").
 */
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import * as React from 'react'

import { cn } from '../../lib/utils'

// Piezas de Radix sin estilos propios (se reexportan tal cual)
export { Arrow, Portal, Provider, Root, Trigger } from '@radix-ui/react-tooltip'

export const Content = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 6, children, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        'z-50 max-w-xs rounded-md bg-brand-900 px-3 py-1.5 text-xs leading-snug text-white shadow-md',
        className
      )}
      {...props}
    >
      {children}
      <TooltipPrimitive.Arrow className="fill-brand-900" />
    </TooltipPrimitive.Content>
  </TooltipPrimitive.Portal>
))
Content.displayName = TooltipPrimitive.Content.displayName
