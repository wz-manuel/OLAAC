import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming/create'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'OLAAC · Sistema de Diseño Accesible',
    brandUrl: 'https://olaac.org',
    brandImage: 'logo-olaac.svg',
    brandTarget: '_self',
    colorPrimary: '#252858',
    colorSecondary: '#353e8e',
    appBg: '#f0f1f8',
    appBorderColor: '#dde0f0',
    textColor: '#1a1d40',
    barSelectedColor: '#252858',
    fontBase: 'Inter, system-ui, sans-serif',
  }),
})
