/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c7d7fe',
          300: '#a4bcfd',
          400: '#7b99fa',
          500: '#5b76f5',
          600: '#4355ea',
          700: '#3743d0',
          800: '#2f39a8',
          900: '#2d3585',
          950: '#1c2157',
        },
        surface: {
          0:   '#ffffff',
          50:  '#f8f9fc',
          100: '#f1f3f9',
          200: '#e4e8f3',
          300: '#d1d8eb',
          800: '#1e2133',
          900: '#141726',
          950: '#0c0e1a',
        },
        ink: {
          100: '#c8cedf',
          200: '#9aa3bb',
          300: '#6b7592',
          400: '#4a5370',
          500: '#323a55',
          600: '#212740',
          700: '#161b2e',
        },
      },
      animation: {
        'fade-in':       'fadeIn 0.2s ease-out',
        'slide-up':      'slideUp 0.3s ease-out',
        'slide-in-right':'slideInRight 0.25s ease-out',
        'pulse-dot':     'pulseDot 1.5s ease-in-out infinite',
        'shimmer':       'shimmer 1.6s linear infinite',
        'message-in':    'messageIn 0.22s ease-out',
      },
      keyframes: {
        fadeIn:       { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:      { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideInRight: { from: { opacity: '0', transform: 'translateX(20px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%':      { opacity: '0.5', transform: 'scale(0.75)' },
        },
        shimmer: {
          from: { backgroundPosition: '-200% 0' },
          to:   { backgroundPosition:  '200% 0' },
        },
        messageIn: {
          from: { opacity: '0', transform: 'translateY(6px) scale(0.98)' },
          to:   { opacity: '1', transform: 'translateY(0)   scale(1)'   },
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #5b76f5 0%, #7b54e8 100%)',
        'gradient-dark':  'linear-gradient(135deg, #1e2133 0%, #141726 100%)',
      },
      boxShadow: {
        'glow-brand': '0 0 20px rgba(91,118,245,0.28)',
        'glow-sm':    '0 0 10px rgba(91,118,245,0.14)',
        'card':       '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)',
        'modal':      '0 24px 64px rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.18)',
        'input-focus':'0 0 0 3px rgba(91,118,245,0.15)',
      },
    },
  },
  plugins: [],
}