---
name: c-init
description: 手动调用 /skill:c-init 初始化当前项目的 omp 配置，默认补齐两层子代理深度，保留已有项目设置，不修改用户级配置。
disable-model-invocation: true
---

# 初始化当前项目

只配置启动 `omp` 的当前工作目录。目标是 `<cwd>/.omp/config.yml`，不是技能安装目录，也不向上查找父项目。不要用 `omp config set` 或 `reset`，它们写入用户级配置。

默认只补齐以下设置：

```yaml
task:
  maxRecursionDepth: 2
```

主会话深度为 0。深度上限 2 允许主会话派生子代理，子代理再派生一层，不要求用满层级。该设置对本项目的所有 omp 会话生效，不只影响 `c-mode`。

## 执行步骤

1. 检查当前目录的 `.omp/config.yml` 和旧版 `.omp/settings.json`。已有配置时先用 `read` 了解相关字段；YAML 优先于旧版 JSON。无法安全合并（如 `task` 不是映射或键重复）时保留原文件并说明冲突。
2. 默认保留项目已设置的深度，包括 `0`、`1` 和 `-1`。仅当用户显式指定新值（如 `/skill:c-init task.maxRecursionDepth=3`）时才覆盖该项。不要把全局值当成项目已配置的值。
3. 只写有变化的项。目标文件不存在时创建 `.omp/` 和 `config.yml`；已有文件用 `edit` 合并到原有 `task` 下，不重复创建键，保留注释及其他设置。不要改写旧版 JSON。无需变更时不写文件。
4. 在同一工作目录运行 `omp config list --scope project --json` 核对项目层的 `task.maxRecursionDepth`，再运行 `omp config get task.maxRecursionDepth` 核对实际生效值。只汇报配置路径、该项是新增、更新还是保留及其值。若两者不一致，说明差异，不修改其他配置层。
