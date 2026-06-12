/**
 * LocalApiAdapter — 本地模式的 ApiAdapter 实现
 *
 * 共识方案 ADR-005：
 * - 本地模式：Vue 3 → Tauri IPC → Rust → sidecar
 * - 远程模式：替换为 RemoteApiAdapter（HTTP/WS），前端代码零改动
 *
 * 阶段：M0 占位骨架。所有方法直接 invoke 到 Rust 占位命令。
 *      M1 阶段：Rust 端补完 sidecar 转发逻辑；本适配器不变。
 *      M2 阶段：补全 subscribe* WebSocket 桥接（Rust 端 ws-server 转发）。
 */

import type {
  ApiAdapter,
  ApiError,
  CreateProjectInput,
  CreateRunInput,
  GlobalEvent,
  ListAuditFilter,
  ListRunsFilter,
  ListTasksFilter,
  PageRequest,
  PageResponse,
  Result,
  Run,
  RunAction,
  RunEvent,
  SaveTemplateInput,
  Template,
  TemplateVariablesRequest,
  TemplateVariablesResponse,
  TemplateVersion,
  Unsubscribe,
  UpdateProjectInput,
  ExecutorInfo,
  ValidatorInfo,
  AuditEntry,
  Project,
  Task,
  TaskLog,
  HealthStatus,
} from '@bingo/shared';
import { TauriCommands } from '@bingo/shared';
import { callTauri } from './tauri';

/** Adapter 单例（Pinia 不管理，模块级懒加载） */
let instance: LocalApiAdapter | null = null;

export function useLocalApi(): LocalApiAdapter {
  if (!instance) {
    instance = new LocalApiAdapter();
  }
  return instance;
}

export class LocalApiAdapter implements ApiAdapter {
  readonly mode = 'local' as const;

  // ---- 通用 ----

  async health(): Promise<Result<HealthStatus, ApiError>> {
    return callTauri<HealthStatus>(TauriCommands.ENGINE_HEALTH);
  }

  // ---- Project ----

  async listProjects(
    page?: PageRequest,
  ): Promise<Result<PageResponse<Project>, ApiError>> {
    return callTauri<PageResponse<Project>>(TauriCommands.PROJECT_LIST, {
      page: page?.page ?? 1,
      page_size: page?.page_size ?? 50,
    });
  }

  async getProject(id: string): Promise<Result<Project, ApiError>> {
    return callTauri<Project>(TauriCommands.PROJECT_GET, { id });
  }

  async createProject(input: CreateProjectInput): Promise<Result<Project, ApiError>> {
    return callTauri<Project>(TauriCommands.PROJECT_CREATE, { input });
  }

  async updateProject(
    id: string,
    input: UpdateProjectInput,
  ): Promise<Result<Project, ApiError>> {
    return callTauri<Project>(TauriCommands.PROJECT_UPDATE, { id, input });
  }

  async deleteProject(id: string): Promise<Result<void, ApiError>> {
    return callTauri<void>(TauriCommands.PROJECT_DELETE, { id });
  }

  async openProject(id: string): Promise<Result<Project, ApiError>> {
    return callTauri<Project>(TauriCommands.PROJECT_OPEN, { id });
  }

  // ---- Template ----

  async listTemplates(): Promise<Result<Template[], ApiError>> {
    return callTauri<Template[]>(TauriCommands.TEMPLATE_LIST);
  }

  async getTemplate(id: string): Promise<Result<Template, ApiError>> {
    return callTauri<Template>(TauriCommands.TEMPLATE_GET, { id });
  }

  async getTemplateVersion(
    id: string,
    version: string,
  ): Promise<Result<TemplateVersion, ApiError>> {
    return callTauri<TemplateVersion>(TauriCommands.TEMPLATE_GET, { id, version });
  }

  async saveTemplate(input: SaveTemplateInput): Promise<Result<Template, ApiError>> {
    return callTauri<Template>(TauriCommands.TEMPLATE_SAVE, { input });
  }

