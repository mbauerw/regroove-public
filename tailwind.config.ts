// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        
      },
      animation: {
        // Custom slower bounce (4 seconds per cycle)
        'bounce-slow': 'bounce 4s infinite',
        'bounce-medium': 'bounce 2s infinite',
        'bounce-fast': 'bounce 0.5s infinite',
      },
    },
  },
  plugins: [],
}

export default config