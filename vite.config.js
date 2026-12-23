import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@mui/material',
      '@mui/icons-material',
      '@emotion/react',
      '@emotion/styled',
      'react-phone-number-input',
    ],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-phone-number-input') || id.includes('libphonenumber-js')) {
              return 'vendor-phone';
            }
            if (id.includes('@mui/icons-material')) return 'vendor-mui-icons';
            if (id.includes('@mui/') || id.includes('@emotion/')) return 'vendor-mui';
            if (id.includes('react-router')) return 'vendor-router';
          }
        },
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import']
      }
    }
  }
})
