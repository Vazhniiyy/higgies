/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff8ba7', // Soft Coral/Pink
          hover: '#ff6b8b',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#a3d9cf', // Soft Teal
          foreground: '#1f2937',
        },
        background: '#fff9f5', // Warm Cream
        surface: '#ffffff',
        muted: '#f3f4f6',
        text: {
          DEFAULT: '#374151', // Soft Gray
          light: '#6b7280',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Or 'Nunito' for more playfulness
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      }
    },
  },
  plugins: [],
}
