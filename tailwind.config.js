/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0F19',
        slate: {
          midnight: '#131B2E',
          border: '#1E293B',
          steel: '#94A3B8',
        },
        cyan: {
          electric: '#38BDF8',
        },
        amber: {
          spark: '#FBBF24',
        },
        alabaster: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.08) 0%, transparent 55%)',
      },
    },
  },
  plugins: [],
}