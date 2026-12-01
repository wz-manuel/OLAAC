import type { Preview } from '@storybook/react-vite'

import '../src/styles.css'

// El contenido del sistema está en español: el lector de pantalla debe saberlo (WCAG 3.1.1).
document.documentElement.lang = 'es'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { expanded: true, sort: 'requiredFirst' },
    a11y: {
      // Las violaciones de axe se muestran como errores en el panel "Accessibility".
      test: 'error',
      config: {},
      options: { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } },
    },
    options: {
      storySort: {
        order: ['Introducción', 'Fundamentos', ['Color y contraste', 'Tipografía', 'Foco visible', 'Tecnología'], 'Componentes', 'Hooks', 'Antipatrones'],
      },
    },
  },
}

export default preview
