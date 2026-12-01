import type { StorybookConfig } from '@storybook/react-vite'
import remarkGfm from 'remark-gfm'

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  // El orden de los globs define el orden de las secciones en la barra lateral.
  stories: [
    '../stories/introduccion/**/*.mdx',
    '../stories/fundamentos/**/*.mdx',
    '../stories/componentes/**/*.stories.@(ts|tsx)',
    '../stories/hooks/**/*.stories.@(ts|tsx)',
    '../stories/antipatrones/**/*.stories.@(ts|tsx)',
  ],
  addons: [
    {
      name: '@storybook/addon-docs',
      // GFM: tablas Markdown en las páginas MDX.
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
  ],
  staticDirs: ['../public'],
  docs: { defaultName: 'Documentación' },
  core: { disableTelemetry: true },
  typescript: { reactDocgen: 'react-docgen-typescript' },
  // Los componentes llevan 'use client' para Next.js; Vite lo ignora y avisa en cada módulo. Se silencia ese aviso.
  viteFinal: async (vite) => {
    vite.build ??= {}
    vite.build.rollupOptions ??= {}
    const previo = vite.build.rollupOptions.onwarn
    vite.build.rollupOptions.onwarn = (aviso, avisar) => {
      if (aviso.code === 'MODULE_LEVEL_DIRECTIVE') return
      if (previo) previo(aviso, avisar)
      else avisar(aviso)
    }
    return vite
  },
}

export default config
