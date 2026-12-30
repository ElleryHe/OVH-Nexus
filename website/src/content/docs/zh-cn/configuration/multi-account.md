---
title: 多账户管理与切换
description: 在单一控制台内集中管理跨欧洲区、加拿大/亚太区与美国区的多个 OVHcloud 账户。
---

OVH Nexus 原生支持注册并随时切换多个不同区域（`ovh-eu`、`ovh-ca`、`ovh-us`）或不同结算子站点（`IE`、`FR`、`CA`、`SG`、`US` 等）的 OVHcloud 账户，无需部署多个容器实例。

## 多账户隔离机制

- **持久化账户注册表 (`/data/nexus.db` · `ovh_accounts`)**：保存每个账户的别名、Endpoint、所属结算区域（`zone`，支持 `IE`、`FR`、`CA`、`SG`、`AU`、`US` 等）与经 `AES-256-GCM` 加密的 [OVHcloud API 密钥](/zh-cn/configuration/ovh-api-credentials/)，数据库文件权限强制设为 `0600`（参见 [数据持久化与备份恢复](/zh-cn/configuration/data-persistence/)）。
- **请求级上下文切换 (`X-OVH-Account` 请求头)**：当您在**左侧导航栏底部账户选择器**或 **OVH API 账户（`/api-accounts`）** 页面切换当前活动账户时，前端会自动在请求中附加 `X-OVH-Account: <account-id>`，确保独服列表、VPS 管理、订单同步与手动下单均针对所选账户执行。
- **按账户隔离的缓存空间**：服务器资产缓存与配置查询均以账户 ID 作为命名空间隔离，切换账户时绝不会出现跨账户资产混用或串号。

## 添加与管理多个账户

:::caution[前置条件：强制启用 2FA 与 `strict` 级二次验证]
添加、编辑或删除 OVHcloud API 账户前，必须先在 **系统与安全设置（`/settings`）→ 双因素认证** 中启用 **2FA**（否则变更请求会返回 `403 TOTP_SETUP_REQUIRED`）。每次新建账户、更新密钥或删除账户均属于 `strict` 级操作，需要输入最新的 6 位 TOTP 动态码（或应急恢复码）。完整的 2FA 分级机制请参阅 [安全架构与加固建议](/zh-cn/operations/security/)。
:::

1. 点击左侧导航栏的 **OVH API 账户**（`/api-accounts`）。
2. 在左侧凭据表单中填写：
   - **账户别名（Alias）**（可选，例如 `欧区主号 (IE)`、`亚太新加坡 (CA-SG)`、`美区主力 (US)`，留空自动使用 OVH 邮箱或 `customerCode`）。
   - **App Key**、**App Secret** 与 **Consumer Key**。
   - **API 端点 (`Endpoint`)**：`ovh-eu`、`ovh-ca` 或 `ovh-us`。
   - **结算子区域 (`Zone`)**：保持未手动更改时将自动从 `/me` 识别 `ovhSubsidiary`（含亚太 `SG`、`AU`），也可在下拉框中显式指定。
3. 点击**保存账户**并完成 `strict` 级 6 位 TOTP 二次验证，后端会自动调用 `/me` 校验权限并回填您的 `customerCode` / `nichandle`、默认别名与结算子区域代码（`ovhSubsidiary`）。
4. 您可以将任意账户设为**默认账户（Default）**，未指定特定账户 ID 的后台轮询任务将默认使用该账户。

## 结算子区域 (`zone`) 与价格币种

每个 OVHcloud 账户都归属于一个结算子区域（`ovhSubsidiary`，在配置中存为 `zone`，如 `IE`、`FR`、`DE`、`GB`、`CA`、`SG`、`AU`、`US`）。OVH Nexus 在以下场景中使用该字段：

- 自动下单创建购物车（`POST /order/cart`）时传入正确的 `ovhSubsidiary`。
- 从公开目录（`/order/catalog/public/eco` 与 `/baremetal`）拉取与您账户结算币种一致的精确月付价格（如 `€`、`$`、`£`、`S$`、`A$`）。

## 相关指南

- 阅读 [OVHcloud API 凭据申请](/zh-cn/configuration/ovh-api-credentials/)，生成各区域的 App Key、App Secret 与 Consumer Key。
- 阅读 [数据持久化与备份恢复](/zh-cn/configuration/data-persistence/)，了解加密凭据的存储与备份流程。
- 阅读 [安全架构与加固建议](/zh-cn/operations/security/)，查看账户变更的 `strict` 级 2FA 要求。
- 阅读 [服务到期与自动续费矩阵](/zh-cn/features/renewals/)，集中监控所有已绑定账户的服务到期状态。
