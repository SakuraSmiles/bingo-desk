/**
 * Task — DAG 节点执行实例
 *
 * 状态机：pending → ready → running → (succeeded | failed | blocked | skipped)
 * 与 dev1 statemachine/transition.ts 对齐
 */

import type { Id, IsoDateTime } from './common';

export type TaskStatus =
  | 'pending' // 等待依赖完成
  | 'ready' // 依赖已满足，等待调度
  | 'running' // 执行中
  | 'succeeded' // 验证通过
  | 'failed' // 验证失败 / 执行异常
  | 'blocked' // 上游失败导致阻塞
  | 'skipped' // 条件分支未命中
  | 'cancelled'; // 用户终止

export interface Task {
  id: Id;
  run_id: Id;
  node_id: string; // 对应 NodeDef.id
  status: TaskStatus;
  attempt: number;
  input?: Record<string, unknown>;
  output?: Record<string, unknown>;
  error?: TaskError;
  started_at?: IsoDateTime;
  finished_at?: IsoDateTime;
  created_at: IsoDateTime;
  updated_at: IsoDateTime;
}

export interface TaskError {
  code: string;
  message: string;
  retryable: boolean;
  validator?: { type: string; reason: string };
  executor?: { type: string; reason: string };
}

export interface TaskLog {
  id: Id;
  task_id: Id;
  run_id: Id;
  stream: 'stdout' | 'stderr' | 'system';
  level: 'debug' | 'info' | 'warn' | 'error';
  message: string;
  created_at: IsoDateTime;
}

export interface ListTasksFilter {
  run_id?: Id;
  status?: TaskStatus;
}
