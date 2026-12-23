/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#070711',
          900: '#0B0B1A',
          850: '#101024',
          800: '#161630',
          700: '#1E1E3F',
        },
        ink: {
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
        },
        brand: {
          indigo: '#6366F1',
          violet: '#8B5CF6',
          lavender: '#A78BFA',
          emerald: '#34D399',
        },
        accent: {
          DEFAULT: '#6366F1',
          soft: '#818CF8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'gradient-dark': 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99, 102, 241, 0.22), transparent 65%), linear-gradient(180deg, #070711 0%, #0D0C1F 100%)',
        'gradient-dark-alt': 'radial-gradient(ellipse 70% 50% at 80% 20%, rgba(139, 92, 246, 0.16), transparent 60%), radial-gradient(ellipse 60% 45% at 15% 85%, rgba(99, 102, 241, 0.12), transparent 60%), linear-gradient(180deg, #090916 0%, #0E0D22 100%)',
        'grid-dark': 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'grid-light': 'linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
    },
  },
  plugins: [],
};
