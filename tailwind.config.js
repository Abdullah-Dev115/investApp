/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './assets/icons/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './components/ui/**/*.{js,jsx,ts,tsx}',
    './lib/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        IBM: ['IBM-Regular'],
        'IBM-Thin': ['IBMPlexSansArabic-Thin'],
        'IBM-ExtraLight': ['IBMPlexSansArabic-ExtraLight'],
        'IBM-Light': ['IBMPlexSansArabic-Light'],
        'IBM-Regular': ['IBMPlexSansArabic-Regular'],
        'IBM-Medium': ['IBMPlexSansArabic-Medium'],
        'IBM-SemiBold': ['IBMPlexSansArabic-SemiBold'],
        'IBM-Bold': ['IBMPlexSansArabic-Bold'],
      },
      colors: {
        // React Native Reusables CSS variable colors
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
          50: '#e8edf8',
          100: '#d9e1f2',
          200: '#b3c2e6',
          300: '#8ca2da',
          400: '#6683cd',
          500: '#4065c1',
          600: '#3353a8',
          700: '#2a458a',
          800: '#22386c',
          900: '#1a2b51',
          950: '#121f3b',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },

        ios: {
          gray: {
            100: '#F2F2F7',
            200: '#E5E5EA',
            300: '#D1D1D6',
            400: '#C7C7CC',
            500: '#AEAEB2',
            600: '#8E8E93',
            700: '#636366',
            800: '#48484A',
            900: '#3A3A3C',
            950: '#2C2C2E',
            1000: '#1C1C1E',
          },
          bg: {
            'primary-100': '#FFFFFF',
            'primary-200': '#F2F2F7',
            'primary-300': '#2C2C2E',
            'primary-400': '#1C1C1E',
            'primary-500': '#000000',
          },
        },
        gray: {
          100: '#f0f1f2',
          200: '#e9e9eb',
          300: '#d1d2d5',
          400: '#6a6e79',
          500: '#5f636d',
          600: '#555861',
          700: '#50535b',
          800: '#404249',
          900: '#303136',
          950: '#25272a',
        },
      },
    },
  },
  plugins: [require('tailwind-corner-smoothing')],
};
