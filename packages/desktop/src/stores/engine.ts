/**
 * Engine store — Sidecar 引擎状态
 *
 * 阶段：M0 占位。M1 阶段：
 * - 启动时调用 engine:start
 * - 监听 engine status events
 * - M3 P1-7：WebSocket 断线重连状态
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { ConnectionStatus, HealthStatus } from '@bingo/shared';
import { useApi } from '@/api';

export const useEngineStore = defineStore('engine', () => {
  const api = useApi();

  const status = ref<'not_started' | 'starting' | 'running' | 'stopped' | 'error'>(
    'not_started',
  );
  const connectionStatus = ref<ConnectionStatus>('disconnected');
  const health = ref<HealthStatus | null>(null);
  const lastError = ref<string | null>(null);
  const isLoading = ref(false);

  const isReady = computed(
    () => status.value === 'running' && connectionStatus.value === 'connected',
  );

  async function start() {
    if (isLoading.value) return;
    isLoading.value = true;
    lastError.value = null;
    status.value = 'starting';

    // TODO(M1): 调用 engine:start Tauri command
    // const result = await callTauri(TauriCommands.ENGINE_START);
    // if (result.ok) status.value = 'running';
    // else lastError.value = result.error.message;

    // M0 占位：模拟启动成功
    await new Promise((resolve) => setTimeout(resolve, 300));
    status.value = 'running';
    connectionStatus.value = 'connected';
    isLoading.value = false;
  }

  async function stop() {
    isLoading.value = true;
    // TODO(M1): 调用 engine:stop
    status.value = 'stopped';
    connectionStatus.value = 'disconnected';
    isLoading.value = false;
  }

  async function refreshHealth() {
    const result = await api.health();
    if (result.ok) {
      health.value = result.value;
    } else {
      lastError.value = result.error.message;
    }
  }

  return {
    status,
    connectionStatus,
    health,
    lastError,
    isLoading,
    isReady,
    start,
    stop,
    refreshHealth,
  };
});
