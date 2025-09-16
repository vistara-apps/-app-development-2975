/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 40%, 96%)',
        text: 'hsl(222, 47%, 11%)',
        muted: 'hsl(217, 91%, 50%)',
        accent: 'hsl(323, 93%, 58%)',
        primary: 'hsl(217, 91%, 60%)',
        surface: 'hsl(0, 0%, 100%)',
        dark: {
          bg: 'hsl(222, 47%, 11%)',
          surface: 'hsl(217, 32%, 17%)',
          text: 'hsl(0, 0%, 100%)',
          muted: 'hsl(217, 10%, 64%)',
        }
      },
      borderRadius: {
        'xs': '4px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 12px 48px hsla(0, 0%, 0%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-up': 'slideUp 300ms ease-out',
      }
    },
  },
  plugins: [],
}