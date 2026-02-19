/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#1B5E20',      // Deep Forest Green
        secondary: '#66BB6A',    // Lime Green
        accent: '#FFA726',       // Amber
        danger: '#D32F2F',       // Red
        background: '#F9FAF7',   // Off-white
        card: '#FFFFFF',
        textPrimary: '#212121',
        textSecondary: '#757575',
      },
    },
  },
  plugins: [],
}
