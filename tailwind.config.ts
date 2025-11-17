// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Roboto', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
        regroove: ['Raleway', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        garamond: ['Garamond', 'serif'],
      },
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
      transitionDuration: {
        '1500': '1500ms',
        '2000': '2000ms',
        '3000': '3000ms',
        '3500': '3500ms',
        '4000': '4000ms',
      }
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide'),

  ],
}

export default config