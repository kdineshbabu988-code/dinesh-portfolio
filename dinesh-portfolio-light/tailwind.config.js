/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F8FAFC',
        surface: '#FFFFFF',
        primary: '#0F172A',
        secondary: '#475569',
        accent: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
        },
        success: '#10B981',
        border: '#E2E8F0',
        hoverbg: '#EFF6FF',
      },
      fontFamily: {
        heading: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        num: ['"Manrope"', 'sans-serif'],
      },
      fontSize: {
        hero: ['72px', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'hero-sm': ['44px', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        section: ['40px', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'section-sm': ['30px', { lineHeight: '1.18', letterSpacing: '-0.01em' }],
        card: ['24px', { lineHeight: '1.3' }],
        body: ['18px', { lineHeight: '1.7' }],
        btn: ['16px', { lineHeight: '1.2' }],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15,23,42,0.04), 0 8px 24px rgba(15,23,42,0.06)',
        'soft-lg': '0 4px 12px rgba(15,23,42,0.05), 0 20px 48px rgba(15,23,42,0.08)',
        'accent-glow': '0 8px 24px rgba(37,99,235,0.18)',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
