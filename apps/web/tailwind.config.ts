import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0a0e1a',
          900: '#111827',
          800: '#1e293b',
          700: '#334155',
        },
        primary: {
          DEFAULT: '#3b82f6',
          500: '#3b82f6',
        },
        accent: {
          DEFAULT: '#06b6d4',
          500: '#06b6d4',
        },
        success: {
          DEFAULT: '#22c55e',
          500: '#22c55e',
        },
        warning: {
          DEFAULT: '#f59e0b',
          500: '#f59e0b',
        },
        critical: {
          DEFAULT: '#ef4444',
          500: '#ef4444',
        }
      },
    },
  },
  plugins: [],
};
export default config;
