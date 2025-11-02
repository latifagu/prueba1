import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf4f5',
          100: '#fce7eb',
          200: '#f9d0d9',
          300: '#f5a8b8',
          400: '#ef7591',
          500: '#e5486d',
          600: '#d1295b',
          700: '#b01e4d',
          800: '#931c47',
          900: '#7d1b42',
        },
        gold: {
          50: '#fefbec',
          100: '#fdf4c9',
          200: '#fbe88e',
          300: '#f9d753',
          400: '#f7c428',
          500: '#f1a50f',
          600: '#d57e0a',
          700: '#b1590c',
          800: '#904511',
          900: '#763911',
        },
      },
    },
  },
  plugins: [],
};
export default config;
