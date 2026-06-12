/**
 * Project store — 项目空间管理
 *
 * 阶段：M0 占位。P0-1 实现。
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Project, CreateProjectInput } from '@bingo/shared';
import { useApi } from '@/api';

export const useProjectStore = defineStore('project', () => {
  // M0 占位：M1 阶段使用 `const api = useApi();` 调用真实接口。
  // 故意未调用以避免 noUnusedLocals 误报；M1 接入时启用。
  void useApi;

  const projects = ref<Project[]>([]);
  const currentProject = ref<Project | null>(null);
  const isLoading = ref(false);
  const lastError = ref<string | null>(null);

  const sortedProjects = computed(() =>
    [...projects.value].sort(
      (a, b) => new Date(b.last_opened_at).getTime() - new Date(a.last_opened_at).getTime(),
    ),
  );

  const hasProject = computed(() => projects.value.length > 0);

  async function loadProjects() {
    isLoading.value = true;
    lastError.value = null;

    // TODO(M1): const result = await api.listProjects();
    // if (result.ok) projects.value = result.value.items;

    isLoading.value = false;
  }

  async function createProject(_input: CreateProjectInput) {
    isLoading.value = true;
    lastError.value = null;

    // TODO(M1): const result = await api.createProject(_input);
    // if (result.ok) { projects.value.push(result.value); ... }

    isLoading.value = false;
  }

  async function openProject(_id: string) {
    isLoading.value = true;
    lastError.value = null;

    // TODO(M1): const result = await api.openProject(_id);
    // if (result.ok) currentProject.value = result.value;

    isLoading.value = false;
  }

  return {
    projects,
    currentProject,
    isLoading,
    lastError,
    sortedProjects,
    hasProject,
    loadProjects,
    createProject,
    openProject,
  };
});
