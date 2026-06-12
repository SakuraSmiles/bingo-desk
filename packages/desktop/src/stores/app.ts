/**
 * App store — 全局 UI 状态
 *
 * 包含：侧边栏折叠状态、当前主题、加载状态等
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAppStore = defineStore('app', () => {
  // 侧边栏折叠
  const sidebarCollapsed = ref(false);

  // 当前路由面包屑
  const breadcrumbs = ref<Array<{ label: string; to?: string }>>([]);

  // 主题（M3 P1-6）
  const theme = ref<'light' | 'dark'>('light');

  const isDark = computed(() => theme.value === 'dark');

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value;
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light';
  }

  function setBreadcrumbs(items: Array<{ label: string; to?: string }>) {
    breadcrumbs.value = items;
  }

  return {
    sidebarCollapsed,
    breadcrumbs,
    theme,
    isDark,
    toggleSidebar,
    toggleTheme,
    setBreadcrumbs,
  };
});
