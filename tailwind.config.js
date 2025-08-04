/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts,scss}',
    './projects/**/*.{html,ts,scss}' // If using Angular workspaces
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6', // Custom primary color
        secondary: '#10b981'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'] // Custom font
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'), // Form styling
    require('@tailwindcss/typography'), // Prose content
    require('@tailwindcss/aspect-ratio'), // Aspect ratios
    require('tailwindcss-animate') // Animations
  ],
  corePlugins: {
    aspectRatio: false, // Disable core aspect ratio if using plugin
  }
}
