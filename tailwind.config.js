/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./client/src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F3F0E9',
        surface: '#FBFAF6',
        ink: '#1A1A17',
        'ink-soft': '#54514A',
        line: '#E2DDD1',
        'line-strong': '#CFC8B8',
        teal: {
          DEFAULT: '#14564E',
          soft: '#E4EDEA',
        },
        terra: {
          DEFAULT: '#B85C38',
          soft: '#F3E3DA',
        },
        slate: {
          diag: '#6B7280',
          soft: '#E8E7E3',
        },
        amber: '#C8932A',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(26,26,23,.04), 0 8px 24px rgba(26,26,23,.06)',
        drawer: '-12px 0 40px rgba(26,26,23,.18)',
      },
    },
  },
  plugins: [],
};
