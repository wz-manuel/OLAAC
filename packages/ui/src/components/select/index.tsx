'use client'

/**
 * Select — Lista desplegable de opciones (Radix Select) con estilos OLAAC.
 * Uso:
 *   <Label htmlFor="pais">País</Label>
 *   <Select.Root><Select.Trigger id="pais"><Select.Value placeholder="Elige…" /></Select.Trigger>
 *     <Select.Content><Select.Item value="mx">México</Select.Item></Select.Content></Select.Root>
 *
 * Sigue el patrón Combobox (solo selección) de la APG. Teclado: Enter/Espacio/↓ abre; ↑ ↓ recorren;
 * escribir una letra salta a la opción; Enter elige; Esc cierra y devuelve el foco al disparador.
 * Siempre asocia un <Label> al Trigger mediante id/htmlFor (WCAG 1.3.1, 4.1.2).
 * Si solo hay pocas opciones y no necesitas estilos especiales, un <select> nativo es igual de válido.
 */
import * as SelectPrimitive from '@radix-ui/react-select'
import { Check, ChevronDown } from 'lucide-react'
import * as React from 'react'

import { cn } from '../../lib/utils'

// Piezas de Radix sin estilos propios (se reexportan tal cual)
export { Arrow, Group, Icon, ItemIndicator, ItemText, Portal, Root, ScrollDownButton, ScrollUpButton, Value, Viewport } from '@radix-ui/react-select'

export const Trigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      'flex h-10 w-full items-center justify-between gap-2 rounded-md border border-gray-500 bg-white px-3 py-2 text-sm text-gray-900',
      'data-[placeholder]:text-gray-600',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005fcc] focus-visible:ring-offset-2',
      'disabled:cursor-not-allowed disabled:opacity-50',
      'aria-[invalid=true]:border-a11y-error',
      className
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 shrink-0 text-gray-600" aria-hidden="true" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
))
Trigger.displayName = SelectPrimitive.Trigger.displayName

export const Content = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = 'popper', ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      position={position}
      className={cn(
        'relative z-50 max-h-80 min-w-[8rem] overflow-hidden rounded-md border border-gray-200 bg-white text-gray-900 shadow-lg',
        position === 'popper' && 'w-[var(--radix-select-trigger-width)] translate-y-1',
        className
      )}
      {...props}
    >
      <SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
))
Content.displayName = SelectPrimitive.Content.displayName

export const Label = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label ref={ref} className={cn('px-2 py-1.5 text-xs font-semibold text-gray-700', className)} {...props} />
))
Label.displayName = SelectPrimitive.Label.displayName

export const Item = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex w-full cursor-default select-none items-center rounded-sm py-2 pl-8 pr-2 text-sm outline-none',
      'data-[highlighted]:bg-brand-100 data-[highlighted]:text-brand-950',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-4 w-4 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" aria-hidden="true" />
      </SelectPrimitive.ItemIndicator>
    </span>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
))
Item.displayName = SelectPrimitive.Item.displayName

export const Separator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator ref={ref} className={cn('-mx-1 my-1 h-px bg-gray-200', className)} {...props} />
))
Separator.displayName = SelectPrimitive.Separator.displayName
