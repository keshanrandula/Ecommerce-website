/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Specified Exact Palette
        green: {
          DEFAULT: '#1F4D3A',
          dark: '#14382A',
          light: '#2A634C',
        },
        terracotta: {
          DEFAULT: '#C65D3B',
          hover: '#B04E2D',
          light: '#DE7959',
        },
        cream: {
          DEFAULT: '#FAF6EF',
          card: '#F4ECE0',
          dark: '#E8DDCB',
        },
        gold: {
          DEFAULT: '#D4A24C',
          light: '#E6BA6A',
          dark: '#BA8933',
        },
        brandText: {
          DEFAULT: '#2B2B2B',
          muted: '#666666',
          light: '#8E8E8E',
        },
        // Lanka theme aliases matching the palette
        lanka: {
          dark: '#1F4D3A',       // Exact green #1F4D3A
          darker: '#14382A',     // Deepest forest tone
          green: '#1F4D3A',
          emerald: '#2A634C',
          rust: '#C65D3B',       // Exact terracotta #C65D3B
          rustHover: '#B04E2D',
          sand: '#FAF6EF',       // Exact cream #FAF6EF
          cream: '#F4ECE0',
          stone: '#E8DDCB',
          gold: '#D4A24C',       // Exact gold #D4A24C
          goldLight: '#E6BA6A'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
