/**
 * Executor — 执行器接口（共识方案 ADR-006 + dev2 §4.2）
 *
 * 抽象三方法：submit / poll / cancel
 * 内置 mock + shell + 预留 ocl（OpenClaw）
 * Registry 模式（createRegistry 工厂，dev2 建议）
 */

import type { Id } from './common';

export type ExecutorType = 'mock' | 'shell' | 'openclaw' | 'http' | 'delay' | string;

export interface SubmitRequest {
  task_id: Id;
  executor: ExecutorType;
  config: Record<string, unknown>;
  input: Record<string, unknown>;
  timeout_seconds?: number;
}

export interface SubmitResponse {
  handle: string; // executor 内部句柄
  external_id?: string; // 幂等键
}

export type TaskOutcomeStatus = 'running' | 'succeeded' | 'failed' | 'timeout';

export interface PollResponse {
  status: TaskOutcomeStatus;
  output?: Record<string, unknown>;
  error?: { code: string; message: string };
  progress?: number; // 0-100
}

export interface CancelRequest {
  handle: string;
  reason?: string;
}

export interface ExecutorInfo {
  type: ExecutorType;
  name: string;
  builtin: boolean;
  config_schema?: Record<string, unknown>; // JSON Schema
  description?: string;
}
