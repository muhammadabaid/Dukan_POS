/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F6F7F3',
        surface: '#FFFFFF',
        ink: '#16231D',
        muted: '#657069',
        primary: { DEFAULT: '#1F6E5C', dark: '#144B3F', light: '#E7F1EE' },
        amber: { DEFAULT: '#E8A33D', light: '#FBF0DC' },
        danger: { DEFAULT: '#C1443A', light: '#FBE9E7' },
        line: '#E3E6DE',
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
