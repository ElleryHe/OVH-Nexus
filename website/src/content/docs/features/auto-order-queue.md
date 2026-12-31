---
title: Automated Procurement & Stock Monitor
description: Configure automated bare-metal server ordering tasks and configuration-level stock monitoring.
---

OVH Nexus provides two complementary engines for automated bare-metal procurement when high-demand OVHcloud servers (such as `KS-LE`, `KS-A`, or Flash Sale models) restock for only a few seconds:

1. **Purchase Queue (`/queue`)**: Polls for a target `planCode` across one or more preferred datacenters, optional addon codes, billing commitment mode (`pricingMode` & `duration`), and optional custom coupon code (`coupon`), recording each task's origin (`source: "manual" | "stock-monitor" | "mcp"`). Placing automated orders via `/queue` requires TOTP 2FA and configured [OVHcloud API Credentials](/configuration/ovh-api-credentials/).
2. **Multi-Target Configuration & Stock Monitor (`/monitor`, `/availability`, `/servers`)**: Works **without OVHcloud API keys or 2FA for notify-only subscriptions** under WebUI session auth, while enabling `autoOrder: true` still requires TOTP 2FA and API credentials. Each stock subscription manages one or more independent **Configuration Targets (`targets[]`)** via the **Quick Monitor (`QuickMonitorDialog`)** modal:
   - **Monitor Status Bar & Start/Stop Engine Toggle**: The top of `/monitor` displays a live **Monitor Status** bar (`Running` / `Stopped` badge) with a **Start Monitor / Stop Monitor** engine control button (`POST /api/monitor/start`, `POST /api/monitor/stop`) and automatic 30-second status polling.
   - **Unified `AvailabilityBadge` SLA Tier Pills**: Watched datacenters on `/monitor` render the same 8-tier delivery SLA pills (`AvailabilityBadge`: `1H-High`, `1H-Low`, `24H`, `72H`, `240H`, `480H`, `Out`, `—`) used in `/availability`.
   - **Notify-Only vs. Auto-Order Binding**: A notify-only target can watch `Any Configuration` (`configKey: ""`) with zero API keys, whereas enabling **`autoOrder: true` strictly requires selecting a specific hardware configuration (`configKey` + addon `options`)** (`400 CONFIG_REQUIRED_FOR_AUTO_ORDER`) plus TOTP 2FA and OVHcloud API credentials. Automated stock-monitor procurement never blindly falls back to the first available configuration.
   - **Multi-Period Commitment Billing Modes (`pricingMode` & `duration`)**: Both manual/queue orders and auto-order targets support monthly no-commitment (`default` / `P1M`), 12-month upfront annual (`upfront12` / `P12M`), 24-month upfront (`upfront24` / `P24M`), and degressive commitments (`degressivity12` / `degressivity24`). Switching billing modes in the UI updates the period total, discounted monthly-equivalent price, and setup fee (`€0.00` free setup on `upfront12`/`upfront24`) in real time.
   - **Per-Target Quantity & Ex-VAT Monthly-Equivalent Price Cap (`maxMonthlyPrice`)**: Each auto-order target defines its order `quantity` (default `1`) and an ex-VAT **Max Monthly Price (`maxMonthlyPrice`)** cap (automatically pre-filled from the selected billing mode's discounted monthly-equivalent ex-VAT price `monthlyEquivalentPrice` and editable by the user; one-time setup fees are displayed separately and excluded from the monthly cap).
   - **Custom Coupon / Voucher Code (`coupon`) with Fail-Fast Protection (`INVALID_COUPON`)**: You can attach an optional `coupon` code to any direct order, queue task, or stock-monitor target. If OVHcloud rejects the coupon during cart creation, checkout is aborted immediately (`400 INVALID_COUPON`) so an order never proceeds at full price when a voucher is invalid or expired.
   - **Safe Legacy Migration (`needsConfigSelection`)**: Legacy subscriptions created without an explicit configuration are automatically migrated to a notify-only `Any Configuration` target; if a legacy subscription had `autoOrder` enabled, auto-ordering is safely paused (`needsConfigSelection: true`) with an amber warning banner on `/monitor` until you select a specific configuration and price cap.

## Purchase Queue Console (`/queue`)

The redesigned `/queue` console keeps active procurement tasks above the fold for fast operational triage:

- **Clickable Status KPI Filter Strip**: Filter tasks in one click across `All`, `Running`, `Pending`, `Paused`, `Completed`, and `Failed` pills with live per-status counts (clicking an active filter pill resets to `All`).
- **3-Tier Task Progress Cards**:
  - **Tier 1 (Header & Actions)**: Model name, `planCode` SKU badge, semantic status pill, a red **failure count badge** when `failures > 0`, account & subsidiary zone badges, and one-click pause/resume/start, edit, and remove controls.
  - **Tier 2 (Progress & Live Retry Countdown)**: Purchased progress bar (`purchased / quantity` with percentage) paired with a **1-second live retry countdown** for running tasks.
  - **Tier 3 (Secondary Metadata)**: Compact badges for CPU specs, origin (`stock-monitor` with deep link to `/monitor`, or `mcp`), datacenter priority order, billing mode, `coupon`, `auto_pay` safety mode, EU 14-day withdrawal setting, and hardware `options`.
- **Slide-Over Creation & Edit Drawer**: Clicking **Add Task** or editing an existing item opens a right-hand slide-over drawer—dismissible via the `Escape` key, close button, or backdrop click—without pushing the queue list down the page.

## How the Procurement Flow Works

When the background goroutine worker detects that your target server configuration and datacenter report available stock (`1H-low`, `1H-high`, `24H`, `72H`, `240H`, `480H`, or `available`—anything other than `unavailable` or `unknown`):

1. **Create Cart**: Calls `POST /order/cart` with your account's `ovhSubsidiary` (`zone`, e.g., `IE`, `FR`, `CA`, `US`, see [Multi-Account Management](/configuration/multi-account/)) and assigns the cart to your authenticated account (`POST /order/cart/{cartId}/assign`, requires [OVHcloud API Credentials](/configuration/ovh-api-credentials/)).
2. **Add Server Plan & Commitment Mode**: Calls `POST /order/cart/{cartId}/eco` (or `/baremetal`) with `planCode`, the target's `pricingMode` (`default`, `upfront12`, `upfront24`, etc.), `duration` (`P1M`, `P12M`/`P1Y`, `P24M`/`P2Y`), and configured `quantity` (default `1`).
3. **Configure Datacenter & Hardware Addons**:
   - Sets the target `datacenter` configuration item on the cart item.
   - Attaches the exact `memory`, `storage`, `system-storage`, and bandwidth addon `options` bound to the target configuration using a matching `pricingMode` and `duration`.
4. **Apply & Enforce Custom Coupon (`coupon`)**:
   - If a non-empty `coupon` is configured, calls `POST /order/cart/{cartId}/coupons` with `{"coupon": coupon}`.
   - If OVHcloud rejects the coupon, OVH Nexus immediately deletes the temporary cart, logs a `WARNING`, dispatches an `order.failed` notification, and aborts with `400 INVALID_COUPON`—never falling back to full-price checkout.
5. **Verify Live Ex-VAT Monthly-Equivalent Quote (`maxMonthlyPrice`)**:
   - Inspects the live OVHcloud cart summary (`GET /order/cart/{cartId}/summary`), extracts the discounted recurring period fee ex-VAT, and divides by the commitment interval (`12` for `upfront12`, `24` for `upfront24`, `1` for monthly) to obtain `liveMonthlyExVAT`.
   - Compares `liveMonthlyExVAT` against the target's `maxMonthlyPrice` (if `> 0`). If the live monthly-equivalent price exceeds `maxMonthlyPrice`, checkout is aborted (`PRICE_ABOVE_LIMIT`), a `WARNING` log is recorded, and an `order.failed` alert is dispatched.
6. **Checkout / Generate Order**: Calls `POST /order/cart/{cartId}/checkout` with `auto_pay=false` and `waive_retractation_period=false` by default (preserving the EU 14-day statutory right of withdrawal and generating an unpaid order + payment link safely unless explicitly opted in with [2FA Sudo verification](/operations/security/)).
7. **Dispatch Notification**: Emits `order.success` (with the Order ID, configuration details, price, and direct OVH payment URL) or `order.failed` through the [Notification Center](/features/notification-center/).

## Creating a Task or Configuration Target in One Click

From either **Servers Catalog (`/servers`)** or [Live Availability Matrix](/features/availability-matrix/) (`/availability`):

1. Select the desired model and specific hardware configuration (`memory` + `storage`) from the inline row dropdown or the **Server Configuration & Ordering Modal**.
2. Click **Add to Queue** or **Quick Monitor**.
3. Choose your preferred billing period (`default` monthly, `upfront12` 12-month upfront, or `upfront24` 24-month upfront), optionally enter a **Coupon Code (`coupon`)**, and—if enabling **Auto-Order**—confirm the specific configuration, `quantity`, and ex-VAT **Max Monthly Price (`maxMonthlyPrice`)**.
4. Once an order succeeds, the task automatically marks itself completed and records the order in [History & Orders](/features/orders-delivery/) (`/history`).

## Related Guides

- Configure `/order/*` API permissions in [OVHcloud API Credentials](/configuration/ovh-api-credentials/).
- Target specific regional subsidiaries in [Multi-Account Management](/configuration/multi-account/).
- Review `auto_pay` defaults and 2FA Sudo rules in [Security Best Practices](/operations/security/).
- Receive instant payment links via [Multi-Channel Notification Center](/features/notification-center/).
- Track delivery progress after checkout in [Orders & Live Delivery Pipeline](/features/orders-delivery/).
