import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['framer-motion'],
          'form-vendor': ['react-select', 'react-datepicker', 'react-phone-input-2'],
          'ui-vendor': ['lucide-react', 'react-hot-toast'],
        },
      },
    },
  },
});
