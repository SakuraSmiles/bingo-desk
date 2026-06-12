<script setup lang="ts">
/**
 * TemplateListPage — 模板列表（placeholder）
 *
 * M0 阶段：占位页面。
 * M1 阶段：接入真实模板列表 + 内置模板加载。
 * M2 阶段：接入 Monaco YAML 编辑器 + Vue Flow DAG 预览。
 */

import { NCard, NEmpty, NButton, NSpace, NText } from 'naive-ui';
</script>

<template>
  <div class="template-list-page">
    <div class="page-header">
      <NText tag="h2" style="margin: 0">模板</NText>
      <NSpace>
        <NButton type="primary" disabled>新建模板</NButton>
      </NSpace>
    </div>

    <NCard>
      <NEmpty description="暂无模板（内置模板将在 M1 阶段加载）" />
    </NCard>
  </div>
</template>

<style scoped>
.template-list-page {
  max-width: 1200px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
</style>
