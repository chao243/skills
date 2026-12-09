---
name: lark-notify
description: 手动调用后，安装并配置飞书 CLI，或用应用机器人给当前 CLI 登录者发纯文本私信。
disable-model-invocation: true
---

# 飞书私信通知

用户显式要求初始化时，执行下方的环境检查和配置流程。用户显式要求发送时，先确认环境就绪，再发送指定或授权拟写的正文。仅加载本技能时，等待用户给出任务。

## 环境检查和配置

1. 在运行本技能的同一环境执行 `lark-cli --version`。找不到命令时，先用 `node --version` 和 `npm --version` 检查依赖。依赖就绪后运行 `npm install -g @larksuite/cli`，再确认 `lark-cli --version` 成功。如果安装后仍找不到命令，用 `npm prefix -g` 定位全局命令目录并检查 `PATH`（Windows 使用该目录，macOS 和 Linux 使用其 `bin` 子目录）。缺少依赖或命令执行失败时，说明具体原因。只安装 CLI 的 npm 包，跳过飞书的批量 skills 安装和一键安装向导。
2. 执行 `lark-cli auth status --json` 检查当前应用和用户身份。只有 CLI 明确提示尚未配置应用时，才在后台运行 `lark-cli config init --new`。把 CLI 输出的配置链接原样交给用户在浏览器完成配置，等命令成功后重新检查状态。已有应用配置直接复用。其他配置错误按 CLI 提示处理。
3. 当前应用缺少可用的用户身份时，运行 `lark-cli auth login --scope contact:user.base:readonly --no-wait --json`。把输出的 `verification_url` 原样交给用户，等用户完成浏览器授权后，用同一次请求返回的 `device_code` 执行 `lark-cli auth login --device-code <device_code>`。用户身份用于取得收件人的 Open ID。
4. 初始化或登录后，再运行 `lark-cli auth status --json`。仅当 `identities.bot.available` 和 `identities.user.available` 均为 `true`，且 `identities.user.openId` 是 `ou_` 开头的 ID 时，环境才就绪。若仍未就绪，说明 CLI 报告的原因。机器人还需要在应用中开通 `im:message:send_as_bot` 权限，登录者需在应用可用范围内。

## 发送通知

1. 从环境检查结果的 `identities.user.openId` 取出当前登录者的 ID。
2. 用应用机器人给该登录者发私信。将取到的 ID 赋给 `recipient`，把正文作为数据传入标准输入。以下是 Bash 命令，`message` 为正文变量。

   ```bash
   printf '%s' "$message" | lark-cli im +messages-send --as bot --user-id "$recipient" --text -
   ```

3. 返回 `ok: true` 和 `data.message_id` 后确认已发送。失败时说明 CLI 返回的原因。
