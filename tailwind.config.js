/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#101828',    // Deep Navy (Primary surface, headers, dark canvas)
        gridwhite: '#F8FAFC',   // Soft White (Light-mode background canvas)
        cardwhite: '#FFFFFF',   // Pure White (Cards, modals, raised elements)
        amp: {
          DEFAULT: '#B8F500',   // Electric Lime (Primary accent, main actions, highlighted text)
          hover: '#A6DC00',
          active: '#95C600',
          disabled: '#E5FCC2',
        },
        cobalt: '#2563EB',      // Bright Blue (Secondary CTAs, links, data badges)
        inkslate: {
          DEFAULT: '#101828',   // Primary text color
          secondary: '#667085', // Slate muted text, sub-headings, labels
          tertiary: '#8A94A1',  // Placeholders, disabled
        },
        border: {
          DEFAULT: '#E4E7EC',   // Light Grey borders
          strong: '#D0D5DD',
          focus: '#B8F500',     // Electric Lime focus ring
        },
        signal: '#2563EB',        // Secondary CTAs, links, data badges
        beacon: '#B8F500',        // Featured & Premium labels
        alert: '#D64545',
        alertred: '#D64545',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'raised': '0 1px 2px rgba(16, 24, 40, 0.06)',
        'floating': '0 4px 12px rgba(16, 24, 40, 0.10)',
        'modal': '0 16px 40px rgba(16, 24, 40, 0.18)',
      },
    },
  },
  plugins: [],
};
