<script setup lang="ts">
/**
 * DashboardPage — 首页仪表盘（placeholder）
 *
 * M0 阶段：占位页面，展示项目概览卡片占位。
 * M1 阶段：接入真实项目列表 + 最近 Run + 快捷操作。
 */

import { NCard, NGrid, NGridItem, NStatistic, NEmpty, NText } from 'naive-ui';
</script>

<template>
  <div class="dashboard-page">
    <NText tag="h2" style="margin: 0 0 20px 0">仪表盘</NText>

    <NGrid cols="1 s:2 m:4" :x-gap="16" :y-gap="16">
      <NGridItem>
        <NCard>
          <NStatistic label="项目总数" :value="0">
            <template #prefix>📁</template>
          </NStatistic>
        </NCard>
      </NGridItem>
      <NGridItem>
        <NCard>
          <NStatistic label="运行中 Run" :value="0">
            <template #prefix>▶️</template>
          </NStatistic>
        </NCard>
      </NGridItem>
      <NGridItem>
        <NCard>
          <NStatistic label="今日完成" :value="0">
            <template #prefix>✅</template>
          </NStatistic>
        </NCard>
      </NGridItem>
      <NGridItem>
        <NCard>
          <NStatistic label="失败 Run" :value="0">
            <template #prefix>🔴</template>
          </NStatistic>
        </NCard>
      </NGridItem>
    </NGrid>

    <NCard title="最近活动" style="margin-top: 24px">
      <NEmpty description="暂无活动记录" />
    </NCard>
  </div>
</template>

<style scoped>
.dashboard-page {
  max-width: 1200px;
}
</style>
