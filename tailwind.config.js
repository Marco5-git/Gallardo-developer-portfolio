/** @type {import('tailwindcss').Config} */
export default {
  // Use 'class' strategy so dark mode is controlled by adding/removing
  // the 'dark' class on the <html> element via React state + localStorage.
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
