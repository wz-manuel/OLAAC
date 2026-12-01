'use client'

/**
 * Tabs — Pestañas (Radix Tabs) con estilos OLAAC.
 * Uso: <Tabs.Root defaultValue="a"><Tabs.List aria-label="…"><Tabs.Trigger value="a">…</Tabs.Trigger></Tabs.List><Tabs.Content value="a">…</Tabs.Content></Tabs.Root>
 *
 * Sigue el patrón Tabs de la APG: role="tablist" / "tab" / "tabpanel", aria-selected y aria-controls.
 * Teclado: Tab entra a la pestaña activa; ← → cambian de pestaña; Inicio/Fin van a la primera/última;
 * Tab de nuevo pasa al panel. La pestaña activa no depende solo del color: lleva un subrayado grueso (WCAG 1.4.1).
 */
import * as TabsPrimitive from '@radix-ui/react-tabs'
import * as React from 'react'

import { cn } from '../../lib/utils'

// Piezas de Radix sin estilos propios (se reexportan tal cual)
export { Root } from '@radix-ui/react-tabs'

export const List = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List ref={ref} className={cn('flex gap-1 border-b border-gray-300', className)} {...props} />
))
List.displayName = TabsPrimitive.List.displayName

export const Trigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      '-mb-px inline-flex h-10 items-center border-b-[3px] border-transparent px-4 text-sm font-medium text-gray-700',
      'hover:text-brand-900 hover:border-gray-300',
      'data-[state=active]:border-brand-700 data-[state=active]:font-semibold data-[state=active]:text-brand-900',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc] focus-visible:ring-offset-2 rounded-t-md',
      'disabled:pointer-events-none disabled:opacity-50',
      className
    )}
    {...props}
  />
))
Trigger.displayName = TabsPrimitive.Trigger.displayName

export const Content = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'pt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc] focus-visible:ring-offset-2 rounded-md',
      className
    )}
    {...props}
  />
))
Content.displayName = TabsPrimitive.Content.displayName
