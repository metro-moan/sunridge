
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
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
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'pulse-glow': {
          '0%, 100%': {
            boxShadow: '0 0 15px 0px hsl(var(--primary) / 0.2)',
          },
          '50%': {
            boxShadow: '0 0 25px 5px hsl(var(--primary) / 0.4)',
          },
        },
        'bounce-in': {
            '0%': { transform: 'scale(0.8)', opacity: '0.5' },
            '50%': { transform: 'scale(1.1)', opacity: '1' },
            '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'glow-green': {
            '0%': { boxShadow: '0 0 0px 0px hsla(140, 70%, 50%, 0)' },
            '10%': { boxShadow: '0 0 20px 4px hsla(140, 70%, 50%, 0.5)' },
            '90%': { boxShadow: '0 0 20px 4px hsla(140, 70%, 50%, 0.5)' },
            '100%': { boxShadow: '0 0 0px 0px hsla(140, 70%, 50%, 0)' },
        },
        'glow-red': {
            '0%': { boxShadow: '0 0 0px 0px hsl(var(--destructive) / 0)' },
            '10%': { boxShadow: '0 0 20px 4px hsl(var(--destructive) / 0.5)' },
            '90%': { boxShadow: '0 0 20px 4px hsl(var(--destructive) / 0.5)' },
            '100%': { boxShadow: '0 0 0px 0px hsl(var(--destructive) / 0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'bounce-in': 'bounce-in 0.4s ease-out',
        'glow-green': 'glow-green 2.5s ease-out',
        'glow-red': 'glow-red 2.5s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
