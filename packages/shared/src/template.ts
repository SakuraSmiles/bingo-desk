/**
 * YAML 模板 — DAG 编排定义
 *
 * 模板由 dev1 + dev2 共识方案 §3.1 ADR-007 定义：
 * - YAML 格式（用户面），JSON 内部传输
 * - 内置 3 个模板（AI Code Review + 2 个基础模板）
 * - 字段命名：snake_case（dev2 建议）
 */

import type { Id, IsoDateTime } from './common';

export type NodeKind = 'agent' | 'human' | 'shell' | 'condition' | 'parallel' | 'merge';
export type EdgeCondition = 'always' | 'on_success' | 'on_failure' | 'expr';

/** 模板版本 */
export interface TemplateVersion {
  template_id: Id;
  version: string; // semver
  yaml_content: string;
  sha256: string;
  created_at: IsoDateTime;
}

export interface Template {
  id: Id;
  name: string;
  description?: string;
  builtin: boolean; // 是否内置模板
  latest_version: string;
  nodes: NodeDef[];
  edges: EdgeDef[];
  variables: TemplateVariable[];
  created_at: IsoDateTime;
  updated_at: IsoDateTime;
}

export interface NodeDef {
  id: string; // 模板内唯一
  name: string;
  kind: NodeKind;
  executor?: string; // 执行器类型（shell/agent/mock）
  config?: Record<string, unknown>;
  validators?: ValidatorRef[];
  retry_policy?: RetryPolicy;
  timeout_seconds?: number;
  position?: { x: number; y: number }; // DAG 画布位置
}

export interface EdgeDef {
  from: string; // node id
  to: string; // node id
  condition: EdgeCondition;
  expr?: string; // 条件表达式（condition=expr 时使用）
}

export interface TemplateVariable {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'enum';
  default?: unknown;
  required: boolean;
  description?: string;
  enum_values?: string[];
}

export interface ValidatorRef {
  type: string; // 'json_schema' | 'regex' | 'range' | ...
  config: Record<string, unknown>;
}

export interface RetryPolicy {
  max_retries: number;
  backoff: 'none' | 'linear' | 'exponential';
  initial_delay_seconds: number;
  max_delay_seconds?: number;
}
