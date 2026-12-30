---
title: 日志查看与故障排查
description: 如何通过 SSE 实时日志中心查看/导出日志、排查启动报错及刷新目录缓存。
---

## 查看与导出运行日志

OVH Nexus 提供两种查看运行日志的途径（所有后端日志均由 `log/slog` 以标准化英文输出并自动脱敏）：

1. **Web 控制台 SSE 实时日志中心 (`/logs`)**：
   - 通过 **Server-Sent Events (`GET /api/logs/stream`)** 实时推送系统运行事件，底层由 `/data/nexus.db` 中的 **10,000 条滚动环形缓冲区**支持。
   - 支持按**模块 (`source`)**（`server`、`http`、`auth`、`totp`、`vault`、`ovh`、`catalog`、`queue`、`stock-monitor`、`vps-monitor`、`sku-watcher`、`fleet`、`notify`、`mcp`）、**日志级别**（`DEBUG`、`INFO`、`WARNING`、`ERROR`）和**关键词**筛选，展示结构化属性标签，按浏览器本地时区渲染时间，并支持一键导出 **`.jsonl`** 或 **`.log`** 文件。
2. **容器标准输出日志**：
   - 实时查看容器输出（支持 `LOG_FORMAT=text` 或 `json`）：
     ```bash
     docker compose logs -f --tail=100
     ```

## 常见问题与解决方法

### 1. 容器启动后立即退出，提示 `API_SECRET_KEY` 或 `DATA_ENCRYPTION_KEY` 错误

**原因**：`.env` 中的 `API_SECRET_KEY`（需不少于 12 位）或 `DATA_ENCRYPTION_KEY`（需不少于 16 位）未填写、两者相同或使用了文档中的示例占位符。

**解决方法**：重新生成两把独立的强随机密钥写入 `.env` 并启动：

```bash
sed -i.bak "s|^API_SECRET_KEY=.*|API_SECRET_KEY=$(openssl rand -hex 24)|" .env
sed -i.bak "s|^DATA_ENCRYPTION_KEY=.*|DATA_ENCRYPTION_KEY=$(openssl rand -hex 32)|" .env
docker compose up -d
```

### 2. 打开 `/data/nexus.db` 时提示 `permission denied` 或 `PUID`/`PGID` 校验失败

**原因**：在标准 Docker 部署下，容器入口会自动初始化 `/data`（`0700`）并通过 `su-exec` 降权至 `PUID:PGID`（默认 `65532:65532`）。但如果您通过 Docker Compose `user:`、`docker run --user` 或 Kubernetes `securityContext.runAsNonRoot: true` 强制以非 Root 身份启动（`id -u != 0`），而宿主机挂载目录仍归 `root` 所有，入口脚本便无法对 `/data` 执行 `chown`。此外，若传入非纯数字的 `PUID`/`PGID`（例如用户名），启动时会报错 `[entrypoint] ERROR: PUID/PGID must be a numeric ...` 并退出。

**解决方法**：任选以下两种方式之一：

1. **交由容器入口通过 `su-exec` 自动降权（Docker Compose 推荐）**：移除强制指定的 `user:` 配置，让入口脚本先完成 `/data` 目录初始化再通过 `su-exec` 降权运行 `ovh-nexus`（如需指定宿主机非 Root 用户属主，可在 `.env` 中配置 `id -u` / `id -g` 获取的纯数字 `PUID` 和 `PGID`）；**或者**
2. **手动对齐宿主机目录或 Kubernetes `fsGroup` 权限**：若必须保留 `user:` 或 Kubernetes `runAsNonRoot: true`，请确保宿主机挂载目录或 Pod `fsGroup` 对该强制运行 UID 具备读写权限：

```bash
chown -R <RUNTIME_UID>:<RUNTIME_GID> ./data
docker compose up -d
```

### 3. 通过 HTTP 访问时输入密码提示成功，但页面一刷新又跳回登录页

**原因**：`.env` 中开启了 `COOKIE_SECURE=true`，但您当前是通过未加密的 `http://<IP>:20000` 访问。浏览器安全策略会拒绝在明文 HTTP 连接上保存或发送带有 `Secure` 标记的 Cookie。

**解决方法**：请改用配置好 TLS 证书的 `https://` [反向代理](/zh-cn/getting-started/reverse-proxy/)域名访问，或者在局域网纯 HTTP 测试环境下将 `.env` 中的 `COOKIE_SECURE` 设为 `false`（参见 [环境变量参考](/zh-cn/configuration/environment-variables/)）后重启容器。

### 4. 登录时提示 `429 Too Many Requests`（登录尝试过多）

**原因**：同一客户端 IP 在 300 秒内连续输错密码满 5 次，或反向代理部署未配置 `TRUSTED_PROXIES` 导致所有客户端共用代理 IP 的限流计数。

