/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<
    Record<string, unknown>,
    Record<string, unknown>,
    unknown
  >;
  export default component;
}

/** Tauri 2 全局变量（vite.config.ts define 注入） */
declare const __TAURI__: boolean;
