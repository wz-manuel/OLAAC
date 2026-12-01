import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Input, Label } from '@olaac/ui'
import * as React from 'react'

const meta = {
  title: 'Componentes/Input y Label',
  component: Input,
  args: { placeholder: 'https://ejemplo.gob.mx' },
  parameters: {
    docs: {
      description: {
        component: `
\`Input\` es un \`<input>\` nativo con estilos; \`Label\` es un \`<label>\` (Radix Label). **Siempre van juntos**,
unidos por \`htmlFor\` e \`id\`.

**Criterios WCAG**
- **1.3.1 y 4.1.2:** la etiqueta asociada da al campo su nombre accesible. Además, al hacer clic en la etiqueta se enfoca el campo, lo que agranda el área de clic.
- **3.3.2 Etiquetas o instrucciones:** el \`placeholder\` **no es una etiqueta**: desaparece al escribir y suele tener poco contraste.
- **3.3.1 Identificación de errores:** el error se describe en texto, se une al campo con \`aria-describedby\` y se marca con \`aria-invalid="true"\` (el borde rojo es un apoyo visual, no la única señal).
- **1.3.5 Identificar el propósito de la entrada:** usa \`autoComplete\` (\`email\`, \`name\`, \`tel\`…) para que el navegador y las tecnologías de apoyo rellenen el campo.
        `,
      },
    },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const CampoConEtiqueta: Story = {
  name: 'Campo con etiqueta',
  render: (args) => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="sitio">URL del sitio a auditar</Label>
      <Input id="sitio" type="url" {...args} />
    </div>
  ),
}

export const ConInstrucciones: Story = {
  name: 'Con instrucciones (aria-describedby)',
  render: () => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="correo">Correo electrónico</Label>
      <Input id="correo" type="email" autoComplete="email" aria-describedby="correo-ayuda" />
      <p id="correo-ayuda" className="text-sm text-gray-700">
        Te enviaremos el informe de la auditoría a esta dirección.
      </p>
    </div>
  ),
}

export const ConError: Story = {
  name: 'Con error',
  render: () => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="url-error">URL del sitio a auditar</Label>
      <Input id="url-error" type="url" defaultValue="ejemplo" aria-invalid="true" aria-describedby="url-error-msg" />
      <p id="url-error-msg" className="text-sm font-medium text-a11y-error">
        <span aria-hidden="true">⚠ </span>
        Escribe una URL completa, que empiece con https://
      </p>
    </div>
  ),
}

export const Requerido: Story = {
  render: () => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="nombre">
        Nombre completo <span aria-hidden="true" className="text-a11y-error">*</span>
        <span className="sr-only">(obligatorio)</span>
      </Label>
      <Input id="nombre" required autoComplete="name" />
    </div>
  ),
}

export const Deshabilitado: Story = {
  render: () => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="org">Organización</Label>
      <Input id="org" disabled defaultValue="OLAAC" />
    </div>
  ),
}

function FormularioCompleto() {
  const [error, setError] = React.useState<string | null>(null)
  const resumenRef = React.useRef<HTMLDivElement>(null)

  return (
    <form
      noValidate
      className="grid w-96 gap-4"
      onSubmit={(e) => {
        e.preventDefault()
        const url = new FormData(e.currentTarget).get('url')?.toString() ?? ''
        if (!/^https?:\/\/.+\..+/.test(url)) {
          setError('Escribe una URL completa, que empiece con https://')
          requestAnimationFrame(() => resumenRef.current?.focus())
        } else {
          setError(null)
        }
      }}
    >
      {error && (
        <div ref={resumenRef} tabIndex={-1} role="alert" className="rounded-md border border-a11y-error bg-red-50 p-3 text-sm text-a11y-error">
          <p className="m-0 font-semibold">Hay 1 error en el formulario</p>
          <a href="#form-url" className="underline">{error}</a>
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor="form-url">URL del sitio</Label>
        <Input
          id="form-url"
          name="url"
          type="url"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'form-url-error' : undefined}
        />
        {error && (
          <p id="form-url-error" className="text-sm text-a11y-error">
            {error}
          </p>
        )}
      </div>
      <Button type="submit">Solicitar auditoría</Button>
    </form>
  )
}

export const ValidacionAccesible: Story = {
  name: 'Formulario con validación accesible',
  parameters: {
    docs: {
      description: {
        story:
          'Envía el formulario vacío. El resumen de errores aparece con `role="alert"`, recibe el foco y enlaza al campo con problemas. Así quien usa lector de pantalla se entera del error y puede ir directo a corregirlo.',
      },
    },
  },
  render: () => <FormularioCompleto />,
}
