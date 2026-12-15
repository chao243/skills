# cstack

面向 `omp` 的精简工程工作流插件，迁移并裁剪自 `pstack`，聚焦**功能开发**与**缺陷修复（Bug Fix）**的最小闭环。

## 包含内容

### 技能

| 技能 | 调用方式 | 用途 |
| --- | --- | --- |
| `c-init` | `/skill:c-init` | 初始化当前项目的 omp 配置，默认允许两层子代理。 |
| `c-mode` | `/skill:c-mode <任务>` | 主入口，路由到功能开发或 Bug 修复流程，内置子代理准则与 16 条核心工程原则。 |
| `c-architect` | `/skill:c-architect <需求>` | 写代码前先梳理受影响模块，对比方案并确定核心数据结构、签名与边界。 |
| `c-tdd` | `/skill:c-tdd <缺陷>` | 具备低成本本地测试路径时，按「先红后绿」先写失败回归测试再修复。 |
| `c-why` | `/skill:c-why <目标>` | 从 Git 历史与变更记录追查代码设计动机与回归引入源头。 |

### 子代理

- `c-agent`（`agents/c-agent.md`）：`c-mode` 专用委托子代理，自动加载 `c-mode`，模型默认指向 `omp` 标准角色 `@task`、`thinkingLevel: auto`。

如需为 `c-agent` 指定模型或思考深度，无需修改插件文件，直接通过 `omp` 原生配置覆盖即可：

- 在交互界面运行 `/model` 调整 `task` 角色映射，或在 `~/.omp/agent/config.yml` 中配置 `modelRoles.task`；
- 或通过 `/agents` / `task.agentModelOverrides` 单独覆盖 `c-agent`。

## 安装与使用

在已添加 `chao243` 市场后安装：

```bash
omp plugin install cstack@chao243
# 或项目级安装
omp plugin install --scope project cstack@chao243
```

### 初始化项目（可选）

从目标项目根目录启动 `omp`，运行 `/skill:c-init`。它只在当前项目缺少设置时向 `.omp/config.yml` 补入 `task.maxRecursionDepth: 2`，允许主会话委派给 `c-agent` 后再分工一层。此设置影响从该目录启动的所有 omp 会话，不改变其他项目或用户级配置。

重复运行保留已有值。若要明确调整深度，可用 `/skill:c-init task.maxRecursionDepth=3`。安装插件和调用 `c-mode` 都不会自动初始化项目。

### 使用工作流

```text
/skill:c-mode 新增订单导出接口，支持按时间区间过滤并补齐测试
/skill:c-mode 列表滚动空闲时每隔 750ms 会漂移，先复现再查根因并修复验证
/skill:c-architect 设计本地缓存失效与并发刷新接口
/skill:c-why 为什么这里要跳过重试队列
```
