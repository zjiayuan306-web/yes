import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages 部署需要设置 base 路径
// 根据你的仓库名 zjjyy，base 应该是 '/zjjyy/'
// 如果部署到根域名（username.github.io），base 应该是 '/'
export default defineConfig({
  base: '/zjjyy/',
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
    dedupe: ['@google/generative-ai'],
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/],
      transformMixedEsModules: true,
    },
    outDir: 'dist',
  },
  optimizeDeps: {
    include: ['@google/generative-ai'],
    esbuildOptions: {
      target: 'es2020',
    },
  },
});
