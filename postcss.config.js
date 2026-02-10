export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {}, // autoprefixer is now included in @tailwindcss/postcss, but verify if still needed? Usually it is. Actually, with v4 postcss plugin, it is separate.
  },
}
