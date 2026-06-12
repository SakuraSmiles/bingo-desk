<script setup lang="ts">
/**
 * 根组件
 *
 * 职责：装配 Naive UI provider（全局 message / dialog / notification 上下文）
 */

import {
  NConfigProvider,
  NMessageProvider,
  NDialogProvider,
  NNotificationProvider,
  NLoadingBarProvider,
  zhCN,
  dateZhCN,
  darkTheme,
  lightTheme,
} from 'naive-ui';
import { computed } from 'vue';
import { useAppStore } from '@/stores/app';

const appStore = useAppStore();

const naiveTheme = computed(() => (appStore.isDark ? darkTheme : lightTheme));
</script>

<template>
  <NConfigProvider
    :theme="naiveTheme"
    :locale="zhCN"
    :date-locale="dateZhCN"
    preflight-style-disabled
  >
    <NLoadingBarProvider>
      <NMessageProvider>
        <NDialogProvider>
          <NNotificationProvider>
            <RouterView />
          </NNotificationProvider>
        </NDialogProvider>
      </NMessageProvider>
    </NLoadingBarProvider>
  </NConfigProvider>
</template>
