# @olaac/storybook

Storybook pedagógico del Sistema de Diseño Accesible OLAAC (`@olaac/ui`).
Cada componente documenta qué criterios WCAG cumple y cómo se usa con teclado y lector de pantalla.
El panel **Accessibility** ejecuta axe-core en vivo. La sección *Antipatrones* muestra errores frecuentes
a propósito, junto a su corrección.

## Requisitos

Node 22.12 o superior. El monorepo usa Node 24, igual que Vercel (`nvm use` lee el `.nvmrc` de la raíz).

## Comandos

```bash
pnpm --filter @olaac/storybook storybook    # desarrollo en http://localhost:6006
pnpm --filter @olaac/storybook build        # sitio estático en apps/storybook/dist
pnpm --filter @olaac/storybook type-check
```

El servidor de desarrollo se llama `storybook` y no `dev` a propósito: así `turbo run dev` levanta solo
web y academy. `turbo run build` sí compila Storybook, para detectar roturas del sistema de diseño.

## Estructura

```
stories/
  introduccion/   Bienvenida y guía de estudio (MDX)
  fundamentos/    Color y contraste, tipografía, foco visible (MDX)
  componentes/    Una historia por componente de @olaac/ui
  hooks/          useAnnounce, useFocusTrap, useReducedMotion
  antipatrones/   Errores frecuentes frente a su corrección
src/
  contraste.tsx   Calculadora y fichas de contraste WCAG
  styles.css      Tailwind + estilos base de accesibilidad
```

## Despliegue (Vercel Hobby, gratis)

Proyecto propio de Vercel con **Root Directory** `apps/storybook`. `vercel.json` define el comando de build
y la carpeta de salida.

## Añadir un componente

1. Crea `stories/componentes/MiComponente.stories.tsx`.
2. En `parameters.docs.description.component` explica: propósito, criterios WCAG, teclado y lector de pantalla.
3. Abre el panel *Accessibility* y confirma que no hay violaciones (salvo en *Antipatrones*).
