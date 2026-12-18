// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ['./index.html', './src/**/*.{js,jsx}'],
//   theme: {
//     extend: {
//       colors: {
//         ink: '#f4f4f5',     // main background — light gray (was near-black)
//         coal: '#e9e9ec',    // card background — slightly darker gray
//         smoke: '#dddde1',   // deeper gray for image placeholders
//         cloud: '#18181b',   // main text — dark (was white)
//         mist: '#5f5f66',    // muted text — medium gray (readable on light)
//         champagne: '#8a8a92', // accent — gray (was gold)
//         champagneSoft: '#a8a8b0', // lighter gray for hover
//       },
//       fontFamily: {
//         display: ['"Bodoni Moda"', 'Georgia', 'serif'],
//         body: ['"Inter"', 'system-ui', 'sans-serif'],
//       },
//       maxWidth: { shell: '1320px' },
//       letterSpacing: { luxe: '0.28em' },
//     },
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0D',          // page background
        coal: '#16161A',         // card / surface
        smoke: '#2A2A2E',        // border / divider / image placeholder
        cloud: '#F5F4F1',        // primary text (warm white)
        mist: '#9A9A9E',         // secondary / muted text
        champagne: '#C9A24B',    // gold accent
        champagneSoft: '#E0C173',// gold highlight (hover)
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { shell: '1320px' },
      letterSpacing: { luxe: '0.28em' },
    },
  },
  plugins: [],
}