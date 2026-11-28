/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Tailwind styles only apply inside a `.tw` wrapper (inner pages and the live widgets).
  // The home page, nav and footer are styled by src/styles/site.css.
  important: '.tw',
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        night: {
          0: '#0a0a0a',
          1: '#0d0d0d',
          2: '#141414',
          3: '#1c1c1c',
        },
        line: {
          DEFAULT: '#1f1f1f',
          2: '#2e2e2e',
        },
        ink: {
          DEFAULT: '#f1efe9',
          2: '#b4b4b4',
          3: '#8a8a8a',
        },
        moon: {
          DEFAULT: '#c8c8c8',
          dim: '#6b6b6b',
        },
        amber: {
          DEFAULT: '#ffb800',
          hot: '#ffd98a',
          deep: '#b86a12',
        },
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"Martian Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: {
        decay: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
