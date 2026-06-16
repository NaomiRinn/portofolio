/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neoYellow: '#FFE600',
        neoCyan: '#00F0FF',
        neoPink: '#FF007A',
        neoGreen: '#39FF14',
        neoPurple: '#8A2BE2',
        neoDark: '#0B0F19',
        neoLight: '#F3F4F6',
        neoCardBg: '#1F2937',
      },
      boxShadow: {
        'neo-black': '4px 4px 0px 0px #000000',
        'neo-black-lg': '8px 8px 0px 0px #000000',
        'neo-black-xl': '12px 12px 0px 0px #000000',
        'neo-cyan': '4px 4px 0px 0px #00F0FF',
        'neo-pink': '4px 4px 0px 0px #FF007A',
        'neo-green': '4px 4px 0px 0px #39FF14',
      },
      borderWidth: {
        '3': '3px',
        '6': '6px',
        '8': '8px',
      }
    },
  },
  plugins: [],
}

