/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}",],
  theme: {
    extend: {
       keyframes: {
        'spin-y': {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
      },
      
      animation: {
        'spin-y': 'spin-y 2s linear',
      },
      colors:{
        'turq': {
    '50': '#effefa',
    '100': '#cafdf3',
    '200': '#95faea',
    '300': '#58f0dc',
    '400': '#40e0d0',
    '500': '#0cc0b1',
    '600': '#079a91',
    '700': '#0a7b75',
    '800': '#0d625e',
    '900': '#10514e',
    '950': '#023131',
},

      'pink': {
    '50': '#fff1f3',
    '100': '#ffe3e7',
    '200': '#ffc0cb',
    '300': '#ffa2b3',
    '400': '#fe6e8b',
    '500': '#f83b66',
    '600': '#e51951',
    '700': '#c20e43',
    '800': '#a20f40',
    '900': '#8a113c',
    '950': '#4d041c',
},
'mine-shaft': {
          '10':'red',
        '50': '#f6f6f6',
        '100': '#e7e7e7',
        '200': '#d1d1d1',
        '300': '#b0b0b0',
        '400': '#888888',
        '500': '#6d6d6d',
        '600': '#5d5d5d',
        '700': '#4f4f4f',
        '800': '#454545',
        '900': '#3d3d3d',
        '950': '#2d2d2d',
      },

      

      }
    },
  },
  plugins: [],
}

