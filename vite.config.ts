import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { devtools } from '@tanstack/devtools-vite';

export default defineConfig({
  server: {
    port: 3001,
    strictPort: true,
    allowedHosts: ['.trycloudflare.com'],
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tanstackStart(),
    devtools(),
    react(),
    tailwindcss(),
  ],
});
