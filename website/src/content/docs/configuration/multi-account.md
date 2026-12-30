---
title: Multi-Account Management
description: Manage multiple OVHcloud accounts across Europe, Canada/APAC, and US regions in one console.
---

OVH Nexus supports registering and switching between multiple OVHcloud accounts (`ovh-eu`, `ovh-ca`, `ovh-us`) without restarting the container or running separate instances.

## How Multi-Account Isolation Works

- **Persistent Account Registry (`/data/nexus.db` · `ovh_accounts`)**: Stores each account's display label, endpoint (`ovh-eu`, `ovh-ca`, `ovh-us`), subsidiary zone (`IE`, `FR`, `CA`, `SG`, `AU`, `US`, etc.), and `AES-256-GCM` encrypted [OVHcloud API credentials](/configuration/ovh-api-credentials/) inside the `0600` SQLite WAL database (see [Data Persistence & Backup](/configuration/data-persistence/)).
- **Request-Scoped Account Selection (`X-OVH-Account` Header)**: When you switch the active account from the **sidebar footer selector** or the **OVH API Accounts (`/api-accounts`)** page, the frontend attaches `X-OVH-Account: <account-id>` to API requests so fleet queries, OS installations, and manual orders run against the selected account.
- **Per-Account Server Cache Isolation**: Dedicated server lists, hardware specifications, and catalog lookups are cached per account ID so switching between accounts never leaks or mixes server lists across accounts.

## Adding & Switching Accounts

:::caution[Mandatory 2FA & Strict Step-Up Verification]
Adding, editing, or deleting OVHcloud API accounts requires **Two-Factor Authentication (2FA)** to be enabled in **System & Security (`/settings`) → Two-Factor Authentication** (otherwise mutations fail with `403 TOTP_SETUP_REQUIRED`). Each account creation, credential update, or deletion is classified as a `strict`-tier action and requires a fresh 6-digit TOTP code (or recovery code). See [Security Best Practices](/operations/security/) for the full 2FA tier model.
:::

1. Open **OVH API Accounts** (`/api-accounts`) in the sidebar.
2. In the credentials form, provide:
   - **Account Alias** (optional, e.g., `EU Production (IE)`, `CA APAC (SG)`, `US Hillsboro`—defaults to your OVH email or `customerCode`).
   - **App Key**, **App Secret**, and **Consumer Key**.
   - **Endpoint**: `ovh-eu`, `ovh-ca`, or `ovh-us`.
   - **Zone / Subsidiary**: auto-detected from `/me` (`ovhSubsidiary`, including APAC `SG` and `AU`) when left untouched, or choose explicitly from the selector.
3. Click **Save Account** and complete the `strict` 6-digit TOTP verification prompt. OVH Nexus validates the credentials against `/me` and automatically populates your `customerCode` / `nichandle`, email alias, and subsidiary code (`ovhSubsidiary`).
4. Set any account as the **Default Account**—background tasks that do not specify an explicit account ID will use the default account.

## Subsidiary (`zone`) and Pricing Currency

Each OVHcloud account belongs to an `ovhSubsidiary` (stored as `zone`, such as `FR`, `IE`, `DE`, `GB`, `CA`, `SG`, `AU`, `US`). OVH Nexus uses this subsidiary code when:

- Creating shopping carts (`/order/cart`) for automated or manual server purchases.
- Fetching exact configuration-level monthly pricing from `/order/catalog/public/eco` and `/order/catalog/public/baremetal` in your account's native currency (`€`, `$`, `£`, `A$`, `S$`).

## Related Guides

- Generate regional App Key, App Secret, and Consumer Key credentials in [OVHcloud API Credentials](/configuration/ovh-api-credentials/).
- Learn how encrypted credentials are stored and backed up in [Data Persistence & Backup](/configuration/data-persistence/).
- Review `strict`-tier 2FA requirements for account changes in [Security Best Practices](/operations/security/).
- Track expiration dates across all registered accounts in [Services Expiration & Renewal Matrix](/features/renewals/).
