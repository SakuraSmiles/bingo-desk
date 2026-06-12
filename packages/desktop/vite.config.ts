import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
// Tauri 期望固定端口 1420 + 严格 host（dev2 建议）
const host = process.env.TAURI_DEV_HOST;

export default defineConfig({
  plugins: [vue()],

  // Tauri 期望的端口
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    host: host ?? false,
    hmr: host
      ? { protocol: 'ws', host, port: 1421 }
      : undefined,
    watch: {
      // 监听 src-tauri 变化以触发 Tauri 重启
      ignored: ['**/src-tauri/**'],
    },
  },

  // 路径别名
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@bingo/shared': fileURLToPath(new URL('../shared/src/index.ts', import.meta.url)),
    },
  },

  // 生产构建
  build: {
    target: process.env.TAURI_ENV_PLATFORM === 'windows' ? 'chrome105' : 'safari13',
    minify: !process.env.TAURI_ENV_DEBUG ? 'esbuild' : false,
    sourcemap: !!process.env.TAURI_ENV_DEBUG,
  },

  // Tauri 环境变量
  envPrefix: ['VITE_', 'TAURI_ENV_*'],
  define: {
    __TAURI__: 'true',
  },
});
