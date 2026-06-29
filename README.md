# Kiwi.MotionLab

Kiwi.MotionLab 是一个运动数据分析平台的 monorepo，包含一个 Vue 3 前端、一个 NestJS WebSocket 后端服务，以及一个 Python 模拟器。

## 项目结构

```
Kiwi.MotionLab/
├── apps/
│   ├── api/               # NestJS WebSocket 后端
│   ├── web/               # Vue 3 + Vite 前端
│   └── simulator/         # Python 模拟器（生成运动数据）
├── packages/              # 共享库（如 config, sdk, types, ui）
├── docs/                  # 架构、API 设计、决策记录
├── turbo.json             # Turborepo 任务配置
├── pnpm-workspace.yaml    # pnpm workspace 配置
└── package.json           # 根 package.json
```

## Demo 示意图


### Dashboard

![Dashboard screen](docs/screenshots/Dashboard.png)

### Sessions

![Sessions screen](docs/screenshots/Sessions.png)

---

## 环境要求

- **Node.js** ≥ 18.0.0（推荐 20.x）
- **pnpm** ≥ 10.0.0（根目录使用 `pnpm@10.5.2`）
- **Python** ≥ 3.9（仅 `apps/simulator` 需要）

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 安装 Python 依赖（仅模拟器）

```bash
cd apps/simulator
pip install -r requirements.txt
```

### 3. 启动开发环境

启动所有服务（web、api、simulator）并行运行：

```bash
pnpm dev
```

> **注意**：`simulator` 会尝试连接 `api` 的 WebSocket 服务，请确保 `api` 已就绪，或在 `simulator` 中配置重试逻辑。

### 单独启动某个应用

```bash
pnpm dev:web         # 仅启动前端
pnpm dev:api         # 仅启动后端 API
pnpm dev:sim         # 仅启动模拟器
# 如果根 package.json 中没有定义，可直接进入子目录运行
cd apps/web && pnpm dev
```

## 构建

```bash
pnpm build           # 构建所有应用
# 或单独构建
pnpm build:web
pnpm build:api
```

## 测试

```bash
pnpm test            # 运行所有测试（若已配置）
pnpm test:web        # 仅前端测试
pnpm test:api        # 仅后端测试
```

## 代码规范

```bash
pnpm lint            # 检查代码
pnpm lint:fix        # 自动修复
pnpm format          # 格式化代码（使用 Prettier）
```

## 环境变量

- **Web**：在 `apps/web/.env` 中配置 API 地址（`VITE_API_BASE_URL`）
- **API**：在 `apps/api/.env` 中配置端口（`PORT`）等
- **Simulator**：可通过环境变量或命令行参数指定 WebSocket 服务器地址

## 应用说明

### `web`（前端）
- Vue 3 + Vite
- Pinia 状态管理
- Vue Router 路由
- Tailwind CSS 样式
- Socket.IO 客户端（实时通信）
- 测试：Vitest

### `api`（后端 WebSocket 服务）
- NestJS 框架
- Socket.IO 网关
- TypeScript + RxJS
- 开发工具：`tsx watch`（热重载）

### `simulator`（Python 模拟器）
- Python 3.12+
- 使用 `socketio` 客户端连接 API
- 生成模拟运动数据并实时推送
- 依赖见 `apps/simulator/requirements.txt`

## 工具链

- **Turborepo**：任务编排（并行执行、缓存）
- **pnpm**：包管理（workspace 支持）
- **TypeScript**：静态类型检查
- **ESLint + Prettier**：代码质量和格式化

## 常见问题

### `simulator` 连接失败（`ConnectionRefusedError`）
- 确保 `api` 服务已启动且端口正确（默认 `3000`）
- 检查 `simulator/src/streamer.py` 中的连接 URL 是否匹配
- 可在 `simulator` 中添加重试逻辑，避免因启动顺序导致失败

### 端口占用
- 修改 `api` 端口：在 `apps/api/src/main.ts` 中调整 `app.listen(port)`
- 修改 `web` 端口：在 `vite.config.ts` 中设置 `server.port`

### 依赖安装失败
- 使用 `pnpm install --filter <package>` 单独安装某个子包依赖
- 清除缓存：`pnpm store prune` 并重新安装

## 文档

更多信息请查阅 `docs/` 目录：
- `architecture.md` – 整体架构设计
- `api.md` – API 接口规范
- `decisions.md` – 技术决策记录

## 许可证

TBD（待定）
``` 
