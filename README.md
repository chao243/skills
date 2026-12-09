# Skills

这个仓库用于收集和维护可复用的 AI 助手技能。

## 安装

在要使用技能的项目目录中运行以下命令。安装器会让你选择技能和目标 agent。需要 Node.js 22.20 或更新版本。

```bash
npx skills@latest add chao243/skills
```

```bash
# 预览仓库中的技能
npx skills@latest add chao243/skills --list

# 将一个技能装到项目中的 Codex 和 Claude Code
npx skills@latest add chao243/skills --skill maintain-agent-skills -a codex -a claude-code
```

默认安装到当前项目。加 `-g` 可安装到用户目录。运行 `npx skills@latest update` 更新已安装的技能。Cursor、OpenCode 等客户端的参数名见 [skills CLI 支持列表](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)。

Antigravity CLI（`agy`）可以用 `npx skills@latest add chao243/skills -a antigravity-cli` 把通用技能装到当前项目的 `.agents/skills/`。加 `-g` 可装到 `~/.gemini/config/skills/`。

### 原生插件

如果希望由客户端管理整套技能，可以使用插件 `chao243-skills@chao243`。同一个客户端选一种安装方式即可。

**Claude Code**

```bash
claude plugin marketplace add chao243/skills
claude plugin install chao243-skills@chao243
```

**Codex CLI**

```bash
codex plugin marketplace add chao243/skills
codex plugin add chao243-skills@chao243
```

**Antigravity CLI（`agy`）** 可以从 GitHub 安装通用插件。安装后用 `agy plugin list --json` 查看插件及技能。

```bash
agy plugin install https://github.com/chao243/skills/tree/main/plugins/chao243-skills
```

本地验证时，可把 URL 替换为本仓库的 `./plugins/chao243-skills`。

**omp** 用仓库的安装脚本安装用户级插件 `chao243-skills@chao243` 和 `herdr-omp@chao243`，并为当前 OMP profile 补齐 `omp-fast` 和 `omp-worker`。需要 `omp` 和 Node.js。

```bash
git clone https://github.com/chao243/skills.git
cd skills
node plugins/herdr-omp/skills/herdr-omp/scripts/setup-omp.mjs --install
```

脚本默认从 GitHub 添加 `chao243` 市场。要从当前仓库安装，在本仓库根目录运行同一条命令，并在 `--install` 后加 `"$PWD"`。脚本复用已配置的 `chao243` 市场，保留已有同名预设。安装后可用 `omp skill list` 查看技能，用 `omp config get modelPresets` 查看预设。

只装 `herdr-omp` 或安装到项目级时，可使用 OMP 原生市场命令。已添加 `chao243` 市场的用户运行 `omp plugin marketplace update chao243` 刷新清单。

```bash
omp plugin marketplace add chao243/skills
omp plugin install --scope project herdr-omp@chao243
```

按 `herdr-omp` 技能的预设小节补齐预设。`herdr-omp` 只在 OMP 市场发布，通用技能安装器默认隐藏它。其他客户端已经通过通用插件装过的用户，可升级 `chao243-skills` 插件以移除旧副本。通过 `npx skills` 单独装过的用户可运行 `npx skills remove herdr-omp`，全局安装时加 `-g`。

**GitHub Copilot CLI**

```bash
copilot plugin marketplace add chao243/skills
copilot plugin install chao243-skills@chao243
```

**VS Code** 在 **Chat: Open Customizations** 的市场设置中添加 `chao243/skills`，再搜索并安装 `chao243-skills`。

**Gemini CLI** 提供技能安装命令，更新时重新运行即可。

```bash
gemini skills install https://github.com/chao243/skills.git --path plugins/chao243-skills/skills
```

以上 GitHub 安装命令读取远程仓库中的内容。本地开发时，可从本仓库根目录运行 `npx skills@latest add . --list` 预览，或在目标项目中把 `npx skills@latest add` 的仓库参数替换为本仓库的绝对路径。

## 技能

- [`gpt-dev`](plugins/chao243-skills/skills/gpt-dev/SKILL.md) 面向 OpenAI GPT 的开发编码准则，涵盖代码可读性、并发一致性、中文注释和交付验证。在 Claude Code、Codex、Antigravity CLI 和 omp 中仅手动触发。
- [`herdr-omp`](plugins/herdr-omp/skills/herdr-omp/SKILL.md) 仅面向 OMP，通过 `hc` 在后台运行和管理 omp agent。
- [`lark-notify`](plugins/chao243-skills/skills/lark-notify/SKILL.md) 仅手动调用，用已配置的飞书机器人给当前飞书 CLI 登录者发纯文本私信。
- [`maintain-agent-skills`](plugins/chao243-skills/skills/maintain-agent-skills/SKILL.md) 帮助新增、修改和验证可在多个 agent 中分发的技能。

### 手动调用技能

| 客户端 | 安装后在对话中调用 |
| --- | --- |
| Claude Code | 插件安装用 `/chao243-skills:gpt-dev`，独立安装用 `/gpt-dev`。 |
| Codex | 在输入框用 `$` 选择技能，或从 `/skills` 选择。插件安装显示为 `chao243-skills:gpt-dev`，独立安装显示为 `gpt-dev`。 |
| Antigravity CLI | 插件安装用 `/chao243-skills:gpt-dev`，独立安装用 `/gpt-dev`。已打开的会话可运行 `/skills reload` 刷新。 |
| omp | 输入 `/skill:gpt-dev`，可在后面附上任务。 |

手动调用 `lark-notify` 时，把表中的 `gpt-dev` 换成 `lark-notify`。例如，在 omp 中输入 `/skill:lark-notify 把「构建完成」发给我`。也可在仓库根目录用 `omp --skill ./plugins/chao243-skills/skills/lark-notify` 为当前会话加载。

手动触发由各客户端实现。其他客户端若没有相应的调用控制，可以在需要时让 agent 直接读取该技能的 `SKILL.md`。

### 初始化 lark-notify

安装技能后，在客户端手动调用 `lark-notify` 并指定任务为「初始化」。例如在 omp 中输入 `/skill:lark-notify 初始化`。技能会检查 `lark-cli`，缺失时只安装 `@larksuite/cli`，随后按需引导你在浏览器完成应用配置和用户授权。首次发送通知时也会检查这些条件。

## 新增技能

在 `plugins/chao243-skills/skills/<名称>/SKILL.md` 中写技能说明和 YAML frontmatter。`name` 与目录名一致，`description` 写明技能做什么、何时触发。随技能分发的脚本和参考资料放在同一个技能目录中。格式见 [Agent Skills 规范](https://agentskills.io/specification)。

插件下的 `skills/` 目录统一分发，无需逐个登记。改动后运行 `npx skills@latest add . --list` 检查技能发现，运行 `claude plugin validate . --strict` 和 `claude plugin validate ./plugins/chao243-skills --strict` 检查市场和插件，再运行 `agy plugin validate --strict ./plugins/chao243-skills` 检查 Antigravity 插件。发布通用插件更新时，同步递增 `.claude-plugin/plugin.json` 和 `.antigravity-plugin/plugin.json` 中的版本。
