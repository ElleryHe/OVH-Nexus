---
title: OVHcloud API Credentials
description: How to create OVHcloud App Key, App Secret, and Consumer Key across Europe, Canada, and US endpoints.
---

While public features ([Live Availability Matrix](/features/availability-matrix/) and [Public SKU Change Watcher](/features/sku-watcher/)) work without any OVHcloud credentials, managing purchased servers, viewing orders, or placing automated purchases requires an OVHcloud API key pair (`App Key`, `App Secret`, and `Consumer Key`).

## 1. Open the Regional Token Generator

Select the token creation page corresponding to the OVHcloud region where your account is registered:

| Region | Endpoint ID | Token Creation URL |
| :--- | :--- | :--- |
| **Europe** | `ovh-eu` | `https://eu.api.ovh.com/createToken/` |
| **Canada / Asia-Pacific** | `ovh-ca` | `https://ca.api.ovh.com/createToken/` |
| **United States** | `ovh-us` | `https://api.us.ovhcloud.com/createToken/` |

## 2. Fill Out the Token Form

1. **Account ID / NIC-handle or Email** & **Password**: Sign in with your OVHcloud account credentials (and 2FA if enabled).
2. **Script Name**: `OVH Nexus`
3. **Script Description**: `Self-hosted OVH Nexus control and procurement console`
4. **Validity**: Choose `Unlimited` (recommended for unattended stock monitoring and renewal tracking) or `30 days`.
5. **Rights**: Add the HTTP methods and path patterns required for your use case (see below).

## 3. Recommended Permission Rules

### Option A: Full Console Functionality (Simplest)

If you use OVH Nexus for both automated server ordering and full fleet operations (OS reinstall, SSH keys, IP firewall, VPS reboot), add these four rules:

| Method | Path Pattern |
| :--- | :--- |
| `GET` | `/*` |
| `POST` | `/*` |
| `PUT` | `/*` |
| `DELETE` | `/*` |

### Option B: Scoped Least-Privilege Rules

If you prefer to restrict the token strictly to the API namespaces used by OVH Nexus:

| Feature Group | Methods | Path Patterns |
| :--- | :--- | :--- |
| **Account, Orders & SSH Keys** | `GET`, `POST`, `PUT`, `DELETE` | `/me`, `/me/*` |
| **Shopping Cart & Auto-Ordering** | `GET`, `POST`, `PUT`, `DELETE` | `/order/*` |
| **Dedicated Server Control & IPMI** | `GET`, `POST`, `PUT`, `DELETE` | `/dedicated/server`, `/dedicated/server/*` |
| **OS Installation Templates** | `GET` | `/dedicated/installationTemplate`, `/dedicated/installationTemplate/*` |
| **VPS Fleet Control** | `GET`, `POST` | `/vps`, `/vps/*` |
| **IP Edge Firewall & Anti-DDoS** | `GET`, `POST`, `PUT`, `DELETE` | `/ip`, `/ip/*` |

## 4. Add Credentials in OVH Nexus

:::caution[Prerequisite: Enable TOTP 2FA First]
Saving, updating, or deleting OVHcloud API credentials is protected by the `strict` 2FA gatekeeper. Before clicking **Save**, ensure **Two-Factor Authentication (2FA)** is enabled in **System & Security (`/settings`) → Two-Factor Authentication**—otherwise the request will fail with `403 TOTP_SETUP_REQUIRED`. Every credential save triggers a **strict 6-digit TOTP step-up prompt** requiring a fresh authenticator code (or recovery code). See [Security Best Practices](/operations/security/) for details.
:::

1. Log in to your OVH Nexus WebUI and ensure TOTP 2FA is enabled in **System & Security (`/settings`) → Two-Factor Authentication**.
2. Open **OVH API Accounts** (`/api-accounts`) in the sidebar.
3. Enter your **App Key**, **App Secret**, and **Consumer Key**, select the matching **Endpoint** (`ovh-eu`, `ovh-ca`, or `ovh-us`), and optionally adjust the **Zone / Subsidiary** (e.g., `IE`, `FR`, `DE`, `CA`, `SG`, `AU`, `US`)—if left unchanged, OVH Nexus automatically detects your billing subsidiary (`ovhSubsidiary`) from `/me`.
4. Click **Save Account** and enter a fresh 6-digit TOTP (or recovery) code in the strict step-up prompt. OVH Nexus queries `/me` to verify connectivity and automatically resolves your `customerCode` / `nichandle`, default alias, and billing subsidiary.

## Next Steps

- Register and switch between multiple regional accounts in [Multi-Account Management](/configuration/multi-account/).
- Review 2FA verification tiers and at-rest vault encryption in [Security Best Practices](/operations/security/).
- Manage your bare-metal infrastructure in [Dedicated Server Fleet Control](/features/dedicated-servers/).
- Set up automated restock ordering in [Automated Procurement & Stock Monitor](/features/auto-order-queue/).
