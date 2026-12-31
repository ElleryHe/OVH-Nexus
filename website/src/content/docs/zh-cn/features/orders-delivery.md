---
title: 订单追踪与实时交付流水线
description: 同步 OVHcloud 官方订单、获取付款链接与 PDF 账单，并实时追踪 4 步硬件交付进度。
---

当[抢购队列](/zh-cn/features/auto-order-queue/)自动下单成功或您在 OVHcloud 官网手动下单后，**账户、订单与 SSH** 页面中的 **订单与交付追踪** 标签页（`/account-management?tab=orders`）可通过 `/me/order` 接口实时同步并追踪订单从付款到机器交付上架的全过程。（**采购历史与交付** 页面 `/history` 仅展示本地采购历史记录。）

## 同步 OVHcloud 官方订单

进入 **订单与交付追踪** 标签页（`/account-management?tab=orders`）并点击 **Refresh** 按钮，系统将拉取[当前活动账户](/zh-cn/configuration/multi-account/)下的最新订单列表：

- **订单基础信息**：订单号（Order ID）、创建时间、含税总价（`priceWithTax.text`）及结算币种。
- **官方付款链接与 PDF 账单**：直接提供 OVHcloud 官方付款页面或账单链接（`url`）。对于自动抢购生成的待支付订单，点击即可跳转至官网完成支付。

## 4 步硬件交付流水线 (`/followUp`)

针对每一笔订单，OVH Nexus 会调用 `/me/order/{orderId}/followUp` 与 `/me/order/{orderId}/status`，将 OVHcloud 内部装机进度可视化为标准的 4 阶段流水线：

| 阶段 | OVH 阶段代码 | 含义说明 |
| :--- | :--- | :--- |
| **1. 订单创建** | `CREATING` | 订单已生成，等待完成支付或初步校验。 |
| **2. 订单审核** | `VALIDATING` | OVHcloud 正在确认收款并执行风控审核。 |
| **3. 硬件交付** | `DELIVERING` | 机房自动化系统或工程师正在分配机架、核对内存/磁盘硬件。 |
| **4. 装机就绪** | `INSTALLATION` | 固件自检与初始环境准备完成，服务器正式交付至您的账户名下。 |

每个阶段均会实时展示状态徽标（`DONE` 已完成、`DOING` 进行中、`TODO` 待执行、`ERROR` 异常）以及每一步的具体时间戳详情。

## 订单交付完成通知 (`order.delivered`)

在[**通知中心**](/zh-cn/features/notification-center/)中勾选订阅 `order.delivered` 事件后，一旦您的新机器完成 `INSTALLATION` 阶段正式交付，OVH Nexus 将第一时间通过 Telegram 机器人或 SMTP 邮件通知您上机。

## 相关指南

- [OVHcloud API 凭据申请](/zh-cn/configuration/ovh-api-credentials/) — 绑定 API 密钥以同步 `/me/order` 官方订单与交付进度。
- [自动采购队列与配置监控](/zh-cn/features/auto-order-queue/) — 配置无人值守自动下单并在本页追踪生成的订单。
- [可插拔纯出站通知中心](/zh-cn/features/notification-center/) — 订阅 `order.success` 与 `order.delivered` 实时推送。
- [多账户管理与切换](/zh-cn/configuration/multi-account/) — 切换活动账户以查看不同 OVHcloud 账户下的订单记录。
