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
        ground: "#F6F5F8",
        surface: {
          DEFAULT: "#FFFFFF",
          subtle: "#F9F8FA",
          muted: "#EFEDF3",
        },
        ink: {
          DEFAULT: "#1E1728",
          soft: "#4E4557",
          faint: "#867D92",
        },
        brand: {
          50: "#FAF5FC",
          100: "#F3E8F8",
          200: "#E7D0F1",
          300: "#D3ABE6",
          400: "#B97BD7",
          500: "#994CC0",
          600: "#7E36A3",
          700: "#5B2A72", // Main Accent
          800: "#49225B",
          900: "#361B43",
        },
        leaf: {
          light: "#E4F0E8",
          DEFAULT: "#2F7A4A",
          dark: "#205533",
        },
        turmeric: {
          light: "#F7EEDA",
          DEFAULT: "#B07D12",
          dark: "#845B0A",
        },
        chilli: {
          light: "#F7E5E3",
          DEFAULT: "#B3322A",
          dark: "#8B241D",
        },
        border: {
          subtle: "#E9E5EE",
          DEFAULT: "#DFDAE6",
          strong: "#CBC3D5",
        }
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        serif: ["var(--font-source-serif)", "Georgia", "serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(30, 23, 40, 0.04), 0 4px 12px rgba(30, 23, 40, 0.03)',
        'elevated': '0 4px 20px -2px rgba(30, 23, 40, 0.08), 0 2px 6px -1px rgba(30, 23, 40, 0.04)',
        'float': '0 20px 40px -15px rgba(91, 42, 114, 0.18)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