**解决方法**：等待 `Retry-After` 倒计时（最多 5 分钟）结束，或核对 `.env` 中的 `API_SECRET_KEY` 后执行 `docker compose restart`。若部署在反向代理后，请确保反代传递了 `X-Real-IP` / `X-Forwarded-For` 并将反代 IP/CIDR 写入 `.env` 的 `TRUSTED_PROXIES`。

### 5. OVHcloud API 报错 `INVALID_CREDENTIAL` 或 `This call has not been granted`

**原因**：`Consumer Key` 已过期，或在申请 Token 时未勾选对应的请求方法与路径权限（例如漏掉了 `GET /vps*` 或 `POST /order/*`）。

**解决方法**：前往对应区域的 `/createToken/` 页面重新生成包含 `GET /*`、`POST /*`、`PUT /*`、`DELETE /*` 权限的凭据（参见 [OVHcloud API 凭据申请](/zh-cn/configuration/ovh-api-credentials/)），并在 **OVH API 账户**（`/api-accounts`）中更新保存。

### 6. 如何强制刷新公开目录与价格缓存？

OVH Nexus 会将公开 Eco 与 Baremetal 目录缓存 12 小时。如需立即强制重新拉取最新价格：

- 在[全球实时库存矩阵](/zh-cn/features/availability-matrix/)（`/availability`）页面点击**刷新**按钮，或执行 `docker compose restart`。

### 7. SMTP 测试或告警报错 `smtp target address is blocked by outbound network security policy`

**原因**：OVH Nexus 在发起出站 SMTP 连接前会执行 SSRF 目标校验（`ErrSMTPBlockedTarget`）。默认情况下会拦截本机回环（`127.0.0.0/8`、`::1`）、RFC1918 私有网段（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`）与 CGNAT（`100.64.0.0/10`）目标地址；链路本地与云元数据网段（`169.254.0.0/16`、`fe80::/10`）、组播、广播及未指定地址则始终无条件拦截。

**解决方法**：如确需连接本机或内网 SMTP 邮件中继，请在 `.env` 中设置 `ALLOW_PRIVATE_SMTP=true`（并确认 `docker-compose.yml` 已透传 `ALLOW_PRIVATE_SMTP=${ALLOW_PRIVATE_SMTP:-false}`），然后重新创建容器：

```bash
docker compose up -d
```

即使开启 `ALLOW_PRIVATE_SMTP=true`，链路本地与云元数据网段仍会被无条件拦截。

### 8. 保存 API 凭据或执行高危操作时报错 `403 TOTP_SETUP_REQUIRED` 或 `403 TOTP_STEP_UP_REQUIRED`

**原因**：
- **`403 TOTP_SETUP_REQUIRED`**：尚未启用 TOTP 双因素认证 (2FA)。在绑定 2FA 前，OVH Nexus 会锁定所有 `strict` 与 `sudo` 级高危操作，包括添加或删除 OVHcloud API 账户（`POST /api/accounts`、`DELETE /api/accounts/{id}`）、修改 API 凭据（`POST /api/settings`）、独服/VPS 重启、重装或退订、防火墙变更以及开启 `auto_pay`。
- **`403 TOTP_STEP_UP_REQUIRED`**：已启用 2FA，但当前请求未附带有效的二次验证码。`strict` 级操作每次请求都必须提供最新的 6 位 TOTP 动态码（或应急恢复码）；`sudo` 级操作在 5 分钟 Sudo 提权窗口过期后需要重新验证。

**解决方法**：
1. **针对 `403 TOTP_SETUP_REQUIRED`**：前往 Web 控制台的 **系统与安全设置（`/settings`）→ 双因素认证**，完成验证器绑定并将 **8 个一次性应急恢复码** 离线保存，然后重试原操作。
2. **针对 `403 TOTP_STEP_UP_REQUIRED`**：在验证弹窗中输入验证器 App 当前生成的 6 位动态码（或未使用的应急恢复码）并重新提交。若同一 30 秒周期内的动态码刚刚使用过，请等待下一组 6 位动态码刷新后再试（防重放机制会拒绝重复使用的动态码）。

关于 `strict` 与 `sudo` 分级操作的完整说明，请参阅 [安全架构与加固建议](/zh-cn/operations/security/)。

## 相关指南

- 阅读 [环境变量参考](/zh-cn/configuration/environment-variables/)，检查全部必填与可选 `.env` 参数。
- 阅读 [反向代理与 HTTPS 配置](/zh-cn/getting-started/reverse-proxy/)，核对 HTTPS Cookie、SSE 与 `TRUSTED_PROXIES` 设置。
- 阅读 [数据持久化与备份恢复](/zh-cn/configuration/data-persistence/)，查看 `/data/nexus.db` 目录权限与备份流程。
- 阅读 [安全架构与加固建议](/zh-cn/operations/security/)，了解限流策略与 2FA 二次验证规则。
- 阅读 [常见问题解答 (FAQ)](/zh-cn/operations/faq/)，查看常见使用与运维问题解答。
