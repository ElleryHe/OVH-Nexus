---
title: Frequently Asked Questions (FAQ)
description: Answers to common questions about OVH Nexus, API keys, auto-ordering, pricing, and notifications.
---

### Does OVH Nexus require an OVHcloud API key?

**Not for public stock and SKU monitoring.** You can deploy OVH Nexus and immediately use the [Live Availability Matrix](/features/availability-matrix/) (including commercial model names, hardware specs, and configuration-level monthly pricing), the [Public SKU Change Watcher](/features/sku-watcher/), and [Telegram / SMTP notifications](/features/notification-center/) for `stock.available` and `sku.changed` without an OVHcloud API key.

An [OVHcloud API key](/configuration/ovh-api-credentials/) is only required for account-specific features: [Dedicated Server Control](/features/dedicated-servers/), [Purchased VPS Control](/features/vps/), [Order & Delivery Tracking](/features/orders-delivery/), [Renewal Matrix](/features/renewals/), and [Automated Order Placement](/features/auto-order-queue/).

---

### Will automated ordering charge my credit card or PayPal automatically?

By default, [automated ordering](/features/auto-order-queue/) generates an official order via `/order/cart/{cartId}/checkout` with `auto_pay=false` and `waive_retractation_period=false` (unless explicitly opted in with [2FA Sudo verification](/operations/security/) on a queue task). This locks in the server allocation and sends you an `order.success` notification via the [Notification Center](/features/notification-center/) containing the **official OVHcloud payment link** so you can review and complete payment in your browser.

---

### Why do some newly racked SKUs in the SKU Watcher show no price yet?

When OVHcloud engineers first register a brand-new server code (for example `27skle01-v1`) in `/dedicated/server/datacenter/availabilities`, it often appears in the datacenter availability feed before OVHcloud publishes its commercial pricing in `/order/catalog/public/eco` or `/baremetal`.

During this pre-release window, the [Public SKU Change Watcher](/features/sku-watcher/) uses its deterministic fallback parser (`internal/catalog`) to infer the commercial family (`KS-LE-1`) and hardware specs (`64 GB DDR4 ECC`, `2 × 512 GB NVMe`), and automatically fills in the monthly price once OVHcloud adds the plan to the public catalog.

---

### Can I monitor OVH Europe (`ovh-eu`), Canada (`ovh-ca`), and US (`ovh-us`) at the same time?

Yes. You can add accounts from any combination of `ovh-eu`, `ovh-ca`, and `ovh-us` in **OVH API Accounts** (see [Multi-Account Management](/configuration/multi-account/)) and switch the active account context at any time from the **sidebar footer selector**.

---

### How do I change the default language of the WebUI?

Set `DEFAULT_LOCALE` in your `.env` file (see [Environment Variables](/configuration/environment-variables/)) to `en` (English), `fr` (Français), or `zh-CN` (简体中文), or click the `EN | FR | 中文` language selector in the login screen or sidebar at any time (saved per browser).

## Related Guides

- Deploy your own instance in 30 seconds with [Quick Start](/getting-started/quick-start/).
- Generate regional tokens for account-specific features in [OVHcloud API Credentials](/configuration/ovh-api-credentials/).
- Review 2FA protection and consumer-protection defaults in [Security Best Practices](/operations/security/).
- Diagnose runtime or API issues in [Logs & Troubleshooting](/operations/troubleshooting/).
