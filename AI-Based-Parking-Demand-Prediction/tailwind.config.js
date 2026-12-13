/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/frontend/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Material Design 3 / Editorial Palette
        // Primary Action: Deep Indigo / Electric Orange restrained accent
        primary: {
          DEFAULT: '#ea580c', // Refined Warm Amber/Orange (Tailwind orange-600)
          hover: '#c2410c',
          light: '#ffedd5',
          dark: '#9a3412',
        },
        brand: {
          slate: '#0f172a',
          navy: '#1e293b',
          subtle: '#f8f9fc',
        },
        // Refined Light Mode (Soft off-white canvas, pure white elevated cards)
        light: {
          bg: '#f8fafc', // Soft calm neutral
          card: '#ffffff',
          cardElevated: '#f1f5f9',
          border: '#e2e8f0',
          borderSubtle: '#f1f5f9',
          muted: '#64748b',
          subtext: '#94a3b8',
        },
        // Refined Dark Mode (Sophisticated Slate)
        dark: {
          bg: '#0b1120', // Deep refined slate
          card: '#131c2e',
          cardElevated: '#1e293b',
          border: '#1e293b',
          borderSubtle: '#172033',
          muted: '#94a3b8',
          subtext: '#64748b',
        },
        // Meaningful Status Indicators
        status: {
          available: '#10b981',
          filling: '#f59e0b',
          full: '#ef4444',
          ev: '#06b6d4',
        },
        // Kinetic Rescue Emergency Breakdown Colors
        safety: {
          DEFAULT: '#FF8C00',
          hover: '#E67E00',
          light: '#FFF4E6',
          dark: '#CC7000',
        },
        charcoal: {
          50: '#F5F5F5',
          100: '#E5E5E5',
          200: '#CCCCCC',
          700: '#333333',
          800: '#222222',
          900: '#1A1A1A',
          950: '#121212',
        },
        emergency: {
          DEFAULT: '#EF4444',
          hover: '#DC2626',
          light: '#FEE2E2',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'soft': '0 4px 24px -2px rgba(15, 23, 42, 0.06)',
        'soft-lg': '0 12px 32px -4px rgba(15, 23, 42, 0.08)',
        'soft-dark': '0 8px 30px rgba(0, 0, 0, 0.3)',
      },
      borderRadius: {
        'sm': '0.375rem',
        'DEFAULT': '0.5rem',
        'md': '0.75rem',
        'lg': '1rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        'full': '9999px',
      }
    },
  },
  plugins: [],
}
