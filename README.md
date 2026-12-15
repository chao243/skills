# omp 技能

本仓库仅支持 omp，通过 `chao243` 插件市场分发三个插件、九个技能（含 `cstack` 配套的专用子代理 `c-agent`）。

| 插件 | 技能 | 用途 |
| --- | --- | --- |
| `chao243-skills` | [gpt-dev](plugins/chao243-skills/skills/gpt-dev/SKILL.md) | 手动调用，为 GPT 开发任务应用编码、中文注释和交付验证准则。 |
| `chao243-skills` | [lark-notify](plugins/chao243-skills/skills/lark-notify/SKILL.md) | 手动调用，配置飞书 CLI 或用机器人给当前登录者发纯文本私信。 |
| `chao243-skills` | [maintain-agent-skills](plugins/chao243-skills/skills/maintain-agent-skills/SKILL.md) | 新增、修改和验证 omp 技能，排查技能发现问题。 |
| `herdr-omp` | [herdr-omp](plugins/herdr-omp/skills/herdr-omp/SKILL.md) | 通过 herdr-core 的 `hc` 在后台运行和管理 omp 会话。 |
| `cstack` | [c-init](plugins/cstack/skills/c-init/SKILL.md) | 手动初始化当前项目的 omp 配置，默认补齐两层子代理深度，不修改全局配置。 |
| `cstack` | [c-mode](plugins/cstack/skills/c-mode/SKILL.md) | 手动调用，面向 omp 的功能开发与 Bug 修复精简闭环工作流（含 `c-agent` 子代理）。 |
| `cstack` | [c-architect](plugins/cstack/skills/c-architect/SKILL.md) | 手动调用或由 `c-mode` 调度，写代码前先定核心数据结构、签名与模块边界。 |
| `cstack` | [c-tdd](plugins/cstack/skills/c-tdd/SKILL.md) | 手动调用或由 `c-mode` 调度，低成本测试路径下先写失败回归测试再修复。 |
| `cstack` | [c-why](plugins/cstack/skills/c-why/SKILL.md) | 手动调用或由 `c-mode` 调度，从 Git 记录追查历史设计动机与回归源头。 |

## 安装

### 用户级安装

需要 `omp`、Git 和 Node.js。以下脚本安装两个插件，并为当前 omp profile 补齐 `omp-fast` 和 `omp-worker` 预设，保留已有同名预设。

```bash
git clone https://github.com/chao243/skills.git
cd skills
node plugins/herdr-omp/skills/herdr-omp/scripts/setup-omp.mjs --install
```

脚本默认从 GitHub 添加市场。本地开发时，在仓库根目录给 `--install` 追加 `"$PWD"`，从本地安装。若当前 profile 已配置 `chao243` 市场，脚本会复用该来源。

### 项目级安装

在目标项目中添加市场，再按需安装插件。已有市场时，将第一条命令换成 `omp plugin marketplace update chao243`。

```bash
omp plugin marketplace add chao243/skills
omp plugin install --scope project chao243-skills@chao243
omp plugin install --scope project herdr-omp@chao243
omp plugin install --scope project cstack@chao243
```

如需用户级安装 `cstack`，运行 `omp plugin install cstack@chao243`（详情见 [plugins/cstack/README.md](plugins/cstack/README.md)）。

使用原生命令安装 `herdr-omp` 后，如需模型预设，在[技能目录](plugins/herdr-omp/skills/herdr-omp)运行 `node scripts/setup-omp.mjs`。预设写入当前 profile 的用户配置，不限于当前项目。

用 `omp plugin list --json` 查看安装范围和路径，`omp skill list` 查看技能，`omp config get modelPresets` 查看预设。

## 手动调用

在 omp 对话中输入 `/skill:<名称>`，后面可附任务。例如：

```text
/skill:gpt-dev 实现订单分页查询
/skill:lark-notify 初始化
/skill:lark-notify 把「构建完成」发给我
/skill:c-init
/skill:c-mode 实现订单导出接口并补齐回归验证
/skill:c-mode 排查并修复列表空闲漂移 Bug，先复现再验证
```

`lark-notify` 初始化时会检查 `lark-cli`，缺失时只安装 `@larksuite/cli`，随后按需引导你在浏览器完成应用配置和用户授权。首次发送通知时也会检查这些条件。

## 新增和验证技能

在 `plugins/chao243-skills/skills/<名称>/SKILL.md` 的 YAML frontmatter 中填写与目录名一致的 `name`，并用 `description` 说明用途和触发条件。仅允许手动调用时，设置 `disable-model-invocation: true`。脚本和参考资料放在技能目录内，用相对路径引用。

omp 自动发现插件 `skills/` 下的技能，无需逐个登记。发布更新时，递增 `.omp-plugin/marketplace.json` 中对应插件的版本。按 [maintain-agent-skills](plugins/chao243-skills/skills/maintain-agent-skills/SKILL.md) 的步骤，在隔离的 omp profile 和临时项目中从本地仓库安装并验证。
