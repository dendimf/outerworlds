/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // SpaceX-inspired pure black and white
        'spacex-black': '#000000',
        'spacex-white': 'rgba(240, 240, 250, 1)',
        'spacex-white-90': 'rgba(240, 240, 250, 0.9)',
        'spacex-white-70': 'rgba(240, 240, 250, 0.7)',
        'spacex-white-50': 'rgba(240, 240, 250, 0.5)',
        'spacex-white-30': 'rgba(240, 240, 250, 0.3)',
        'spacex-white-15': 'rgba(240, 240, 250, 0.15)',
        'spacex-blue': '#005288',
        'spacex-gray': 'rgba(37, 38, 40, 0.8)',

        // Keep old colors for gradual migration
        space: {
          black: '#000000',
          dark: '#050508',
          void: '#0B0B12',
          accent: '#1A1A2E',
        },
        cosmic: {
          blue: '#1E3A8A',
          cyan: '#0EA5E9',
          purple: '#7C3AED',
          gold: '#F59E0B',
          detail: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'spacex': '0.1em',
        'wider-xl': '0.15em',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
        'spin-slow': 'spin 20s linear infinite',
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(14, 165, 233, 0.2)' },
          '100%': {
            boxShadow: '0 0 20px rgba(14, 165, 233, 0.6), 0 0 10px rgba(14, 165, 233, 0.4)',
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
