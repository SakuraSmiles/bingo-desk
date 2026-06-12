/**
 * Settings store — 用户设置 + Adapter 模式
 *
 * M0 阶段：仅占位。
 * M1：持久化到 Tauri Store plugin。
 * P1-1：新增 mode 字段（local / remote），useApi() 据此切换 Adapter。
 */

import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { AdapterMode } from '@bingo/shared';

export const useSettingsStore = defineStore('settings', () => {
  const mode = ref<AdapterMode>('local');
  const remoteUrl = ref<string | null>(null);
  const apiKey = ref<string | null>(null); // M3 阶段由 Stronghold 加密
  const autoStartEngine = ref(true);
  const notificationsEnabled = ref(true);

  function setMode(newMode: AdapterMode) {
    mode.value = newMode;
  }

  function setRemoteUrl(url: string | null) {
    remoteUrl.value = url;
  }

  return {
    mode,
    remoteUrl,
    apiKey,
    autoStartEngine,
    notificationsEnabled,
    setMode,
    setRemoteUrl,
  };
});
