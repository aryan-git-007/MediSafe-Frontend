/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        // Primary brand blues
        brand: {
          50:  '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        teal: {
          50:  '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        // Semantic severity tokens — single source of truth
        safe: {
          DEFAULT: '#16a34a', // green-600
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          bg:  '#f0fdf4',
          border: '#bbf7d0',
          text: '#15803d',
        },
        caution: {
          DEFAULT: '#d97706', // amber-600
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          bg:  '#fffbeb',
          border: '#fde68a',
          text: '#92400e',
        },
        dangerous: {
          DEFAULT: '#dc2626', // red-600
          50:  '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          bg:  '#fef2f2',
          border: '#fecaca',
          text: '#991b1b',
        },
      },
      boxShadow: {
        card:       '0 2px 8px 0 rgba(0,0,0,0.06)',
        'card-hover':'0 6px 20px 0 rgba(0,0,0,0.10)',
        'card-lg':  '0 8px 32px 0 rgba(0,0,0,0.10)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      spacing: {
        // 8px grid helpers
        '18': '4.5rem',
        '22': '5.5rem',
      },
    },
  },
  plugins: [],
}
