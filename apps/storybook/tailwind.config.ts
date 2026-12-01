import type { Config } from 'tailwindcss'
import { colors, spacing } from '@olaac/ui/tokens'

// Misma configuración que apps/web: Storybook debe mostrar los componentes tal como se ven en producción.
const config: Config = {
  darkMode: ['class'],
  content: ['./stories/**/*.{ts,tsx,mdx}', './.storybook/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: colors.brand,
        accent: colors.accent,
        ice: colors.ice,
        a11y: colors.a11y,
        score: colors.score,
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      maxWidth: spacing.container,
    },
  },
  plugins: [],
}

export default config
