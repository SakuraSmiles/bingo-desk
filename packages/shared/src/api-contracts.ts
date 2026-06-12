/**
 * ApiAdapter — 前端 API 抽象层接口契约
 *
 * 来源：dev1 + dev2 共识方案 ADR-005
 *
 * 设计目标：
 * - 前端不关心本地还是远程模式
 * - 本地模式：LocalApiAdapter（Tauri IPC → Rust → sidecar）
 * - 远程模式：RemoteApiAdapter（HTTP/WS → 远程服务）—— P1 阶段
 * - 模式切换：前端代码零改动
 *
 * 调用约定：
 * - 所有方法返回 Promise<T>（不抛异常），错误通过 Result<T, ApiError> 表达
 * - 列表方法统一返回 PageResponse<T>，分页参数 PageRequest
 * - 流式数据（WebSocket）通过 subscribe 接口暴露，不在此处定义 EventSource
 *
 * 阶段：M0 阶段仅定义接口 + 关键方法的类型签名。
 *      M1 引擎就绪后补全具体端点。
 */

import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from './project';
import type {
  Template,
  TemplateVersion,
  NodeDef,
} from './template';
import type {
  Run,
  CreateRunInput,
  RunAction,
  RunEvent,
  RunStatus,
  TemplateVariablesRequest,
  TemplateVariablesResponse,
} from './run';
import type {
  Task,
  TaskLog,
  ListTasksFilter,
} from './task';
import type { ExecutorInfo } from './executor';
import type { ValidatorInfo } from './validator';
import type { AuditEntry, ListAuditFilter } from './audit';
import type {
  ApiError,
  HealthStatus,
  IsoDateTime,
  PageRequest,
  PageResponse,
  Result,
} from './common';

// ============================================================================
// Adapter 模式 + 工厂
// ============================================================================

export type AdapterMode = 'local' | 'remote';

/** Adapter 生命周期事件 */
export interface AdapterLifecycle {
  onModeChange?: (mode: AdapterMode) => void;
  onConnectionChange?: (status: ConnectionStatus) => void;
}

export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'error';

/**
 * ApiAdapter 接口契约
 *
 * 命名规范：方法名采用 resource.action 格式
 * - list / get / create / update / delete 是 CRUD
 * - 动作动词 (start/pause/cancel) 是状态机操作
 * - subscribe 是流式订阅
 */
export interface ApiAdapter {
  /** 当前模式 */
  readonly mode: AdapterMode;

  // -------- 通用 --------

  /** 健康检查 */
  health(): Promise<Result<HealthStatus, ApiError>>;

  // -------- Project --------

  listProjects(page?: PageRequest): Promise<Result<PageResponse<Project>, ApiError>>;
  getProject(id: string): Promise<Result<Project, ApiError>>;
  createProject(input: CreateProjectInput): Promise<Result<Project, ApiError>>;
  updateProject(id: string, input: UpdateProjectInput): Promise<Result<Project, ApiError>>;
  deleteProject(id: string): Promise<Result<void, ApiError>>;
  openProject(id: string): Promise<Result<Project, ApiError>>;

  // -------- Template --------

  listTemplates(): Promise<Result<Template[], ApiError>>;
  getTemplate(id: string): Promise<Result<Template, ApiError>>;
  getTemplateVersion(id: string, version: string): Promise<Result<TemplateVersion, ApiError>>;
  saveTemplate(input: SaveTemplateInput): Promise<Result<Template, ApiError>>;
  /** 解析 YAML → NodeDef[] 实时预览（dev2 §3.1 共识） */
  parseTemplateYaml(yaml: string): Promise<Result<{ nodes: NodeDef[]; edges: import('./template').EdgeDef[] }, ApiError>>;
  /** 模板变量定义（用于生成填参表单） */
  getTemplateVariables(req: TemplateVariablesRequest): Promise<Result<TemplateVariablesResponse, ApiError>>;

  // -------- Run --------

