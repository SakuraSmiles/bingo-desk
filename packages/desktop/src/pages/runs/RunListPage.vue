<script setup lang="ts">
/**
 * RunListPage — Run 列表（placeholder）
 *
 * M0 阶段：占位页面。
 * M1 阶段：接入真实 Run 列表 + 状态筛选。
 * M2 阶段：接入 Vue Flow DAG 画布详情页。
 */

import { NCard, NEmpty, NButton, NSpace, NText } from 'naive-ui';
</script>

<template>
  <div class="run-list-page">
    <div class="page-header">
      <NText tag="h2" style="margin: 0">Run</NText>
      <NSpace>
        <NButton type="primary" disabled>新建 Run</NButton>
      </NSpace>
    </div>

    <NCard>
      <NEmpty description="暂无 Run 记录（M1 引擎就绪后可创建和执行 Run）" />
    </NCard>
  </div>
</template>

<style scoped>
.run-list-page {
  max-width: 1200px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
</style>
