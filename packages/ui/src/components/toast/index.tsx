'use client'

/**
 * Toast — Notificaciones temporales (Radix Toast) con estilos OLAAC.
 * Uso: import { Toast } from '@olaac/ui' → <Toast.Provider>, <Toast.Root>, <Toast.Viewport>…
 *
 * WCAG
 * - 4.1.3 Mensajes de estado: Radix anuncia el toast en una región aria-live sin mover el foco.
 * - 2.2.1 Tiempo ajustable: el temporizador se pausa al pasar el ratón o al enfocar la notificación;
 *   usa una duración generosa (≥ 8 s) y no pongas en un toast información que solo esté ahí.
 * - 2.1.1 Teclado: F8 lleva el foco a la región de notificaciones; Esc cierra la notificación enfocada.
 */
import * as ToastPrimitive from '@radix-ui/react-toast'
import { X } from 'lucide-react'
import * as React from 'react'

import { cn } from '../../lib/utils'

// Piezas de Radix sin estilos propios (se reexportan tal cual)
export { Provider } from '@radix-ui/react-toast'

export const Viewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Viewport>
>(({ className, label = 'Notificaciones ({hotkey})', ...props }, ref) => (
  <ToastPrimitive.Viewport
    ref={ref}
    label={label}
    className={cn(
      'fixed bottom-4 right-4 z-50 flex w-96 max-w-[calc(100vw-2rem)] flex-col gap-2 focus-visible:outline-none',
      className
    )}
    {...props}
  />
))
Viewport.displayName = ToastPrimitive.Viewport.displayName

export const Root = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Root>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Root
    ref={ref}
    className={cn(
      'flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-lg',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc] focus-visible:ring-offset-2',
      className
    )}
    {...props}
  />
))
Root.displayName = ToastPrimitive.Root.displayName

export const Title = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Title ref={ref} className={cn('text-sm font-semibold text-gray-900', className)} {...props} />
))
Title.displayName = ToastPrimitive.Title.displayName

export const Description = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Description ref={ref} className={cn('text-sm text-gray-700', className)} {...props} />
))
Description.displayName = ToastPrimitive.Description.displayName

export const Action = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Action
    ref={ref}
    className={cn(
      'inline-flex h-8 shrink-0 items-center rounded-md border border-gray-300 bg-white px-3 text-sm font-medium text-gray-900',
      'hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc] focus-visible:ring-offset-2',
      className
    )}
    {...props}
  />
))
Action.displayName = ToastPrimitive.Action.displayName

export const Close = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Close>
>(({ className, children, ...props }, ref) => (
  <ToastPrimitive.Close
    ref={ref}
    className={cn(
      'shrink-0 rounded p-1 text-gray-600 hover:text-gray-900',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc]',
      className
    )}
    {...props}
  >
    {children ?? (
      <>
        <X className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Cerrar notificación</span>
      </>
    )}
  </ToastPrimitive.Close>
))
Close.displayName = ToastPrimitive.Close.displayName
