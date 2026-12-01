'use client'

/**
 * NavigationMenu — Navegación principal con submenús (Radix Navigation Menu) con estilos OLAAC.
 * Uso:
 *   <NavigationMenu.Root aria-label="Principal"><NavigationMenu.List>
 *     <NavigationMenu.Item><NavigationMenu.Link href="/">Inicio</NavigationMenu.Link></NavigationMenu.Item>
 *     <NavigationMenu.Item><NavigationMenu.Trigger>Herramientas</NavigationMenu.Trigger>
 *       <NavigationMenu.Content>…enlaces…</NavigationMenu.Content></NavigationMenu.Item>
 *   </NavigationMenu.List></NavigationMenu.Root>
 *
 * Renderiza <nav> con una lista de enlaces y botones de despliegue con aria-expanded (patrón
 * "Disclosure Navigation Menu" de la APG; NO es role="menu"). Teclado: Tab recorre; Enter/Espacio abre
 * un submenú; ↓ entra en él; Esc lo cierra. Marca la página actual con active → aria-current="page".
 */
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu'
import { ChevronDown } from 'lucide-react'
import * as React from 'react'

import { cn } from '../../lib/utils'

// Piezas de Radix sin estilos propios (se reexportan tal cual)
export { Indicator, Item, Sub } from '@radix-ui/react-navigation-menu'

const itemStyle = [
  'inline-flex h-10 items-center gap-1 rounded-md px-3 text-sm font-medium text-gray-900',
  'hover:bg-brand-50 hover:text-brand-900',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc] focus-visible:ring-offset-2',
  'data-[active]:font-semibold data-[active]:text-brand-900 data-[active]:underline data-[active]:underline-offset-4',
  'data-[state=open]:bg-brand-50',
]

export const Viewport = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <div className="absolute left-0 top-full z-50 flex justify-center">
    <NavigationMenuPrimitive.Viewport
      ref={ref}
      className={cn(
        'relative mt-2 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg',
        'md:w-[var(--radix-navigation-menu-viewport-width)]',
        className
      )}
      {...props}
    />
  </div>
))
Viewport.displayName = NavigationMenuPrimitive.Viewport.displayName

export const Root = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root ref={ref} className={cn('relative z-10 flex items-center', className)} {...props}>
    {children}
    <Viewport />
  </NavigationMenuPrimitive.Root>
))
Root.displayName = NavigationMenuPrimitive.Root.displayName

export const List = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List ref={ref} className={cn('flex list-none items-center gap-1 p-0 m-0', className)} {...props} />
))
List.displayName = NavigationMenuPrimitive.List.displayName

export const Trigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger ref={ref} className={cn(itemStyle, 'group', className)} {...props}>
    {children}
    <ChevronDown
      className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
      aria-hidden="true"
    />
  </NavigationMenuPrimitive.Trigger>
))
Trigger.displayName = NavigationMenuPrimitive.Trigger.displayName

export const Content = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Content ref={ref} className={cn('left-0 top-0 w-full p-4 md:absolute md:w-auto', className)} {...props} />
))
Content.displayName = NavigationMenuPrimitive.Content.displayName

export const Link = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Link>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Link>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Link ref={ref} className={cn(itemStyle, className)} {...props} />
))
Link.displayName = NavigationMenuPrimitive.Link.displayName
