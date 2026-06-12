/**
 * Tauri IPC 工具函数
 *
 * 封装 @tauri-apps/api 的 invoke()，统一错误处理。
 * 业务代码不应直接调用 invoke()，应通过 LocalApiAdapter。
 */

import { invoke } from '@tauri-apps/api/core';
import type { Result, ApiError, ErrorCode } from '@bingo/shared';

/**
 * 包装 invoke 调用：
 * - 成功 → { ok: true, value }
 * - 失败 → { ok: false, error: { code, message, details } }
 *
 * @param cmd  Tauri 命令名（与 Rust 端 #[tauri::command] 名称一致）
 * @param args 命令参数
 */
export async function callTauri<T>(
  cmd: string,
  args?: Record<string, unknown>,
): Promise<Result<T, ApiError>> {
  try {
    const value = await invoke<T>(cmd, args);
    return { ok: true, value };
  } catch (err: unknown) {
    return {
      ok: false,
      error: normalizeError(err),
    };
  }
}

/**
 * 统一错误格式
 *
 * Rust 端通过 Err(String) 返回时，String 直接是 message。
 * 其他情况（网络/JSON parse 等）包装成 INTERNAL_ERROR。
 */
export function normalizeError(err: unknown): ApiError {
  if (err instanceof Error) {
    return {
      code: classifyErrorMessage(err.message),
      message: err.message,
      ...(err.stack ? { stack: err.stack } : {}),
    };
  }

  if (typeof err === 'string') {
    return {
      code: classifyErrorMessage(err),
      message: err,
    };
  }

  if (typeof err === 'object' && err !== null) {
    const e = err as Record<string, unknown>;
    return {
      code: typeof e.code === 'string' ? e.code : 'INTERNAL_ERROR',
      message: typeof e.message === 'string' ? e.message : String(err),
      ...(typeof e.details === 'object' && e.details !== null
        ? { details: e.details as Record<string, unknown> }
        : {}),
    };
  }

  return {
    code: 'INTERNAL_ERROR',
    message: String(err),
  };
}

/**
 * 错误消息 → 错误码 映射
 * Rust 端目前都用 String 错误，未来结构化后可改为读取 err.code
 */
function classifyErrorMessage(message: string): ErrorCode {
  const upper = message.toUpperCase();
  if (upper.includes('NOT_FOUND')) return 'NOT_FOUND';
  if (upper.includes('VALIDATION')) return 'VALIDATION_FAILED';
  if (upper.includes('CONFLICT')) return 'CONFLICT';
  if (upper.includes('UNAUTHORIZED') || upper.includes('AUTH')) return 'UNAUTHORIZED';
  if (upper.includes('FORBIDDEN')) return 'FORBIDDEN';
  if (upper.includes('NOT_IMPLEMENTED') || upper.includes('501')) return 'NOT_IMPLEMENTED';
  if (upper.includes('SIDECAR')) return 'SIDECAR_UNAVAILABLE';
  if (upper.includes('TIMEOUT')) return 'SIDECAR_TIMEOUT';
  if (upper.includes('DAG_HAS_CYCLE')) return 'DAG_HAS_CYCLE';
  if (upper.includes('TEMPLATE_INVALID')) return 'TEMPLATE_INVALID';
  if (upper.includes('VALIDATOR')) return 'VALIDATOR_FAILED';
  if (upper.includes('EXECUTOR')) return 'EXECUTOR_NOT_FOUND';
  if (upper.includes('CANCELLED') || upper.includes('CANCELED')) return 'RUN_CANCELLED';
  return 'INTERNAL_ERROR';
}
