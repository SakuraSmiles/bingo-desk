<script setup lang="ts">
/**
 * DefaultLayout — 桌面端主布局
 *
 * 结构：
 * ┌──────────────────────────────────────────┐
 * │  Header（logo + 引擎状态 + 主题切换）     │
 * ├──────────┬───────────────────────────────┤
 * │          │                               │
 * │  Sidebar │  <RouterView />               │
 * │  导航    │  （页面内容区）                │
 * │          │                               │
 * └──────────┴───────────────────────────────┘
 *
 * 阶段：M0 脚手架。Header 引擎状态指示器在 M1 接入 sidecar 后显示真实状态。
 */

import { computed, h } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  NLayout,
  NLayoutHeader,
  NLayoutSider,
  NLayoutContent,
  NMenu,
  NIcon,
  NText,
  NSpace,
  NButton,
  NTooltip,
  NTag,
  NSwitch,
  NDivider,
} from 'naive-ui';
import type { MenuOption } from 'naive-ui';
import { useAppStore } from '@/stores/app';
import { useEngineStore } from '@/stores/engine';

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();
const engineStore = useEngineStore();

// 当前激活菜单项（key 即路由名）
const activeKey = computed(() => (route.name as string) ?? '');

// 导航菜单（M0 阶段 4 个一级页面）
const menuOptions = computed<MenuOption[]>(() => [
  { label: '仪表盘', key: 'Dashboard', icon: () => h(NIcon, null, { default: () => '🏠' }) },
  { label: '模板', key: 'TemplateList', icon: () => h(NIcon, null, { default: () => '📄' }) },
  { label: 'Run', key: 'RunList', icon: () => h(NIcon, null, { default: () => '▶' }) },
  { type: 'divider', key: 'd1' },
  { label: '设置', key: 'Settings', icon: () => h(NIcon, null, { default: () => '⚙' }) },
]);

// 引擎状态标签颜色 + 文案
const engineStatusInfo = computed(() => {
  switch (engineStore.status) {
    case 'not_started':
      return { color: 'default', text: '引擎未启动', emoji: '⚪' };
    case 'starting':
      return { color: 'info', text: '引擎启动中…', emoji: '🟡' };
    case 'running':
      return engineStore.connectionStatus === 'connected'
        ? { color: 'success', text: '引擎就绪', emoji: '🟢' }
        : { color: 'warning', text: '连接中断', emoji: '🟠' };
    case 'stopped':
      return { color: 'default', text: '已停止', emoji: '⚪' };
    case 'error':
      return { color: 'error', text: '引擎异常', emoji: '🔴' };
    default:
      return { color: 'default', text: '未知', emoji: '❓' };
  }
});

function handleMenuSelect(key: string) {
  router.push({ name: key });
}
</script>

<template>
  <NLayout has-sider style="height: 100vh">
    <NLayoutSider
      bordered
      :collapsed="appStore.sidebarCollapsed"
      :collapsed-width="64"
      :width="220"
      collapse-mode="width"
      show-trigger
      @collapse="appStore.sidebarCollapsed = true"
      @expand="appStore.sidebarCollapsed = false"
    >
      <!-- Logo 区 -->
      <div class="bingo-logo">
        <span class="logo-icon">🎯</span>
        <span v-if="!appStore.sidebarCollapsed" class="logo-text">bingo-desk</span>
      </div>

      <NMenu
        :value="activeKey"
        :collapsed="appStore.sidebarCollapsed"
        :collapsed-width="64"
        :collapsed-icon-size="22"
        :options="menuOptions"
        :indent="18"
        @update:value="handleMenuSelect"
      />
    </NLayoutSider>

    <NLayout>
      <!-- 顶部 Header -->
      <NLayoutHeader bordered class="bingo-header">
        <div class="header-left">
          <NText depth="3">
            {{ (route.meta?.title as string) ?? '' }}
          </NText>
        </div>

        <NSpace align="center" :size="12">
          <!-- 引擎状态指示器 -->
          <NTooltip>
            <template #trigger>
              <NTag
                :type="engineStatusInfo.color as 'default' | 'success' | 'info' | 'warning' | 'error'"
                size="small"
                round
                :bordered="false"
              >
                {{ engineStatusInfo.emoji }} {{ engineStatusInfo.text }}
              </NTag>
            </template>
            Sidecar 引擎状态（M1 接入真实 sidecar 后显示）
          </NTooltip>

          <NDivider vertical />

          <!-- 主题切换 -->
          <NTooltip>
            <template #trigger>
              <NSwitch
                :value="appStore.isDark"
                @update:value="appStore.toggleTheme()"
                size="small"
              >
                <template #checked>🌙</template>
                <template #unchecked>☀️</template>
              </NSwitch>
            </template>
            切换明暗主题
          </NTooltip>

          <!-- 占位：用户头像 / 通知（M3 实装） -->
          <NButton quaternary circle size="small" disabled>👤</NButton>
        </NSpace>
      </NLayoutHeader>

      <!-- 内容区 -->
      <NLayoutContent class="bingo-content" :native-scrollbar="false">
        <RouterView v-slot="{ Component }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </NLayoutContent>
    </NLayout>
  </NLayout>
</template>

<style scoped>
.bingo-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 56px;
  padding: 0 18px;
  font-size: 16px;
  font-weight: 600;
  border-bottom: 1px solid var(--bingo-border-color);
}

.logo-icon {
  font-size: 22px;
}

.logo-text {
  background: linear-gradient(135deg, #18a058, #2080f0);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  white-space: nowrap;
}

.bingo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 24px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bingo-content {
  height: calc(100vh - 56px);
  padding: 24px;
  background-color: var(--bingo-bg-base);
  overflow: auto;
}
</style>
