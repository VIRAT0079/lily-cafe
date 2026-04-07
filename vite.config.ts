import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  // NOTE: Do NOT expose secrets via `define`. GEMINI_API_KEY must only be
  // used server-side (api/index.ts). If you need Gemini on the frontend,
  // add a proxy route in api/index.ts and call that instead.
  void env; // env is still available here if you need other non-secret vars
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      proxy: { '/api': 'http://localhost:3000' },
    },
  };
});
