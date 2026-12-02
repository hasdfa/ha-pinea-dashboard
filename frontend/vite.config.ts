import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  define: command === 'build' ? { 'process.env.NODE_ENV': JSON.stringify('production') } : {},
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    target: 'es2020',
    outDir: '../custom_components/pinea_dashboard/frontend',
    emptyOutDir: true,
    lib: { entry: 'src/entry.tsx', formats: ['es'], fileName: () => 'pinea-dashboard.js' },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
}))
