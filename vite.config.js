/** @type {import('vite').ViteConfig} */
export default {
  base: '/',
  build: {
    outDir: 'dist',
  },
  plugins: [],
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
  css: {
    postcss: './postcss.config.js',
  },
}