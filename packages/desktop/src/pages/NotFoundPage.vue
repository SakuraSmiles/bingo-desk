<script setup lang="ts">
/**
 * NotFoundPage — 404 占位页
 */

import { NResult, NButton, NSpace } from 'naive-ui';
import { useRouter } from 'vue-router';

const router = useRouter();

function goHome() {
  router.push({ name: 'Dashboard' });
}

function goBack() {
  router.back();
}
</script>

<template>
  <div class="not-found-page">
    <NResult status="404" title="页面不存在" description="请检查 URL 是否正确">
      <NSpace>
        <NButton type="primary" @click="goHome">返回首页</NButton>
        <NButton @click="goBack">返回上页</NButton>
      </NSpace>
    </NResult>
  </div>
</template>

<style scoped>
.not-found-page {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
</style>
