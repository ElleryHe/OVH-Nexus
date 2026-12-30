---
title: VPS 实例管控与库存监控
description: 一屏管理已购 OVHcloud VPS 实例并监控全球 VPS 机房补货动态。
---

OVH Nexus 完整覆盖了 OVHcloud 虚拟私有服务器（VPS）的两大核心场景：**已购 VPS 实例日常管控**与**全球 VPS 机房库存监控**。

## 已购 VPS 实例管控 (`/vps`)

进入 **账户、订单与 SSH** 页面并切换至 **已购 VPS 管控** 标签页（`/account-management?tab=vps`，也可直接点击左侧导航栏中的 **VPS 与服务续费** 进入；需配置 [OVHcloud API 密钥](/zh-cn/configuration/ovh-api-credentials/)），即可一屏查看当前账户名下的所有 VPS 实例：

- **实例概览**：服务内部名称（`vps-xxxx.vps.ovh.net`）、自定义显示备注、商业套餐型号（`VPS-1`、`VPS-2`、`Elite`、`Comfort`、`Essential`、`Starter`）及所在数据中心区域（`GRA`、`SBG`、`BHS`、`WAW`、`FRA`、`LON`、`SGP`、`SYD`）。
- **硬件配额**：vCore 核心数、内存容量（GB）与 NVMe/SSD 磁盘空间。
- **网络与生命周期**：主 IPv4 与 IPv6 地址（`/vps/{serviceName}/ips`）、当前运行状态（`running` 运行中、`stopped` 已停止、`rebooting` 重启中、`installing` 装机中、`maintenance` 维护中）、创建时间、到期时间与续费模式。
- **一键重启实例**：支持通过 `POST /vps/{serviceName}/reboot` 对指定 VPS 执行一键宿主机级重启。

## 全球 VPS 库存监控

独立的 **VPS 库存监控**（`/vps-monitor`）页面（无标签页）支持免 API Key 查询 OVHcloud 公开 VPS 目录（`/order/catalog/public/vps`）在各区域数据中心的实时库存状态：

- 直观查看各档位 VPS 套餐在全球各机房的当前可购状态（有货 vs 售罄）。
- 创建 VPS 库存订阅任务（持久化保存在 [`/data/nexus.db`](/zh-cn/configuration/data-persistence/) · `vps_subscriptions` 表），后台协程将定期轮询目标型号与机房，并在补货瞬间通过[**通知中心**](/zh-cn/features/notification-center/)向您的 Telegram 或邮箱推送补货提醒。

## 相关指南

- [OVHcloud API 凭据申请](/zh-cn/configuration/ovh-api-credentials/) — 绑定 API 密钥以管理已购 VPS 实例。
- [多账户管理与切换](/zh-cn/configuration/multi-account/) — 跨多个 OVHcloud 账户统一查看与管理 VPS 资产。
- [可插拔纯出站通知中心](/zh-cn/features/notification-center/) — 配置 Telegram 或 SMTP 邮件接收 VPS 补货提醒。
- [安全架构与加固建议](/zh-cn/operations/security/) — 为实例重启等敏感操作开启双因素认证保护。
- [服务到期与自动续费矩阵](/zh-cn/features/renewals/) — 在 **账户、订单与 SSH**（`/account-management?tab=services`）集中监控所有 VPS 的到期与续费状态。
