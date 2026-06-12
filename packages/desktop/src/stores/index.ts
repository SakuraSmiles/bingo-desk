/**
 * Pinia store 统一导出
 *
 * 当前阶段（M0）：仅占位 store。
 * M1+ 阶段：补完实际业务数据（项目列表、Run 状态、设置等）。
 */

export { useAppStore } from './app';
export { useEngineStore } from './engine';
export { useProjectStore } from './project';
export { useSettingsStore } from './settings';
