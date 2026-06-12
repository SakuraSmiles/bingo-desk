/**
 * API 模块入口
 *
 * 提供：
 * - useApi() Composable：根据当前 mode 返回 LocalApiAdapter 或 RemoteApiAdapter
 * - 默认导出 LocalApiAdapter（M0 阶段默认本地模式）
 *
 * P1 阶段：实现 RemoteApiAdapter，添加 useApi() 的 mode 切换逻辑。
 */

import type { ApiAdapter } from '@bingo/shared';
import { useLocalApi, LocalApiAdapter } from './local-adapter';

export { LocalApiAdapter, useLocalApi };
export { callTauri, normalizeError } from './tauri';

/**
 * 当前激活的 Adapter
 *
 * M0 阶段固定返回 LocalApiAdapter。
 * M1+ 阶段：从 settings store 读取 mode，决定返回哪个。
 */
export function useApi(): ApiAdapter {
  // TODO(P1): const settings = useSettingsStore();
  // return settings.mode === 'remote' ? useRemoteApi() : useLocalApi();
  return useLocalApi();
}
