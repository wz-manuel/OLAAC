import type { Meta, StoryObj } from '@storybook/react-vite'
import { SkipLink } from '@olaac/ui'

const meta = {
  title: 'Componentes/SkipLink',
  component: SkipLink,
  args: { href: '#contenido-principal' },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Enlace "Saltar al contenido principal". Es el **primer elemento enfocable** de cada página.

**Criterio WCAG 2.4.1 Evitar bloques:** sin este enlace, quien navega con teclado tiene que recorrer todo el menú en cada página antes de llegar al contenido.

**Cómo funciona:** está oculto visualmente con \`sr-only\` y aparece al recibir el foco. Apunta a \`<main id="main-content">\`, definido en el layout raíz de cada app.

**Pruébalo:** haz clic en el lienzo, justo encima de la barra de navegación, y pulsa <kbd>Tab</kbd>. Pulsa <kbd>Enter</kbd> y el siguiente <kbd>Tab</kbd> te llevará dentro del contenido.
        `,
      },
    },
  },
} satisfies Meta<typeof SkipLink>

export default meta
type Story = StoryObj<typeof meta>

export const EnUnaPagina: Story = {
  name: 'En una página',
  render: (args) => (
    <div className="relative min-h-[320px] bg-white">
      <SkipLink {...args} />
      <header className="border-b border-gray-200 p-4">
        <nav aria-label="Principal">
          <ul className="m-0 flex list-none gap-4 p-0 text-sm">
            {['Inicio', 'Scores', 'Academia', 'Distintivo', 'Voluntariado', 'Contacto'].map((x) => (
              <li key={x}>
                <a href={`#${x}`} className="text-brand-700 underline">
                  {x}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="contenido-principal" tabIndex={-1} className="p-4 focus:outline-none">
        <h1 className="text-2xl font-bold">Contenido principal</h1>
        <p className="text-sm text-gray-700">
          El foco llega aquí directamente tras activar el enlace de salto.{' '}
          <a href="#siguiente" className="text-brand-700 underline">Primer enlace del contenido</a>
        </p>
      </main>
    </div>
  ),
}
