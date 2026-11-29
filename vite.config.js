import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/photography-by-ashley/',
  root: 'public',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'public/index.html'),
        'powell-wedding': resolve(__dirname, 'public/powell-wedding.html'),
        portraits: resolve(__dirname, 'public/portraits.html')
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
})