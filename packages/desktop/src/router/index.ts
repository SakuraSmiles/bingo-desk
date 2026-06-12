/**
 * Vue Router 配置
 *
 * 路由层级（dev2 §3.5）：
 * - /                → 重定向到 /dashboard
 * - /dashboard       → 首页 / 仪表盘
 * - /templates       → 模板列表
 * - /templates/:id   → 模板详情 / 编辑器（M2 接入 Monaco）
 * - /runs            → Run 列表
 * - /runs/:id        → Run 详情 / DAG 画布（M2 接入 Vue Flow）
 * - /settings        → 设置
 * - /audit           → 审计日志（M2+）
 * - /onboarding      → 首次启动引导（M3 P1-4）
 * - /:pathMatch(.*)* → NotFound
 *
 * meta.role：
 * - 预留 AuthGuard 接入点（P1-2：MVP 不实装认证，auth/* 返回 501）
 */

import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

import DefaultLayout from '@/layouts/DefaultLayout.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: '',
        redirect: '/dashboard',
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/pages/dashboard/DashboardPage.vue'),
        meta: { title: '仪表盘', icon: 'Home', role: 'public' },
      },
      {
        path: 'templates',
        name: 'TemplateList',
        component: () => import('@/pages/templates/TemplateListPage.vue'),
        meta: { title: '模板', icon: 'Document', role: 'public' },
      },
      {
        path: 'runs',
        name: 'RunList',
        component: () => import('@/pages/runs/RunListPage.vue'),
        meta: { title: 'Run', icon: 'Play', role: 'public' },
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('@/pages/settings/SettingsPage.vue'),
        meta: { title: '设置', icon: 'Setting', role: 'public' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/NotFoundPage.vue'),
    meta: { title: '页面不存在' },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 路由切换时更新 document.title
router.afterEach((to) => {
  const title = (to.meta?.title as string | undefined) ?? '';
  document.title = title ? `${title} · bingo-desk` : 'bingo-desk';
});

export default router;
