# bingo-desk

> 桌面端确定性 Agent 编排引擎 — Tauri 2 + Vue 3 + Naive UI + Pinia

## 架构定位

按照 dev1 + dev2 共识方案（见 `dev1/bingo-desk-consensus.md` 与 `dev2/bingo-desk-consensus.md`）：

- **桌面壳**：Tauri 2.x（Rust 端约 1500 行）
- **前端**：Vue 3 + Composition API + TypeScript（strict）
- **UI 组件**：Naive UI（按需引入）
- **状态管理**：Pinia
- **DAG 可视化**：Vue Flow（后续阶段引入）
- **YAML 编辑器**：Monaco Editor（后续阶段引入）
- **共享类型**：`@bingo/shared`（避免 core ↔ desktop 循环依赖）
- **本地后端**：Node.js sidecar（SEA 编译，Rust 端通过 stdio 启动）
- **API 抽象**：`ApiAdapter` 接口（LocalApiAdapter / RemoteApiAdapter 二选一）

## Monorepo 结构

```
bingo-desk/
├── packages/
│   ├── desktop/           # Tauri 2 + Vue 3 + Vite 前端（心怡负责）
│   │   ├── src/           # Vue 3 源码
│   │   │   ├── api/       # ApiAdapter 抽象 + LocalApiAdapter（Tauri IPC）
│   │   │   ├── components/
│   │   │   ├── composables/
│   │   │   ├── layouts/   # Sidebar 导航布局
│   │   │   ├── pages/     # 4 个 placeholder 页面
│   │   │   ├── router/
│   │   │   ├── stores/    # Pinia
│   │   │   ├── types/
│   │   │   └── assets/
│   │   └── src-tauri/     # Tauri Rust 壳（dev 后续负责）
│   │       ├── src/
│   │       ├── icons/
│   │       └── capabilities/
│   └── shared/            # 共享类型（前后端契约）
│       └── src/
│           ├── index.ts
│           ├── api-contracts.ts   # ApiAdapter 接口
│           ├── run.ts             # Run / Task 类型
│           ├── template.ts        # Template / DAG 类型
│           ├── project.ts         # Project 类型
│           └── common.ts          # 通用类型
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── README.md
```

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动桌面端开发（Vite dev server，前端 HMR）
pnpm dev

# 启动 Tauri 桌面应用（需要 Rust 工具链 + Node sidecar）
pnpm --filter @bingo/desktop tauri dev

# TypeScript 类型检查
pnpm typecheck

# 构建生产包
pnpm build
```

## 验收标准（M0 工程就绪）

- [x] `pnpm install` 成功
- [x] `pnpm dev` 启动 Vite 开发服务器
- [x] 4 个 placeholder 页面 + 侧边栏导航可见
- [x] `@bingo/shared` 共享类型包构建通过
- [x] Tauri 2.x 项目骨架（`tauri.conf.json` + `Cargo.toml` + `main.rs`）就位
- [x] `ApiAdapter` 抽象层 + `LocalApiAdapter` 实现（Tauri IPC）
- [x] `pnpm typecheck` 通过

## 当前阶段

M0 — 工程就绪（脚手架搭建）。业务代码待 M1 引擎闭环后接入。

## 团队

- 心怡（fe-dev）：前端负责人
- dev：Tauri Rust 壳 + Node sidecar
- dev1（依依）/ dev2（小贰）：架构评审
