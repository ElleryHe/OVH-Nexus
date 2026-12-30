---
title: Services Expiration & Renewal Matrix
description: Monitor expiration countdowns and renewal modes across all Dedicated Servers and VPS instances.
---

When managing dozens of Dedicated Servers and VPS instances across [multiple OVHcloud accounts](/configuration/multi-account/) (requires [OVHcloud API Credentials](/configuration/ovh-api-credentials/)), missing a manual renewal deadline can result in permanent server termination and data loss.

The **Services & Renewals** tab on the **Account, Orders & SSH** page (`/account-management?tab=services`, powered by `/api/ovh/account/services-overview`) aggregates `/dedicated/server/{name}/serviceInfos` and `/vps/{name}/serviceInfos` into a single sorted matrix. The **Dashboard** also provides a quick-access shortcut link to this tab.

## Expiration Health Tiers

Services are automatically sorted by shortest remaining time (`daysLeft` ascending) and color-coded into three urgency tiers:

| Tier | Condition | Visual Badge | Action Needed |
| :--- | :--- | :--- | :--- |
| **Critical** | `daysLeft <= 7` | Red Alert | Renew immediately if set to Manual or Terminate at expiry. |
| **Warning** | `8 <= daysLeft <= 30` | Amber Warning | Verify billing method or upcoming renewal schedule. |
| **Healthy** | `daysLeft > 30` | Emerald Healthy | No immediate action required. |

## Renewal Modes Explained

For every Dedicated Server and VPS, OVH Nexus inspects the `renew` object in `serviceInfos` and classifies the service into one of three modes:

- **Auto Renew (`automatic: true`)**: OVHcloud will automatically bill your default payment method at the renewal cycle (`period` in months).
- **Manual Renew (`manualPayment: true`)**: You must manually pay the renewal order before the `expiration` date.
- **Terminate at Expiry (`deleteAtExpiration: true`)**: Cancellation at expiration has been requested; the server will be decommissioned when the billing period ends.

## Expiration Alert Notifications (`service.expiring`)

In the [Notification Center](/features/notification-center/), enable the `service.expiring` event and configure the **Expiration Alert Threshold (`expiryDays`, default `7` days, range `1–90` days)**. OVH Nexus will push an alert whenever a service approaches expiration within your configured window.

## Related Guides

- Configure regional API keys in [OVHcloud API Credentials](/configuration/ovh-api-credentials/).
- Monitor renewals across multiple accounts in [Multi-Account Management](/configuration/multi-account/).
- Enable `service.expiring` alerts in [Multi-Channel Notification Center](/features/notification-center/).
- Manage bare-metal servers in [Dedicated Server Fleet Control](/features/dedicated-servers/) or virtual servers in [VPS Fleet & Stock Monitor](/features/vps/).
