'use client'

/**
 * DropdownMenu — Menú de acciones (Radix Dropdown Menu) con estilos OLAAC.
 * Uso: <DropdownMenu.Root><DropdownMenu.Trigger asChild><Button>Acciones</Button></DropdownMenu.Trigger>
 *        <DropdownMenu.Content><DropdownMenu.Item onSelect={…}>Editar</DropdownMenu.Item></DropdownMenu.Content></DropdownMenu.Root>
 *
 * Sigue el patrón Menu Button de la APG: role="menu"/"menuitem", aria-expanded en el disparador.
 * Teclado: Enter/Espacio/↓ abre; ↑ ↓ recorren; escribir una letra salta; Enter activa; Esc cierra
 * y devuelve el foco al disparador. Úsalo para ACCIONES; para navegar entre páginas usa enlaces o NavigationMenu.
 */
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import { Check, Circle } from 'lucide-react'
import * as React from 'react'

import { cn } from '../../lib/utils'

// Piezas de Radix sin estilos propios (se reexportan tal cual)
export { Arrow, Group, ItemIndicator, Portal, RadioGroup, Root, Sub, SubContent, SubTrigger, Trigger } from '@radix-ui/react-dropdown-menu'

const itemBase = [
  'relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-2 text-sm text-gray-900 outline-none',
  'data-[highlighted]:bg-brand-100 data-[highlighted]:text-brand-950',
  'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
  '[&_svg]:size-4 [&_svg]:shrink-0',
]

export const Content = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn('z-50 min-w-[10rem] overflow-hidden rounded-md border border-gray-200 bg-white p-1 shadow-lg', className)}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
))
Content.displayName = DropdownMenuPrimitive.Content.displayName

export const Item = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Item ref={ref} className={cn(itemBase, className)} {...props} />
))
Item.displayName = DropdownMenuPrimitive.Item.displayName

export const CheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem ref={ref} className={cn(itemBase, 'pl-8', className)} {...props}>
    <span className="absolute left-2 flex h-4 w-4 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Check aria-hidden="true" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
))
CheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName

export const RadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem ref={ref} className={cn(itemBase, 'pl-8', className)} {...props}>
    <span className="absolute left-2 flex h-4 w-4 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="!size-2 fill-current" aria-hidden="true" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
))
RadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName

export const Label = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Label ref={ref} className={cn('px-2 py-1.5 text-xs font-semibold text-gray-700', className)} {...props} />
))
Label.displayName = DropdownMenuPrimitive.Label.displayName

export const Separator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator ref={ref} className={cn('-mx-1 my-1 h-px bg-gray-200', className)} {...props} />
))
Separator.displayName = DropdownMenuPrimitive.Separator.displayName
