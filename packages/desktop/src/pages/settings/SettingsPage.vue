<script setup lang="ts">
/**
 * SettingsPage — 设置（placeholder）
 *
 * M0 阶段：占位页面。
 * P1-1 阶段：远程模式配置（服务器地址 + API Key）。
 * P1-6 阶段：主题切换。
 * M3 阶段：Stronghold 加密 API Key 存储。
 */

import { NCard, NDescriptions, NDescriptionsItem, NText, NTag } from 'naive-ui';
import { useEngineStore } from '@/stores/engine';
import { useSettingsStore } from '@/stores/settings';

const engineStore = useEngineStore();
const settingsStore = useSettingsStore();
</script>

<template>
  <div class="settings-page">
    <NText tag="h2" style="margin: 0 0 20px 0">设置</NText>

    <NCard title="引擎状态">
      <NDescriptions bordered :column="1">
        <NDescriptionsItem label="当前模式">
          <NTag :type="settingsStore.mode === 'local' ? 'success' : 'info'" size="small">
            {{ settingsStore.mode === 'local' ? '🖥️ 本地模式' : '☁️ 远程模式' }}
          </NTag>
        </NDescriptionsItem>
        <NDescriptionsItem label="引擎状态">
          <NTag
            :type="
              engineStore.isReady
                ? 'success'
                : engineStore.status === 'error'
                  ? 'error'
                  : 'default'
            "
            size="small"
          >
            {{ engineStore.status }}
          </NTag>
        </NDescriptionsItem>
        <NDescriptionsItem label="远程地址">
          <NText depth="3">
            {{ settingsStore.remoteUrl ?? '未配置' }}
          </NText>
        </NDescriptionsItem>
        <NDescriptionsItem label="自动启动引擎">
          {{ settingsStore.autoStartEngine ? '是' : '否' }}
        </NDescriptionsItem>
      </NDescriptions>
    </NCard>

    <NCard title="关于" style="margin-top: 16px">
      <NDescriptions bordered :column="1">
        <NDescriptionsItem label="应用名称">bingo-desk</NDescriptionsItem>
        <NDescriptionsItem label="版本">0.1.0</NDescriptionsItem>
        <NDescriptionsItem label="技术栈">Tauri 2 + Vue 3 + Naive UI + Pinia</NDescriptionsItem>
        <NDescriptionsItem label="阶段">M0 — 工程就绪</NDescriptionsItem>
      </NDescriptions>
    </NCard>
  </div>
</template>

<style scoped>
.settings-page {
  max-width: 900px;
}
</style>
