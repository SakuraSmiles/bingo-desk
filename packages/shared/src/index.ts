/**
 * @bingo/shared
 *
 * 跨包共享类型 + API 契约定义。
 * 避免 core ↔ desktop 循环依赖（dev2 建议）。
 * 命名规范：统一 snake_case（贴近 DB schema，dev2 建议）。
 */

// API 契约（前后端唯一接口标准）
export * from './api-contracts';
export type * from './api-contracts';

// 通用类型
export * from './common';

// 领域模型
export * from './project';
export * from './template';
export * from './run';
export * from './task';
export * from './executor';
export * from './validator';
export * from './audit';
