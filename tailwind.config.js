/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          950: '#0b0f14',
          900: '#0f1520',
          850: '#141e2c',
          800: '#182435',
          700: '#243648',
        },
        line: {
          subtle: '#1c2d3f',
          strong: '#243648',
        },
        accent: {
          blue: '#4a9eff',
          'blue-dim': '#2d6bcc',
          steel: '#7ab3e0',
          green: '#3ddc84',
          amber: '#f0a500',
          violet: '#8b5cf6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'grid-subtle':
          'linear-gradient(to right, rgba(74, 158, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(74, 158, 255, 0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-48': '48px 48px',
      },
    },
  },
  plugins: [],
}