  async parseTemplateYaml(
    yaml: string,
  ): Promise<
    Result<{ nodes: import('@bingo/shared').NodeDef[]; edges: import('@bingo/shared').EdgeDef[] }, ApiError>
  > {
    return callTauri(TauriCommands.TEMPLATE_PARSE_YAML, { yaml });
  }

  async getTemplateVariables(
    req: TemplateVariablesRequest,
  ): Promise<Result<TemplateVariablesResponse, ApiError>> {
    return callTauri<TemplateVariablesResponse>(
      TauriCommands.TEMPLATE_GET_VARIABLES,
      { req },
    );
  }

  // ---- Run ----

  async listRuns(filter?: ListRunsFilter): Promise<Result<Run[], ApiError>> {
    return callTauri<Run[]>(TauriCommands.RUN_LIST, { filter: filter ?? {} });
  }

  async getRun(id: string): Promise<Result<Run, ApiError>> {
    return callTauri<Run>(TauriCommands.RUN_GET, { id });
  }

  async createRun(input: CreateRunInput): Promise<Result<Run, ApiError>> {
    return callTauri<Run>(TauriCommands.RUN_CREATE, { input });
  }

  async runAction(id: string, action: RunAction): Promise<Result<Run, ApiError>> {
    return callTauri<Run>(TauriCommands.RUN_ACTION, { id, action });
  }

  // ---- Task ----

  async listTasks(filter: ListTasksFilter): Promise<Result<Task[], ApiError>> {
    return callTauri<Task[]>(TauriCommands.TASK_LIST, { filter });
  }

  async getTask(id: string): Promise<Result<Task, ApiError>> {
    return callTauri<Task>(TauriCommands.TASK_GET, { id });
  }

  async listTaskLogs(
    taskId: string,
    page?: PageRequest,
  ): Promise<Result<PageResponse<TaskLog>, ApiError>> {
    return callTauri<PageResponse<TaskLog>>(TauriCommands.TASK_LOGS, {
      task_id: taskId,
      page: page?.page ?? 1,
      page_size: page?.page_size ?? 100,
    });
  }

  // ---- Registry ----

  async listExecutors(): Promise<Result<ExecutorInfo[], ApiError>> {
    return callTauri<ExecutorInfo[]>(TauriCommands.EXECUTOR_LIST);
  }

  async listValidators(): Promise<Result<ValidatorInfo[], ApiError>> {
    return callTauri<ValidatorInfo[]>(TauriCommands.VALIDATOR_LIST);
  }

  // ---- Audit ----

  async listAudit(
    filter?: ListAuditFilter,
    page?: PageRequest,
  ): Promise<Result<PageResponse<AuditEntry>, ApiError>> {
    return callTauri<PageResponse<AuditEntry>>(TauriCommands.AUDIT_LIST, {
      filter: filter ?? {},
      page: page?.page ?? 1,
      page_size: page?.page_size ?? 50,
    });
  }

  // ---- Subscribe (M2 实现) ----

  async subscribeRun(
    _runId: string,
    _onEvent: (event: RunEvent) => void,
  ): Promise<Result<Unsubscribe, ApiError>> {
    // M0/M1 占位。M2 阶段：
    // 1. Rust 端建立 WebSocket 转发（sidecar ws → Tauri event）
    // 2. 前端 listen('run-event:{runId}', onEvent) + 清理逻辑
    return {
      ok: false,
      error: {
        code: 'NOT_IMPLEMENTED',
        message: 'subscribeRun 将在 M2 阶段实现（WebSocket 桥接）',
      },
    };
  }

  async subscribeGlobal(
    _onEvent: (event: GlobalEvent) => void,
  ): Promise<Result<Unsubscribe, ApiError>> {
    return {
      ok: false,
      error: {
        code: 'NOT_IMPLEMENTED',
        message: 'subscribeGlobal 将在 M2 阶段实现',
      },
    };
  }
}
