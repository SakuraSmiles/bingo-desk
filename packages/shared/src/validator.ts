/**
 * Validator — 验证器接口（P0-4 核心差异）
 *
 * 内置至少 3 种：json_schema / regex / range
 * Registry 模式，新增验证器只需实现 Validator 接口
 */

export type ValidatorType = 'json_schema' | 'regex' | 'range' | 'enum' | string;

export interface ValidationRequest {
  type: ValidatorType;
  config: Record<string, unknown>;
  output: unknown;
}

export interface ValidationResult {
  passed: boolean;
  reason?: string;
  details?: Record<string, unknown>;
}

export interface ValidatorInfo {
  type: ValidatorType;
  name: string;
  builtin: boolean;
  config_schema?: Record<string, unknown>;
  description?: string;
}
