---
title: VPS Fleet & Stock Monitor
description: Manage purchased OVHcloud VPS instances and monitor new VPS stock availability.
---

OVH Nexus covers the complete lifecycle of OVHcloud Virtual Private Servers (VPS)—both **monitoring public VPS stock** and **managing your purchased VPS fleet**.

## Purchased VPS Fleet Management

Open the **VPS Fleet** tab on the **Account, Orders & SSH** page (`/account-management?tab=vps`, also accessible via **VPS & Cloud Services** in the sidebar; requires configured [OVHcloud API Credentials](/configuration/ovh-api-credentials/)) to inspect all VPS instances returned by `/vps`:

- **Instance Overview**: Service name (`vps-xxxx.vps.ovh.net`), custom display name, commercial offer (`VPS-1`, `VPS-2`, `Elite`, `Comfort`, `Essential`, `Starter`), and datacenter zone (`GRA`, `SBG`, `BHS`, `WAW`, `FRA`, `LON`, `SGP`, `SYD`).
- **Resource Allocation**: vCore count, RAM capacity (GB), and NVMe/SSD disk allocation.
- **Network & Lifecycle Info**: Primary IPv4 and IPv6 addresses (`/vps/{serviceName}/ips`), current operational state (`running`, `stopped`, `rebooting`, `installing`, `maintenance`), creation date, expiration date, and auto-renewal status.
- **One-Click Reboot**: Trigger an immediate hypervisor-level reboot via `POST /vps/{serviceName}/reboot` with confirmation.

## Public VPS Datacenter Stock Monitor

The standalone **VPS Monitor** page (`/vps-monitor`, with no tabs) lets you track availability across OVHcloud's public VPS catalog (`/order/catalog/public/vps` and datacenter availability endpoints):

- Inspect which datacenters currently have stock (`available` vs `out-of-stock`) for each VPS plan code.
- Create recurring stock subscriptions (persisted in `/data/nexus.db` · `vps_subscriptions`, see [Data Persistence & Backup](/configuration/data-persistence/)) so OVH Nexus polls your selected VPS plan codes in the background and dispatches notifications via the [Notification Center](/features/notification-center/) as soon as target zones restock.

## Related Guides

- Configure regional API keys for purchased VPS control in [OVHcloud API Credentials](/configuration/ovh-api-credentials/).
- Manage VPS fleets across multiple regions in [Multi-Account Management](/configuration/multi-account/).
- Set up Telegram or SMTP restock alerts in [Multi-Channel Notification Center](/features/notification-center/).
- Review `sudo`-tier 2FA protection for VPS reboots in [Security Best Practices](/operations/security/).
- Monitor VPS expiration countdowns in [Services Expiration & Renewal Matrix](/features/renewals/).
