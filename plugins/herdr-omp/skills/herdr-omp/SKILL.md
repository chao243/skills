---
name: herdr-omp
description: Run interactive omp agents in the background through herdr-core's hc CLI (no pane/TUI), then send tasks, read output, attach, and exit. Includes the omp-fast and omp-worker presets.
metadata:
  internal: "true"
---

# 用 herdr-core 后台运行 omp agent

`hc` 是 herdr-core 的 CLI；它不需要 pane/TUI，终端由 core 持有，发起会话退出后仍运行。

前置：已安装 `hc`（`command -v hc`）。

## 预设

使用仓库的 OMP 安装脚本时，以下预设会自动补入当前 OMP profile 的用户配置，已有同名预设会保留。

| preset | 模型 | thinking |
|---|---|---|
| `omp-fast` | `iplay/iplay-ds-v4-flash` | `high` |
| `omp-worker` | `magpie/codex/gpt-6.2-sol` | `high` |

通过 OMP 原生市场命令安装 `herdr-omp@chao243` 后，可在本技能目录用 Node.js 补齐预设：

```sh
node scripts/setup-omp.mjs
```

## 启动

在项目目录运行：

```sh
hc run --bg --outlive-parent --name omp-agent omp --preset omp-fast
```

记下返回的 `address`（如 `t1b`），下文用 `<t>` 表示。换 `omp-worker` 时同步改 `--name` 和 `--preset`。

## 发消息和查看

```sh
hc wait <t>                          # 等启动就绪
hc send --wait <t> '请回复「收到」。'  # 等这一轮结束
hc read --lines 0 <t>                # 当前画面
hc attach <t>                        # 接入；Ctrl+\ 断开，agent 继续运行
```

## 退出

等 agent 回到空白输入框后：

```sh
hc keys <t> ctrl+d
hc get <t>                           # state=finished, 退出码=0
```

更多命令见 `hc --skill`。
