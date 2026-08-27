import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

// Run `npm run build` (or `npm run analyze`) then open dist/stats.html
// in your browser — that's your bundle analyzer view.
export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: 'dist/stats.html',
      open: false,       // set true if you want it to auto-open after build
      gzipSize: true,
      brotliSize: true,
      template: 'treemap' // try 'sunburst' or 'network' too
    })
  ],
  build: {
    sourcemap: true // needed so the analyzer / devtools can map back to real files
  }
})
