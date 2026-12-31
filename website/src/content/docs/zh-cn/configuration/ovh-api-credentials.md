---
title: OVHcloud API 凭据申请
description: 如何在欧洲区、加拿大/亚太区与美国区申请 OVHcloud App Key、App Secret 与 Consumer Key。
---

虽然 OVH Nexus 的公共监控能力（[全球实时库存矩阵](/zh-cn/features/availability-matrix/)与[公开货架 SKU 变动监控](/zh-cn/features/sku-watcher/)）无需任何 OVHcloud 凭据即可运行，但如果您需要管控已购独服/VPS、追踪订单交付进度或执行自动抢购下单，则需要申请一组 OVHcloud API 密钥（`App Key`、`App Secret` 与 `Consumer Key`）。

## 1. 打开对应区域的 Token 创建页面

请根据您的 OVHcloud 账户注册区域，打开对应的官方 Token 生成页面：

| 账户区域 | Endpoint 标识 | 官方 Token 申请地址 |
| :--- | :--- | :--- |
| **欧洲区 (Europe)** | `ovh-eu` | `https://eu.api.ovh.com/createToken/` |
| **加拿大 / 亚太区 (CA / APAC)** | `ovh-ca` | `https://ca.api.ovh.com/createToken/` |
| **美国区 (United States)** | `ovh-us` | `https://api.us.ovhcloud.com/createToken/` |

## 2. 填写 Token 申请表单

1. **Account ID or email address** 与 **Password**：输入您的 OVHcloud 账号（NIC-handle 或邮箱）与密码（如开启了二次验证需完成验证）。
2. **Script Name**：填写 `OVH Nexus`
3. **Script Description**：填写 `Self-hosted OVH Nexus control and procurement console`
4. **Validity（有效期）**：建议选择 `Unlimited`（无期限，适合长期无人值守监控与续费提醒）或 `30 days`。
5. **Rights（权限规则）**：点击 `+` 号添加下方所需的 HTTP 方法与路径。

## 3. 推荐的 API 权限规则

### 方案 A：完整控制台功能权限（最简便）

如果您同时使用自动抢购和全部云资产运维功能（重装系统、SSH 公钥管理、IP 防火墙、VPS 重启等），添加以下 4 条规则即可：

| HTTP 方法 | 路径匹配 (Path) |
| :--- | :--- |
| `GET` | `/*` |
| `POST` | `/*` |
| `PUT` | `/*` |
| `DELETE` | `/*` |

### 方案 B：按功能最小权限收敛

如果您希望严格遵循最小权限原则，仅授予 OVH Nexus 实际调用的 API 前缀：

| 功能模块 | HTTP 方法 | 路径模式 |
| :--- | :--- | :--- |
| **账户信息、订单查询与 SSH 公钥** | `GET`, `POST`, `PUT`, `DELETE` | `/me`, `/me/*` |
| **购物车与自动下单采购** | `GET`, `POST`, `PUT`, `DELETE` | `/order/*` |
| **独立服务器管控与 IPMI** | `GET`, `POST`, `PUT`, `DELETE` | `/dedicated/server`, `/dedicated/server/*` |
| **系统安装模板查询** | `GET` | `/dedicated/installationTemplate`, `/dedicated/installationTemplate/*` |
| **已购 VPS 管控与重启** | `GET`, `POST` | `/vps`, `/vps/*` |
| **IP 边缘防火墙与 Anti-DDoS** | `GET`, `POST`, `PUT`, `DELETE` | `/ip`, `/ip/*` |

## 4. 在 OVH Nexus 中绑定凭据

:::caution[前置条件：请先启用 TOTP 2FA 双因素认证]
保存、修改或删除 OVHcloud API 凭据受 `strict` 级 2FA 门禁保护。点击**保存**前，请先在 **系统与安全设置（`/settings`）→ 双因素认证** 中启用 **2FA**，否则请求会返回 `403 TOTP_SETUP_REQUIRED`。每次保存凭据都会弹出 **`strict` 级 6 位 TOTP 动态码二次验证**窗口，需输入最新动态码（或应急恢复码）。详情请参阅 [安全架构与加固建议](/zh-cn/operations/security/)。
:::

1. 登录 OVH Nexus 控制台，并确认已在 **系统与安全设置（`/settings`）→ 双因素认证** 中启用 TOTP 2FA。
2. 点击左侧导航栏的 **OVH API 账户**（`/api-accounts`）。
3. 填入生成的 **App Key**、**App Secret**、**Consumer Key**，选择对应的 **Endpoint**（`ovh-eu`、`ovh-ca` 或 `ovh-us`），并可按需指定 **子区域 (`zone`)**（如 `IE`、`FR`、`DE`、`CA`、`SG`、`AU`、`US`）——新建账户时如未手动更改，系统会自动通过 `/me` 识别您的结算子公司（`ovhSubsidiary`）。
4. 点击**保存账户**，在弹出的 `strict` 验证窗口中输入最新的 6 位 TOTP 动态码（或应急恢复码）；系统会自动调用 `/me` 校验凭据有效性，并自动回填您的 `customerCode` / `nichandle`、默认别名与结算子区域。

## 下一步

- 阅读 [多账户管理与切换](/zh-cn/configuration/multi-account/)，注册并切换多个跨区域 OVHcloud 账户。
- 阅读 [安全架构与加固建议](/zh-cn/operations/security/)，了解 2FA 分级验证与静态加密金库机制。
- 阅读 [独立服务器深度管控](/zh-cn/features/dedicated-servers/)，管理您的已购独服资产。
- 阅读 [自动采购队列与配置监控](/zh-cn/features/auto-order-queue/)，配置补货自动下单任务。
