/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Относительные пути для статической сборки frontend.
  base: './',
  plugins: [react()],
  server: {
    proxy: {
      // Браузер обращается к /api, а Vite передаёт запрос Node.js-серверу.
      '/api': {
        target: process.env.BACKEND_PROXY_URL ?? 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
