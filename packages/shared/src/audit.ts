/**
 * Audit — 审计日志（P0-5 核心差异，"确定性"第二支柱）
 *
 * 共识方案 ADR-008：append-only，本地 JSONL + gzip 归档
 */

import type { Id, IsoDateTime } from './common';

export type AuditAction =
  | 'project.created'
  | 'project.updated'
  | 'project.deleted'
  | 'template.saved'
  | 'template.executed'
  | 'run.created'
  | 'run.started'
  | 'run.paused'
  | 'run.resumed'
  | 'run.cancelled'
  | 'run.completed'
  | 'run.failed'
  | 'task.started'
  | 'task.succeeded'
  | 'task.failed'
  | 'task.retried'
  | 'validator.passed'
  | 'validator.failed'
  | 'human.approved'
  | 'human.rejected';

export interface AuditEntry {
  id: Id;
  run_id?: Id;
  task_id?: Id;
  project_id?: Id;
  action: AuditAction;
  actor: string; // 'system' | 'user' | executor name
  payload: Record<string, unknown>;
  created_at: IsoDateTime;
}

export interface ListAuditFilter {
  run_id?: Id;
  project_id?: Id;
  action?: AuditAction;
  date_from?: IsoDateTime;
  date_to?: IsoDateTime;
}