  listRuns(filter?: ListRunsFilter): Promise<Result<Run[], ApiError>>;
  getRun(id: string): Promise<Result<Run, ApiError>>;
  createRun(input: CreateRunInput): Promise<Result<Run, ApiError>>;
  /** 状态机操作 */
  runAction(id: string, action: RunAction): Promise<Result<Run, ApiError>>;

  // -------- Task --------

  listTasks(filter: ListTasksFilter): Promise<Result<Task[], ApiError>>;
  getTask(id: string): Promise<Result<Task, ApiError>>;
  listTaskLogs(taskId: string, page?: PageRequest): Promise<Result<PageResponse<TaskLog>, ApiError>>;

  // -------- Executor / Validator 注册表（只读） --------

  listExecutors(): Promise<Result<ExecutorInfo[], ApiError>>;
  listValidators(): Promise<Result<ValidatorInfo[], ApiError>>;

  // -------- Audit --------

  listAudit(filter?: ListAuditFilter, page?: PageRequest): Promise<Result<PageResponse<AuditEntry>, ApiError>>;

  // -------- 流式订阅（WebSocket 抽象） --------

  /** 订阅 Run 状态变化 + 任务日志流 */
  subscribeRun(runId: string, onEvent: (event: RunEvent) => void): Promise<Result<Unsubscribe, ApiError>>;

  /** 全局事件流（跨 Run） */
  subscribeGlobal(onEvent: (event: GlobalEvent) => void): Promise<Result<Unsubscribe, ApiError>>;
}

// ============================================================================
// 辅助类型
// ============================================================================

export type Unsubscribe = () => void;

export interface SaveTemplateInput {
  id?: string; // 不传 = 新建
  name: string;
  description?: string;
  yaml_content: string;
}

export interface ListRunsFilter {
  project_id?: string;
  status?: RunStatus;
  template_id?: string;
  date_from?: IsoDateTime;
  date_to?: IsoDateTime;
}

export type GlobalEvent =
  | { type: 'engine_status'; status: ConnectionStatus; at: IsoDateTime }
  | { type: 'run_created'; run_id: string; at: IsoDateTime }
  | { type: 'run_status'; run_id: string; status: RunStatus; at: IsoDateTime };

// ============================================================================
// Tauri IPC 命令名常量（与 src-tauri/src/lib.rs 对齐）
// ============================================================================

/**
 * Tauri IPC 命令名空间
 *
 * Rust 端通过 #[tauri::command] 暴露，前端 invoke() 时使用
 * 命名规范：{namespace}:{action}
 */
export const TauriCommands = {
  // Engine lifecycle
  ENGINE_START: 'engine:start',
  ENGINE_STOP: 'engine:stop',
  ENGINE_STATUS: 'engine:status',
  ENGINE_HEALTH: 'engine:health',

  // Project
  PROJECT_LIST: 'project:list',
  PROJECT_GET: 'project:get',
  PROJECT_CREATE: 'project:create',
  PROJECT_UPDATE: 'project:update',
  PROJECT_DELETE: 'project:delete',
  PROJECT_OPEN: 'project:open',

  // Template
  TEMPLATE_LIST: 'template:list',
  TEMPLATE_GET: 'template:get',
  TEMPLATE_SAVE: 'template:save',
  TEMPLATE_PARSE_YAML: 'template:parse_yaml',
  TEMPLATE_GET_VARIABLES: 'template:get_variables',

  // Run
  RUN_LIST: 'run:list',
  RUN_GET: 'run:get',
  RUN_CREATE: 'run:create',
  RUN_ACTION: 'run:action',
  RUN_DELETE: 'run:delete',

  // Task
  TASK_LIST: 'task:list',
  TASK_GET: 'task:get',
  TASK_LOGS: 'task:logs',

  // Executor / Validator
  EXECUTOR_LIST: 'executor:list',
  VALIDATOR_LIST: 'validator:list',

  // Audit
  AUDIT_LIST: 'audit:list',
} as const;

export type TauriCommand = (typeof TauriCommands)[keyof typeof TauriCommands];
