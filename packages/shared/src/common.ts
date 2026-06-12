/**
 * 通用类型 — 时间、ID、Result、错误等
 */

export type Id = string;

/** ISO-8601 时间戳 */
export type IsoDateTime = string;

/** 统一 Result 类型，避免抛异常 */
export type Result<T, E = ApiError> =
  | { ok: true; value: T }
  | { ok: false; error: E };

/** 统一错误结构 */
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  stack?: string;
}

/** 错误码常量（前后端共享） */
export const ErrorCodes = {
  NOT_IMPLEMENTED: 'NOT_IMPLEMENTED',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  VALIDATION_FAILED: 'VALIDATION_FAILED',
  TEMPLATE_INVALID: 'TEMPLATE_INVALID',
  DAG_HAS_CYCLE: 'DAG_HAS_CYCLE',
  EXECUTOR_NOT_FOUND: 'EXECUTOR_NOT_FOUND',
  VALIDATOR_FAILED: 'VALIDATOR_FAILED',
  RUN_CANCELLED: 'RUN_CANCELLED',
  SIDECAR_UNAVAILABLE: 'SIDECAR_UNAVAILABLE',
  SIDECAR_TIMEOUT: 'SIDECAR_TIMEOUT',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
} as const;

export type ErrorCode = (typeof ErrorCodes)[keyof typeof ErrorCodes];

/** 分页参数 */
export interface PageRequest {
  page: number;
  page_size: number;
}

/** 分页响应 */
export interface PageResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
}

/** 健康检查响应 */
export interface HealthStatus {
  status: 'ok' | 'degraded' | 'down';
  version: string;
  uptime_seconds: number;
  checks: Record<string, CheckResult>;
}

export interface CheckResult {
  status: 'ok' | 'warn' | 'fail';
  message: string;
  latency_ms?: number;
}
