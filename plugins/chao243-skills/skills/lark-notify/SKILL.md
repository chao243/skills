---
name: lark-notify
description: 手动调用后，用已配置的飞书机器人给当前飞书 CLI 登录者发纯文本私信。
disable-model-invocation: true
---

# 飞书私信通知

用户显式调用本技能并要求发送后，使用本机已配置的 `lark-cli`。正文以用户指定或授权拟写的内容为准。只有加载指令时，等待用户给出发送任务。

1. 执行 `lark-cli auth status --json`，从 `identities.user.openId` 读取当前登录者的 `ou_` ID。用户身份未就绪或缺少该 ID 时，说明需要先登录飞书 CLI。
2. 用应用机器人给该登录者发私信。将取到的 ID 赋给 `recipient`，把正文作为数据传入标准输入。以下是 Bash 命令，`message` 为正文变量。

   ```bash
   printf '%s' "$message" | lark-cli im +messages-send --as bot --user-id "$recipient" --text -
   ```

3. 返回 `ok: true` 和 `data.message_id` 后确认已发送。失败时说明 CLI 返回的原因。机器人需要 `im:message:send_as_bot` 权限，登录者需在应用可用范围内。
