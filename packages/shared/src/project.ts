/**
 * 项目空间 — bingo-desk 顶层组织单位
 */

import type { Id, IsoDateTime } from './common';

export interface Project {
  id: Id;
  name: string;
  description?: string;
  data_dir: string; // 本地数据目录绝对路径
  created_at: IsoDateTime;
  updated_at: IsoDateTime;
  last_opened_at: IsoDateTime;
}

export interface CreateProjectInput {
  name: string;
  description?: string;
  data_dir?: string; // 可选：自定义数据目录
}

export interface UpdateProjectInput {
  name?: string;
  description?: string;
}
