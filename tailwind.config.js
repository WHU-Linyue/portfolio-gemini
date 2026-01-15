/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 根据 AGENTS.md 的设计要求，配置深色主题颜色
      colors: {
        'bg-dark': '#0a0a0a',
        'text-light': '#ffffff',
      },
    },
  },
  plugins: [],
}
