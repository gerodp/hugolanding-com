/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './themes/**/*.html',
    './content/**/*.{md,html}',
    './themes/**/*.{js,css}',
    './layouts/**/*.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        // One typeface everywhere: a readable monospace stack (no extra font
        // load — system fonts only).
        sans: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'Liberation Mono',
          'monospace',
        ],
      },
      colors: {
        // Brand color: warm gold on near-black, tuned to stay legible at every shade.
        primary: {
          50: '#fdf6e8',
          100: '#f8e7bf',
          200: '#f0d28c',
          300: '#e6ba5c',
          400: '#dba53f',
          500: '#c98f30',
          600: '#b8862c',
          700: '#9c7126',
          800: '#7a591f',
          900: '#5c4318',
          950: '#2e210c',
        },
        ink: '#0b1120',
      },
    },
  },
  plugins: [],
}
