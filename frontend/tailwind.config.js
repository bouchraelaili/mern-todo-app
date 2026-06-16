/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
  daisyui: {
    // true = active tous les thèmes intégrés de daisyUI (Light, Dark, Cupcake, Synthwave, Cyberpunk, ...)
    themes: true,
  },
};
