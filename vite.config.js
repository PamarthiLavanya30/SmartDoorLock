// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Only ONE export default!
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        //target: 'http://localhost:3000', // Adjust if needed
        changeOrigin: true,
      }
    }
  }
});