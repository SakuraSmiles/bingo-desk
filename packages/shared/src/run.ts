/**
 * Run — 一次完整的 DAG 执行实例
 *
 * dev2 架构评审 §4.2 + 共识方案 ADR-004：
 * - Run 状态机推进
 * - 500ms 轮询 + WebSocket 实时推送
 * - checkpoint + reconcile 崩溃恢复
 */

import type { Id, IsoDateTime } from './common';
import type { TemplateVariable } from './template';

export type RunStatus =
  | 'pending' // 等待调度器启动
  | 'running' // 执行中
  | 'paused' // 用户暂停
  | 'succeeded' // 全部节点完成
  | 'failed' // 任意节点失败且不可重试
  | 'cancelled'; // 用户终止

export interface Run {
  id: Id;
  project_id: Id;
  template_id: Id;
  template_version: string;
  name: string;
  status: RunStatus;
  variables: Record<string, unknown>;
  /** 节点进度统计 */
  progress: RunProgress;
  started_at?: IsoDateTime;
  finished_at?: IsoDateTime;
  created_at: IsoDateTime;
  updated_at: IsoDateTime;
  /** 乐观锁 */
  lock_version: number;
}

export interface RunProgress {
  total: number;
  pending: number;
  running: number;
  succeeded: number;
  failed: number;
  blocked: number;
  skipped: number;
}

export interface CreateRunInput {
  project_id: Id;
  template_id: Id;
  template_version?: string;
  name?: string;
  variables?: Record<string, unknown>;
}

export type RunAction = 'start' | 'pause' | 'resume' | 'cancel' | 'retry_failed';

/** WebSocket 推送事件 */
export type RunEvent =
  | { type: 'run_status'; run_id: Id; status: RunStatus; at: IsoDateTime }
  | { type: 'task_status'; run_id: Id; task_id: Id; status: string; at: IsoDateTime }
  | { type: 'task_log'; run_id: Id; task_id: Id; stream: 'stdout' | 'stderr' | 'system'; chunk: string; at: IsoDateTime }
  | { type: 'human_approval_required'; run_id: Id; task_id: Id; payload: unknown; at: IsoDateTime };

/** 模板变量列表（前端填参表单生成） */
export interface TemplateVariablesRequest {
  template_id: Id;
  version?: string;
}

export interface TemplateVariablesResponse {
  variables: TemplateVariable[];
}
