# Changelog

All notable changes to **OVH Nexus** are documented in this file following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

📚 **Tri-Lingual Online Changelog**:
- **English**: <a href="https://ovh-nexus.ellery.me/about/changelog/" target="_blank" rel="noopener noreferrer">https://ovh-nexus.ellery.me/about/changelog/</a>
- **Français**: <a href="https://ovh-nexus.ellery.me/fr/about/changelog/" target="_blank" rel="noopener noreferrer">https://ovh-nexus.ellery.me/fr/about/changelog/</a>
- **简体中文**: <a href="https://ovh-nexus.ellery.me/zh-cn/about/changelog/" target="_blank" rel="noopener noreferrer">https://ovh-nexus.ellery.me/zh-cn/about/changelog/</a>

---

## [1.4.5] - 2026-12-31

### Fixed & Improved
- **Light-Mode Queue Drawer & WCAG AA Contrast Calibration**:
  - Replaced hardcoded `text-white` datacenter selector classes in the `/queue` task creation drawer with theme-aware semantic tokens so all 16 datacenter cards remain crisp in both Light and Dark themes.
  - Calibrated light-mode `--ovh-muted` (`#475569`) / `--muted-foreground`, upgraded light-mode filter count pills (`bg-cyber-surface/90 border-current/20`), and darkened `Announced` badge/notice text (`text-amber-800`) to meet WCAG 2.1 AA (`>= 4.5:1`) across `/availability`, `/queue`, and `/monitor`.
- **Mobile Ergonomics, 40px Touch Targets & Compact Monitor Layout (#73, #74, #75)**:
  - Wrapped `/availability` lifecycle filter tabs onto multiple rows on `390px` mobile screens so `Announced`, `Presale`, and `New` tabs are never clipped off-screen (#73).
  - Suppressed `APINotice` on `/monitor` and flattened its status card into a single compact control bar with inline KPI chips so subscriptions appear immediately above the fold (#74).
  - Stacked mobile datacenter selector tiles in `QuickMonitorDialog` onto two rows with compact 8-tier `availabilityTiers` badges and `inline-block` `DCLabel` rendering (#75).
  - Added `.cyber-action-btn` and `.cyber-icon-btn` (`40×40px` mobile touch floor) across `/queue`, `/monitor`, `/availability`, and `APINotice` with `8px` spacing and visual separation before destructive delete controls.
- **Unified Secondary Status Badges**:
  - Aligned `/availability`'s `1H` instant-stock header pill to Emerald and upgraded `/monitor` stock change history to render `oldStatus → status` transitions via `AvailabilityBadge` with neutral Slate/Zinc out-of-stock indicators.

### Documentation
- **OVHcloud Least-Privilege Token Rights & Account Management Routes (#71, #72, #76)**:
  - Added missing `PUT /me/*` and `DELETE /dedicated/server/*` methods to Option B least-privilege permission tables across English, French, and Simplified Chinese credential guides (#71).
  - Aligned 18 tri-lingual feature guides and FAQ entries with actual `/account-management` tabs (`ssh`, `orders`, `services`, `vps`), `/notifications` SKU rule configuration, and the sidebar footer account switcher (#72).
  - Updated tri-lingual quick-start, availability matrix, and auto-order queue guides for zero-key `/monitor` controls, 8-tier SLA badges, collapsible SKU timeline, and redesigned queue controls (#76), and pointed Starlight `editLink` to `develop`.

### Security, Dependencies & CI Automation
- **Zero-Vulnerability Dependency Overrides**:
  - Upgraded transitive `minimatch` override in root `package.json` (`^11.0.25` → `11.0.31`, resolving `GHSA-p9q2-3w37-w9wr`) and added transitive `ws >= 8.23.4` override in `website/package.json` (resolving `GHSA-rx28-c24h-x234`, `GHSA-w7p6-25gg-jppr`, `GHSA-8862-65x6-997w`, `GHSA-25qv-j4h4-x525`), keeping both root and docs `npm audit` at zero vulnerabilities.
- **Reusable Branch Sync & Main PR Guard Workflows**:
  - Added `.github/workflows/sync-main-to-develop.yml` to automatically back-merge `main` into `develop` after Squash releases using a scoped GitHub App token (`permission-contents: write`, intelligent `[skip ci]` on zero-diff alignments).
  - Added no-checkout `.github/workflows/main-pr-guard.yml` restricting `main` PRs strictly to `develop` with idempotent EN/ZH contributor guidance, and updated `.github/PULL_REQUEST_TEMPLATE.md`, `CONTRIBUTING.md`, and tri-lingual contributing guides.

---

## [1.4.4] - 2026-12-30

### Added & Improved
- **Procurement & Monitoring UI Density Overhaul, Engine Controls & WCAG AA Calibration (#68)**:
  - **Live Availability Matrix (`/availability`)**: Suppressed redundant unconfigured-API banner on this public page, added inline KPI summary pills, defaulted the SKU change timeline to collapsed, and compressed desktop/mobile filter bars so live server stock cards appear above the fold at `1280×800`.
  - **Order Queue (`/queue`)**: Restructured to a queue-first layout with clickable status KPI filter chips, 3-tier progress cards (progress bar, 1-second live retry countdown, localized status badges, explicit failure counts), and a slide-over creation/edit drawer.
  - **Stock Monitor (`/monitor`)**: Added Start/Stop monitor engine toggle (`POST /api/monitor/start|stop`), decoupled public status and subscriptions from OVH API authentication, and introduced distinct operational target state badges (`Auto-Order Armed` / `Notify Only` / `Paused`).
  - **Shared 8-Tier SLA Badges, WCAG AA Contrast & Mobile Polish**: Extracted `src/lib/availabilityTiers.ts` and `AvailabilityBadge` covering all 8 delivery tiers (`1H-high`, `1H-low`, `24H`, `72H`, `240H`, `480H`, muted `Out`, `—`), separated dark-mode `--ovh-accent-solid` (`#2563EB`) from `--ovh-accent-text` (`#60A5FA`), calibrated light-mode overrides to `>= 4.5:1` WCAG AA contrast, scoped mobile `40px` touch targets, and resolved `390px` mobile and long-label clipping across `AccountManagementPage`, `ServersPage`, `QuickMonitorDialog`, `MCPGatewayPage`, and `Dashboard`.
- **APAC Billing Subsidiaries (`SG` / `AU`) & Automatic `ovhSubsidiary` Detection (#67)**:
  - Added Singapore (`SG`) and Australia (`AU`) to `ovhclient.SupportedZones()` and the **OVH API Accounts** (`/api-accounts`) subsidiary selector.
  - Extended `POST /api/accounts/resolve-info` and `POST /api/accounts` to expose and automatically apply OVH `/me` `ovhSubsidiary` when creating a new account without an explicit zone override.
- **Documentation Portal Architecture & Tri-Lingual Parity (#63, #64, #65, #66, #67)**:
  - Added hero documentation CTAs and clickable `LinkCard` guide grids on the EN, FR, and ZH-CN splash homepages, plus `Next Steps` / `Related Guides` cross-links across guide pages (#65, #66).
  - Documented the mandatory TOTP 2FA gate (`403 TOTP_SETUP_REQUIRED` / `403 TOTP_STEP_UP_REQUIRED`) across onboarding, credential, and troubleshooting guides (#64), and aligned `docker-compose.yml` & environment variable documentation (`SECRET_KEY`, `CORS_ORIGINS`, `ALLOW_PRIVATE_SMTP`) with runtime defaults (#63).
  - Added the **MCP AI Gateway** 5th capability pillar to `getting-started/introduction`, removed hardcoded `v1.3.0` labels from architecture SVGs, updated Docker tag examples to `1.4.4`, aligned WebUI labels (`OVH API Accounts`, `System & Security`, sidebar footer switcher), and restored French documentation parity (two-step MCP unpaid ordering flow, `strict`/`sudo` action lists, 14 log `source` modules, and concise French `sidebar.label` frontmatter).

### Fixed
- **Order Queue Theme Tokens**: Replaced undefined `cyber-*` utility classes in `QueuePage` with valid theme classes for consistent light/dark readability (#62).
- **Stale Availability Route References**: Updated remaining `/ovh-availability` links to `/availability` across EN, FR, and ZH-CN documentation (#67).
- **Documentation Dependabot `EOVERRIDE` Failure**: Switched direct-dependency overrides in `website/package.json` from pinned ranges to reference syntax (`"astro": "$astro"`, `"sharp": "$sharp"`) and removed the no-longer-needed `@napi-rs/wasm-runtime` override, unblocking weekly `npm_and_yarn in /website` Dependabot runs that had been failing silently since 2026-11-30.

### Dependencies
- **Backend**: Updated `golang.org/x/crypto` from `v0.61.0` to `v0.62.0` (#54).
- **WebUI & Lint Toolchain**: Updated Radix UI primitives (`alert-dialog` `1.2.6`, `progress` `1.2.5`, `slot` `1.5.4`, `tabs` `1.2.6`, `toast` `1.3.6`, `tooltip` `1.5.1`), `@tanstack/react-query` (`5.108.10`), `axios` (`1.23.0`), `lucide-react` (`1.96.0`), `vite` (`8.4.6`), and `typescript-eslint` (`8.77.0`) (#55, #57, #58, #60).
- **Documentation Portal**: Updated `wrangler` (`4.177.0`), `astro` (`7.5.3`, pulling `vite` `8.4.5`), `sharp` (`0.35.6`), and `@astrojs/starlight` (`0.43.4`) (#56, #59).

### CI & Tooling
- **Dependabot-Compatible Overrides Guard**: Added a check step to the `Security Audit` job in `.github/workflows/ci.yml` verifying that direct-dependency overrides in `package.json` and `website/package.json` always use `$<pkg>` reference syntax.
- **Design System Baseline (`DESIGN.md`)**: Documented dual-theme WebUI (`DESIGN.md`) and Starlight documentation portal (`website/DESIGN.md`) design system specifications and excluded local `.stitch/` / `.stitch.json` artifacts in `.gitignore` and `.dockerignore` (#61).

---

## [1.4.3] - 2026-12-20

### Security & Dependencies
- **Go 1.27.5 Security Patch (Source & Docker Image)**:
  - Upgraded `server/go.mod` and `Dockerfile` (`golang:1.27.5-alpine`) from Go `1.27.4` to `1.27.5`, resolving 4 reachable Go standard library vulnerabilities (`GO-2026-7052` in `net/http/httputil`, `GO-2026-7051` and `GO-2026-7049` in `net/http`, and `GO-2026-7038` in `encoding/json`) and returning `govulncheck` to zero.
- **Documentation Portal Astro 7.5.2 & Vite Security Patch**:
  - Upgraded `astro` from `^7.4.7` to `^7.5.2` in `website/package.json` (lifting transitive `vite` from `8.3.6` to `8.4.4`) and pinned scoped `@napi-rs/wasm-runtime` `@emnapi/core`/`@emnapi/runtime` overrides (`2.0.0-beta.3`), resolving the critical Vite dev-server RCE advisory (`GHSA-p4f5-76q4-ffq7`) while keeping `astro check` and `npm audit` clean.
- **Routine Dependency Updates**:
  - Backend: updated `golang.org/x/crypto` (`v0.59.0` → `v0.61.0`) and `golang.org/x/sys` (`v0.50.0` → `v0.51.0`) (#46, #48).
  - WebUI & Lint Toolchain: updated Radix UI primitives (`alert-dialog` `1.2.5`, `progress` `1.2.4`, `slot` `1.5.3`, `tabs` `1.2.5`, `toast` `1.3.5`, `tooltip` `1.5.0`), `@tanstack/react-query` (`5.108.7`), `lucide-react` (`1.94.0`), `react-router-dom` (`7.18.8`), `@types/node` (`22.20.8`), `postcss` (`8.5.35`), `typescript-eslint` (`8.75.0`), and `vite` (`8.4.4`) (#47, #49, #52).
  - Documentation Portal: updated `@astrojs/starlight` (`0.43.3`) and `wrangler` (`4.173.1`) (#50).

### CI & Security Automation
- **Blocking Security Audit Job & Weekly Schedule**:
  - Added a dedicated parallel **`Security Audit`** (`security-audit`) job to `.github/workflows/ci.yml` executing `npm audit --audit-level=high` for both root and `website/` plus `govulncheck ./...` for `server/`.
  - Added a weekly scheduled trigger (`cron: "0 2 * * 1"`, Mondays at 02:00 UTC) so newly disclosed npm or Go advisories surface automatically even when no PRs are open.
  - Switched `actions/setup-go` to `go-version-file: server/go.mod` so CI, local builds, and `Dockerfile` stay locked to the same Go patch release.

---

## [1.4.2] - 2026-12-10

### Security & Dependencies
- **Backend & WebUI Routine Updates**:
  - Updated `modernc.org/sqlite` from `v1.63.0` to `v1.64.0` (#43).
  - Updated WebUI dependencies (`axios` `1.22.0`, `lucide-react` `1.87.0`, `autoprefixer` `10.7.1`, `vite` `8.4.1`) (#44).
- **Documentation Portal Dependency Security**:
  - Added `css-select` (`>=7.0.0`) and `css-what` (`>=8.1.0`) overrides in `website/package.json` to resolve transitive `css-what` moderate advisories (`GHSA-4x64-245j-54h4`, `GHSA-2xp8-p559-r942`, `GHSA-9j36-46c5-8qff`), keeping `npm audit` at zero vulnerabilities across both the root WebUI and documentation site.

### CI, Quality Gates & Tooling
- **Real TypeScript Type-Checking & ESLint Ratchet**:
  - Added `npm run typecheck` (`tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.node.json --noEmit`) to check both application and Vite configs instead of the project-reference no-op root `tsc --noEmit`.
  - Fixed 16 genuine ESLint errors across WebUI source files (`no-unused-expressions`, `no-empty`, `prefer-const`, and converting `require("tailwindcss-animate")` in `tailwind.config.ts` to an ESM import), excluded `website/**` and `server/**` in `eslint.config.js`, downgraded `@typescript-eslint/no-explicit-any` to `warn`, and locked `npm run lint` with `--max-warnings 193` (no-regression ratchet ahead of v1.5.0 cleanup).
  - Added a dedicated parallel **`WebUI Type Check & Lint`** (`webui-quality`) job to `.github/workflows/ci.yml` so Dependabot and PR checks catch type and lint regressions independently of `vite build` (SWC) and Go tests.
- **Documentation Type Check, RSS UX & Dependabot Toolchain Grouping**:
  - Added `@astrojs/check`, `typescript`, and `npm run check` (`astro check`) to `website/` and wired it into the `docs-build` job in `.github/workflows/ci.yml`.
  - Added a locale-aware RSS icon beside GitHub in the documentation header (opening `/rss.xml`, `/zh-cn/rss.xml`, or `/fr/rss.xml` for the active language), removed the redundant `Subscribe via RSS` callout from changelog pages, and updated RSS `<item><link>` targets to point directly to each release's GitHub Tag Release page (`https://github.com/ElleryHe/OVH-Nexus/releases/tag/v<version>`).
  - Split lint and type-check packages into dedicated Dependabot groups (`webui-lint-toolchain` and `docs-check-toolchain`) in `.github/dependabot.yml` so linter rule bumps do not block routine runtime dependency upgrades.

---

## [1.4.1] - 2026-12-07

### Security & Dependencies
- **Go Toolchain & Backend Dependencies**:
  - Upgraded `server/go.mod` minimum Go version from `1.27.1` to `1.27.4` and pinned `ENV GOTOOLCHAIN=local` in `Dockerfile`, closing 12 reachable Go standard library vulnerabilities (`net/http`, HTTP/2, `crypto/tls`, `crypto/x509`, `net/textproto`) for source and container builds (`govulncheck` clean).
  - Updated `github.com/ovh/go-ovh` to `v1.10.0` and `modernc.org/sqlite` to `v1.63.0`.
- **WebUI & Documentation Portal Dependencies**:
  - Updated WebUI minor/patch dependencies (`vite` `8.4.0`, `@tanstack/react-query` `5.108.4`, `lucide-react` `1.82.0`, `react-router-dom` `7.18.7`, `typescript-eslint` `8.74.0`, `postcss`, `autoprefixer`, etc.) and added targeted `package.json` `overrides` (`cross-spawn` `^7.1.2`, `glob` `^14.0.7`, `minimatch` `^11.0.10`), bringing root `npm audit` and all open Dependabot alerts (#36, #37, #38) to zero.
  - Updated documentation portal dependencies (`@astrojs/starlight` `^0.43.2`, `wrangler` `^4.171.0`), resolving the transitive `miniflare` / `ws` high-severity advisory (`GHSA-37g9-w4hg-h9qr`) and bringing `website/` `npm audit` to zero.
- **Auth, CSRF, Network & Runtime Hardening**:
  - Bound Cookie CSRF middleware strictly to Cookie-authenticated requests (allowing verified direct-loopback `X-API-Key` and `X-Internal-Token` calls even if a stale cookie is present) and rejected headerless (`Origin`, `Sec-Fetch-Site`, and `Referer` all absent) browser cookie mutations and auth mutations with `403 CSRF_ORIGIN_REQUIRED`.
  - Made `bumpSessionEpoch` fail closed on SQLite persistence errors and propagated updated `SessionPayload` via request context so `HandleTOTPRegenerateRecovery` no longer overwrites the newly granted 5-minute `SudoUntil` window.
  - Added outbound SMTP SSRF/DNS-rebinding protection via `net.Dialer.Control` (always hard-blocking `169.254.0.0/16` and `fe80::/10` link-local/cloud metadata ranges, blocking loopback/RFC1918/CGNAT by default with an opt-in `ALLOW_PRIVATE_SMTP=true` flag for self-hosted private mail relays).
  - Hardened `resolveServerIPv4` in dedicated server IP security endpoints with `net/netip` CIDR prefix membership matching and strict `403` rejection when a requested IP does not belong to the target server.
  - Added optional `SECRET_KEY` length (>= 16 chars) & weak-secret validation, removed default production trust for `localhost:19999` in `CORS_ORIGINS` (defaulting to strict same-origin), bounded login/2FA `slidingRateLimiter` IP buckets (`10,000` max), and synced `.env.example`.

### Changed & Optimized
- **Catalog Promotions Engine & Cache Consistency**:
  - Upgraded `BestPromoMode` to tiered scoring so recurring monthly discounts always outrank one-off setup-fee waivers, and backfilled computed savings & badges for pure voucher-only plans.
  - Synchronized `bm:` bare-metal dictionary cache invalidation whenever `/api/servers` refreshes, extended `partialOutage` protection to cover single-sided `vps` catalog failures, and added scheduled promotion `StartDate`/`EndDate` boundary checks before SHA-256 short-circuiting.
- **Procurement Validation, Zero Setup Fee Cap & Concurrency**:
  - Aligned HTTP queue/quick-order validation with MCP (`pricingMode` enum enforcement plus finite non-negative checks rejecting negative, `NaN`, and `Inf` inputs).
  - Added explicit zero setup-fee cap support (`maxSetupFee = 0` via backwards-compatible `max_setup_fee_set` column in `order_queue`, distinct from omitted/`null` unlimited caps) across HTTP and MCP `queue_add`.
  - Removed ex-VAT fallback assignment into `WithTax` in `quoteLiveCart` and converted `inflightLocks` to a reference-counted lock map with automatic key eviction.
  - Added `±20%` jitter and `Retry-After` header parsing to `ovhclient.CallWithRetry`, normalized SQLite `file:` URI construction with `filepath.Abs`, moved SKU fast-recheck state onto `monitor.Service` to avoid global map retention, and wired `sync.WaitGroup` worker draining into server shutdown.
- **MCP Privacy Shield & Protocol Guardrails**:
  - Added token-boundary checks on forward alias replacement (`ScrubText`) and fixed compressed IPv6 boundary matching (`::1`, `fe80::`, `2001:db8::/32`) without touching wall-clock timestamps.
  - Added a `60s` per-request timeout context and a 20-item JSON-RPC 2.0 batch length ceiling on `/api/mcp`.
- **WebUI & Documentation Portal Polish**:
  - Switched browser catalog dictionary 12-hour TTL calculation to client-local `fetchedAt`, included the active account ID in `OrderPromoDebugPanel`'s `probeKey`, and wired `promotions` into `QuickMonitorDialog` on `MonitorPage` and `OVHAvailabilityPage`.
  - Registered the 21st MCP tool (`catalog_promotions`) in `MCPGatewayPage`, added async clipboard error handling, and extracted all remaining hardcoded strings on `MCPGatewayPage` into the tri-lingual (`en` / `zh-CN` / `fr`) locale dictionaries.
  - Injected homepage-only Schema.org `WebSite` (`name: "OVH Nexus"`, `alternateName: ["OVH-Nexus", "OVHNexus"]`) and `SoftwareApplication` JSON-LD across `/`, `/zh-cn/`, and `/fr/`, and refined locale homepage `<title>`, `og:title`, and `og:type="website"` for Google Site Name recognition.

---

## [1.4.0] - 2026-11-19

### Added
- **Live OVH Promotions Radar, Collapsible Top Banner & Dual-Level Promo Debug (`/servers`, `GET /api/catalog/promotions`)**:
  - Added `GET /api/catalog/promotions` aggregating active OVHcloud catalog promotion campaigns (`promoCode`, `context`, `autoApplied`, `capacities`, `supportedModes`, `durationMonths`, `minimumDurationMonths`, `startDate`/`endDate`, `remainingHours`, `maxSavingsAmount`, in-stock counts, and per-plan mode eligibility).
  - Fixed dual-channel promotion parsing so plans carrying both recurring and setup-fee discounts (such as `26game01-v4` with `BF26_OVH_GAME_15OFF` + `BF26_OVH_GAME_15OFF_SETUP`) preserve both `renewPromo` and `setupPromo` details simultaneously.
  - Added a collapsible **Live OVH Promotions Radar Banner** (`CatalogPromoBanner`) at the top of `/servers` with campaign chips, one-click plan filtering, expiration countdowns, per-campaign-batch collapse persistence, and a **Global Promo Rules & Debug Inspector** modal clearly explaining automatic catalog promotions (`context="standard"`) vs manual cart voucher codes.
  - Added a per-server **Promo Hit & Pricing Debug** panel (`OrderPromoDebugPanel`) inside the Configuration & Ordering Modal with line-by-line base plan vs hardware upgrade addon pricing math, missed-mode switch alerts (e.g., warning when `upfront24` misses a `default`/`upfront12` campaign), **Smart Auto-Promo Coupon Guard** (preventing accidental submission of `autoApplied` campaign IDs to `/coupons`), and one-click **Verify in Cart** live ephemeral cart probing via `POST /api/servers/{planCode}/price`.
- **MCP Promotion Intelligence & Commitment/Coupon Procurement Loop (`21 Tools`)**:
  - Added L1 read-only MCP tool **`catalog_promotions`** (works without an OVH API key, bringing L1 to **12 tools** and total MCP tools to **21**), returning structured campaigns, per-plan savings, `autoAppliedCodes`, `supportedPromoModes`/`missedPromoModes`, and actionable `agentGuidance`.
  - Upgraded L2 **`order_quote`** (carried through **`order_create_unpaid`**) and **`queue_add`** to support optional `pricing_mode` (`default`, `upfront12`, `upfront24`), `coupon`, and `max_monthly_price` parameters while strictly keeping `auto_pay=false` and `quantity=1` hardcoded.

### Changed & Optimized
- **99% Disk Cache Reduction & ~85%+ Container Memory Footprint Overhaul**:
  - Eliminated write-only in-memory raw JSON tree leaks (`Service.rawCatalogs` and unused `Service.vpsCache` / `vps_*.json`) that previously pinned hundreds of MB of untyped `map[string]any` allocations on the Go heap.
  - Replaced untyped `map[string]any` catalog decoding with sequential streaming `json.NewDecoder` into minimal strongly-typed Go structs, raising the decompressed public catalog ceiling from `32 MiB` to `128 MiB` and extending public catalog HTTP timeout to `60s`.
  - Added canonical **Gzip-stream SHA-256 short-circuiting** plus partial-outage protection on 120-second `SKUWatcher` refreshes: unchanged upstream catalogs now execute **zero JSON decoding, zero dictionary rebuilds, and zero disk writes**.
  - Deduplicated `CatalogDictionary` via lightweight `PlanAliases` (eliminating 5x full-struct value copies), filtered out non-hardware software/OS license addon families (`application-license`, `distribution-license`), and served a wire-slimmed projection on `GET /api/catalog/dictionary` shrinking the response from **56 MB to ~0.5 MB** (restoring browser `localStorage` caching under `ovh_nexus_catalog_dict_v4`).
  - Migrated disk caches to streaming atomic `.json.gz` (`catalog_dict_v4_*.json.gz` & `servers_v4_*.json.gz`), shrinking `/data/cache/` from **~95 MB to < 1 MB** with automatic startup pruning of legacy `v1`/`v2`/`v3`/`vps_*.json` files.
  - Configured default `GOMEMLIMIT=256MiB` and `GOGC=50` across both `Dockerfile` and `main.go` (overridable via environment variables), paired with throttled asynchronous `debug.FreeOSMemory()` after cold catalog rebuilds.

### Security & Reliability Hardening
- **Catalog Concurrency, Disk Atomicity & Promo Rule Accuracy**:
  - Eliminated in-place `UpdatedAt` pointer mutation on SHA-256 cache short-circuits via immutable shallow copies; persisted upstream SHA-256 digests into `.json.gz` disk caches so cold restarts immediately restore short-circuiting and partial-outage protection across both `GetBaremetalDictionary` and `buildServerPlans`.
  - Isolated bare-metal dictionary caching (`bm:` / `catalog_bmdict_v4_*.json.gz`) from full catalog dictionaries (`catalog_dict_v4_*.json.gz`) so bare-metal refreshes never overwrite VPS plans or aliases; switched `writeGzipJSONFile` to unique `os.CreateTemp` temp files to prevent concurrent truncation.
  - Hardened public catalog streaming with explicit `ErrResponseTooLarge` size limits, gzip CRC32 trailer verification, subsidiary zone whitelisting, and deterministic alias/case-insensitive plan resolution.
  - Filtered expired, not-yet-started, and exhausted-quantity promotions; separated `voucher` promotions (`voucherPromos`) from automatic `standard` discounts; fixed commitment-only promotions reporting non-zero `monthlySavings` and `bestPromoMode`; normalized recurring campaign `maxSavingsAmount` to monthly equivalents.
- **Procurement & MCP Price Guardrails, In-Flight Locking & Auto-Promo Stripping**:
  - Added strict quote-to-checkout price re-verification in MCP (`order_quote` → `order_create_unpaid`): both quoted ex-VAT monthly price and setup fee are re-checked on the live cart before checkout, aborting with `PRICE_CHANGED_SINCE_QUOTE` on any price increase above `+€0.01`.
  - Added `max_setup_fee` support (with SQLite incremental `max_setup_fee` column migration), rejected non-positive (`<= 0`) explicit price caps and invalid `pricing_mode` values in MCP `queue_add` / `order_quote`, and cached the standalone fallback catalog service as a lazy singleton.
  - Added per-configuration in-flight locking (`accountID + planCode + options/mode/coupon` fingerprint) across QuickOrder, queue workers, and `CreateUnpaidOrder` with `"any"` datacenter wildcard duplicate detection; distinguished transient `429`/`5xx` coupon errors (retry with backoff) from permanent `4xx` coupon rejections (`INVALID_COUPON`).
  - Added automatic frontend + backend stripping of auto-applied catalog campaign IDs (`context="standard"`) across QuickOrder, Queue, QuickMonitor, and MCP tools with `WARNING` audit logs and toast hints.
- **Session Revocation, SSE Lifecycle, Container & HTTP Security Boundaries**:
  - Added monotonic `session_epoch` persistence (`kv_settings`) and `API_SECRET_KEY` HMAC fingerprint (`keyFp`) verification on `ovh_session` cookies: authenticated logout, 2FA activation/disable, recovery code regeneration, and `API_SECRET_KEY` rotation immediately revoke sessions across devices.
  - Hardened SSE log streaming (`GET /api/logs/stream`) with per-frame `10s` `ResponseController.SetWriteDeadline`, a concurrent subscriber cap (`32`, returning `503`), clean shutdown channel closure, and URL-encoded secret redaction.
  - Hardened CORS (`*` never reflects `Origin` or emits `Access-Control-Allow-Credentials`), enforced `Origin`/`Sec-Fetch-Site`/`Referer` CSRF validation unconditionally for cookie-authenticated mutations (exempting only `/api/mcp` and non-cookie programmatic calls), enforced `Content-Type`-agnostic JSON body inspection for body-sensitive 2FA tier gates, emitted `Strict-Transport-Security` when `COOKIE_SECURE=true`, removed side-effectful `GET /api/servers/{planCode}/price`, added per-endpoint/zone 30s manual refresh throttling, sanitized `/api/cache/info` storage labels, switched container entrypoint to symlink-safe `chown -RP`, encoded SQLite PRAGMAs into the URI DSN, and updated the Dockerfile Go builder to `golang:1.27.4-alpine`.
  - Hardened WebUI live cart probes (`OrderPromoDebugPanel`) with `AbortController` + monotonic sequence guards, added 12h expiration to in-memory browser catalog dictionary caching, switched banner expiration countdowns to live 1-minute recalculation from `endDate`, and restricted order history external links to `https://`.

---

## [1.3.4] - 2026-11-18

### Added
- **AI Search & LLM Context Standard (`/llms.txt` & `/llms-full.txt`)**:
  - Automatically generates `dist/llms.txt` (structured [llmstxt.org](https://llmstxt.org) index with project summary, canonical URLs, and multi-locale entry points) and `dist/llms-full.txt` (single-file cleaned Markdown documentation bundle) during `astro build`, paired with `text/plain; charset=utf-8` headers and explicit `Allow: /` rules in `robots.txt` for `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-Web`, `PerplexityBot`, `Google-Extended`, and `Applebot-Extended`.
- **Automated IndexNow Submission & Non-Production Preview Domain Shield**:
  - Added static IndexNow verification key, `website/scripts/indexnow.mjs`, and `.github/workflows/docs-indexnow.yml` to automatically push updated canonical URLs to `https://api.indexnow.org/indexnow` after production deployments.
  - Added Cloudflare Worker/Pages middleware (`website/src/worker.ts` and `website/functions/_middleware.ts`), build-time preview environment detection, and historical version route isolation (`noindex, follow` + latest canonical links) so preview domains (`*.pages.dev`, `*.workers.dev`) and legacy paths never dilute search ranking weight from `https://ovh-nexus.ellery.me`.

### Fixed
- **Live Availability Matrix (`/availability`) Responsive Two-Row Layout & Light-Mode Contrast**:
  - Re-architected matrix plan rows so model titles, status/promo/generation badges (`whitespace-nowrap shrink-0`), and CPU names stay on a non-wrapping left block while configuration selectors (`sm:w-[260px] lg:w-[300px]`), setup fees, monthly prices, and Quick Monitor buttons stay aligned on the right without squeezing text vertically.
  - Widened datacenter cells (`min-w-[116px]` with `shrink-0 whitespace-nowrap` country flag + code labels) to eliminate `SBG` truncation when displaying multi-config availability counters (e.g., `1H-Low · 6 cfg`).
  - Improved Light Mode text contrast across filter tabs and status/promo badges (`text-rose-600`, `text-emerald-700`, `text-amber-700`, `text-purple-700`, `text-cyan-700`) in `/availability` and `/servers`.
- **Accurate Per-Configuration Starting Price & Promotion (`hasPromo`) Detection**:
  - Fixed a bug in `MergedPlanRow` where multi-configuration plans compared the lowest configuration's `startingPrice` against a higher configuration's `originalMonthlyPrice` or treated standard zero-installation-fee plans (`originalSetupFee === 0`) as `FREE SETUP` promotions; row-level `startingPrice` and `originalMonthlyPrice` are now strictly sourced from the same cheapest configuration.
- **Historical SKU Baseline (`baseline: true`) Preservation & Self-Healing Migration**:
  - Fixed `normalizeLoadedSKUs` in `server/internal/monitor/sku.go` so existing `Baseline: true` records are never overwritten on reload, and added an automatic startup migration that restores `Baseline: true` (and clears `ListedAt`) for pre-existing catalog SKUs that never appeared as `"added"` or `"replaced"` in `ChangesJSON`.

---

## [1.3.3] - 2026-11-17

### Added
- **Password Manager-Compatible Console Login (`ADMIN_USERNAME`)**:
  - Added the `ADMIN_USERNAME` environment variable (compatible alias `NEXUS_USERNAME`, default `Nexus`, strictly case-sensitive and verified in constant time alongside `API_SECRET_KEY`) and upgraded the WebUI login gate to a standard `<form autoComplete="on">` with `username` (`autoComplete="username"`) and `password` (`autoComplete="current-password"`) fields for seamless browser and password manager (1Password, Bitwarden, Apple Passwords) auto-fill.
- **Dedicated Server Configuration & Ordering Modal (`/servers`)**:
  - Added a dedicated **Server Configuration & Ordering Modal** in the Server Catalog for inspecting merged default and optional hardware configurations (`标配` / `Default` badge), ex-VAT monthly pricing, datacenter stock filters (**Show all inventory (including out-of-stock)** toggle), collapsible **Advanced Options** (Bandwidth / vRack), and one-click actions for **Quick Monitor**, **Add to Queue**, and **Direct Order**.
- **Pre-Order Setup / Installation Fee (`installation`) Display**:
  - Parses one-time installation fees (`capacities: ["installation"]`) and promotional setup fee waivers across all catalog plans and configurations, displaying `setupFee` and crossed-out `originalSetupFee` across the Server Catalog (`/servers`), Live Availability Matrix (`/availability`), Configuration & Ordering Modal, and Quick Monitor Dialog (`QuickMonitorDialog`).
- **Automatic Catalog Promotion (`promotions`) Detection & Filtering**:
  - Automatically parses active OVHcloud catalog `promotions` (such as Black Friday `20% OFF` recurring discounts and waived `FREE SETUP` fees), rendering promo badges (`🔥 -20%`, `🔥 FREE SETUP`), discounted prices with crossed-out `originalMonthlyPrice`, and a dedicated **🔥 Promo** filter tab with live count badges in `/servers` and `/availability`.
- **Multi-Period Commitment Billing Modes (`pricingMode` & `duration`)**:
  - Supports monthly no-commitment (`default` / `P1M`), 12-month upfront annual (`upfront12` / `P12M`), 24-month upfront (`upfront24` / `P24M`), and degressive monthly commitments (`degressivity12` / `degressivity24`) across manual ordering, stock monitor auto-order targets (`targets[]`), and the procurement queue (`/queue`).
  - Automatically updates period total, monthly-equivalent ex-VAT price (`monthlyEquivalentPrice`), and waived setup fees (`€0.00` on `upfront12`/`upfront24`) when switching billing periods, and evaluates `maxMonthlyPrice` against the live cart's discounted monthly-equivalent ex-VAT price (`periodPrice / intervalMonths`).
- **Custom Coupon / Voucher Code (`coupon`) Support with Fail-Fast Validation**:
  - Added optional `coupon` input across the Configuration & Ordering Modal, Quick Monitor Dialog, and Procurement Queue, applying the voucher via `POST /order/cart/{cartId}/coupons` before checkout and aborting immediately with `400 INVALID_COUPON` (plus cart cleanup, `WARNING` log, and `order.failed` notification) if OVHcloud rejects the code so orders never proceed at full price.

### Changed
- **3-Column Fixed-Height Modular Server Catalog Grid (`/servers`)**:
  - Redesigned the Server Catalog into a 3-column fixed-height card grid (`grid-cols-1 md:grid-cols-2 xl:grid-cols-3`) featuring a 4-tier uniform layout: 2-line model/pricing & badge header, a 2×2 modular hardware specification grid (**CPU**, **Memory**, **Storage**, **Bandwidth** with full hover tooltips), a dedicated fixed-height datacenter availability row, and a fixed bottom action bar.
- **Unified Liquid Glass "N" Brand Identity & Social Assets**:
  - Unified the brand logo, site icons (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`), and OpenGraph social preview banner (`og-image.jpg`) across the WebUI and documentation portal to the new translucent blue Liquid Glass "N" design.

---

## [1.3.2] - 2026-11-17

### Added
- **Announced Server Listing State (`listingState: "announced"`) & Sale Started Alerts**:
  - Identifies bare-metal models already published with pricing in OVHcloud public catalogs (`eco` / `baremetalServers`) prior to live availability feed activation (such as `KS-LE`, `RISE-LE`, and `SYS-LE` Limited Edition series), exposing **Announced** badges and filters in both the Live Availability Matrix (`/availability`) and Server Catalog (`/servers`).
  - Automatically emits `saleStarted: true` SKU transition records and **Sale Started** notifications when an `announced` model first enters the live datacenter availability feed.
- **SKU Version Refresh (`replaced`) Detection & Product-Line Grouped Notifications**:
  - Detects same-cycle `planCode` version refreshes within the same product line (`Name + CPU`, e.g., `24sys022 -> 24sys02-v3`) as a single `replaced` (`replacedFrom`) timeline event instead of separate add/remove entries, and groups `sku.changed` notifications by **New**, **Sale Started**, **Replaced**, and **Discontinued** sections under each product line.
  - Extended MCP `catalog_availability` and `catalog_sku_changes` tools with unified `listingState` (`listed` / `announced` / `presale`), `saleStarted`, and `replacedFrom` fields.
- **Per-Plan Configuration Endpoint (`GET /api/catalog/plans/{planCode}/configs`)**:
  - Returns merged default and live-availability configurations for any `planCode`, including `configKey` (`memory+storage`), localized specs, addon `options`, `isDefault` markers, ex-VAT `estimatedMonthlyPrice` (`basePrice` + memory/storage addon surcharges), currency, and per-datacenter stock status.
- **Multi-Target Configuration-Level Stock Monitor (`targets[]`) & Live Price Cap Guard**:
  - Upgraded stock monitor subscriptions (`StockSubscription.targets[]`) so each target independently binds a specific hardware configuration (`configKey` + addon `options`, or `Any Configuration` for notify-only rules), datacenter filter, notification switches, `autoOrder` toggle, order `quantity`, and ex-VAT `maxMonthlyPrice` protection cap.
  - Before automated checkout, live cart quotes are verified against `maxMonthlyPrice` (ex-VAT recurring monthly fee, excluding one-time setup fee), rejecting orders that exceed the configured cap (`PRICE_ABOVE_LIMIT`) with a warning log and `order.failed` notification.

### Changed
- **Compact Real-Time Availability Matrix (`/availability`)**:
  - Consolidated rows to **1 row per `planCode`** (keeping distinct regional variants such as `-sgp`, `-syd`, and `-mum` on separate rows) with an inline configuration selector switching between `All Configurations` (best stock across configurations) and any specific configuration's ex-VAT monthly price and per-datacenter availability.
- **Compact Collapsible Server Catalog Cards (`/servers`)**:
  - Redesigned the Server Catalog into a compact 3–4 column desktop grid with cards collapsed by default (showing model, CPU, 1-line default spec summary, starting monthly price, and compact datacenter pills).
  - Merged separate default and optional configuration blocks inside expanded cards into a single unified configuration selector (defaulting to in-stock configurations and datacenters with a **Show all inventory (including out-of-stock)** toggle and a collapsible **Advanced Options** section), passing the selected configuration directly into **Add to Queue** and **Quick Monitor**.
- **Faster Bare-Metal SKU Watcher & 20s Confirmation Recheck**:
  - Reduced the default SKU watcher interval from `600s` to `120s` (automatically migrating legacy `600s` default configs), isolated bare-metal SKU checks (`GetBaremetalDictionary`) from the VPS catalog, and added a dedicated ~20-second confirmation recheck when a SKU first goes missing before marking it as discontinued.
- **Safe Legacy Auto-Order Migration (`needsConfigSelection`)**:
  - Existing stock subscriptions are automatically migrated to configuration targets on startup; legacy subscriptions that had `autoOrder` enabled without an explicit configuration are safely paused with `needsConfigSelection: true` and surfaced with a prominent warning banner in `/monitor` until a specific configuration and price cap are selected.

### Fixed
- **Catalog Dictionary Alias Pollution & Presale Detection Accuracy**:
  - Separated exact catalog `planCode` entries (`RealPlans`) from `baseCode` and `product` metadata lookup aliases in `CatalogDictionary`, silently pruning historical alias pollution (such as `24sys02-1g` or stripped version prefixes) from SKU state and restoring accurate `presale` vs `listed` vs `announced` classification.
  - Backfilled missing `listedAt` timestamps from `firstSeen` for post-baseline SKU entries.
- **Strict Stock-Monitor Procurement Configuration & Quantity Enforcement**:
  - Removed the unsafe fallback that automatically selected the first available configuration when `options` were omitted during `stock-monitor` procurement (`CONFIG_REQUIRED_FOR_AUTO_ORDER`), and enforced the target's configured `quantity` during cart creation.

---

## [1.3.1] - 2026-11-17

### Added
- **Presale / Unlisted Server Detection & Filtering**:
  - Automatically identifies unannounced/presale `planCode`s present in OVHcloud live datacenter availability feeds prior to public catalog listing, adding **Presale** badges, hardware generation tags (`2024`–`2027`), and a **Presale Only** filter across both the Live Availability Matrix (`/availability`) and Server Catalog (`/servers`).
- **One-Click Quick Monitor Modal (`QuickMonitorDialog`)**:
  - Configure datacenter stock alerts, hardware config filters, and auto-order rules directly from any row in `/availability` or `/servers`.
- **Tri-Lingual Datacenter Geolocation Dictionary**:
  - Added localized city, country, and flag emoji labels (`en` / `fr` / `zh-CN`, e.g., `BHS (Beauharnois, Canada 🇨🇦)` / `BHS（博阿努瓦，加拿大 🇨🇦）`, plus compact `🇨🇦 BHS` badges with hover tooltips) across all WebUI views and notification templates, including support for the Toronto (`TOR` / `ca-east-tor`) datacenter.
- **Stock Monitor & Auto-Order Queue Source Linkage**:
  - Queue tasks created by stock monitor triggers now record `source: "stock-monitor"` with bidirectional jump links between `/monitor` and `/queue`, and single-source backend triggering (removing duplicate browser-side quick-order calls).
- **MCP Gateway Enhancements**:
  - Added **Server Entry Only** vs **Full Config File** snippet modes with JSON merge guidance on `/mcp`, added `offset` pagination and `presale_only` filtering to `catalog_availability`, and aligned `catalog_sku_changes` with the SKU Watcher timeline.

### Fixed
- **Baseline-Silent SKU Listing State Tracking**:
  - Initial deployment baseline SKUs are now marked as existing inventory (`baseline: true`) rather than newly listed, tracking distinct `presaleSince` and `listedAt` timestamps so only genuine post-baseline listings and `presale -> listed` transitions appear as **New**.
- **Toronto (`ca-east-tor`) Cart Region Inference**:
  - Fixed `InferCartRegion` to map `tor` / `ca-east-tor*` datacenters to `"canada"`.
- **Security Dependencies**:
  - Upgraded `golang.org/x/oauth2` to `v0.38.0` and pruned unused transitive `google.golang.org/protobuf` from `server/go.mod` (`CVE-2025-22868`, `CVE-2024-24786`).

---

## [1.3.0] - 2026-11-16

### Breaking Changes
- **Container Port & Single-Volume Layout (`docker-compose.yml`)**:
  - Internal container HTTP listening port changed from `:80` to `:8080` (`ports: ["20000:8080"]`); existing reverse proxy or port-mapping configurations pointing to container port `80` must be updated to `8080`.
  - Consolidated container storage into a single `./data:/data` volume mount and removed separate `logs`/`cache` bind mounts as well as legacy `BIND_HOST`, `DEBUG`, and `ENABLE_API_KEY_AUTH` environment variables.
- **Embedded SQLite WAL Storage (`/data/nexus.db` — Clean Data Directory Required)**:
  - Replaced standalone JSON state files with `/data/nexus.db`. There is **no automatic migration** from `<= v1.2.3` JSON state files — upgrading from earlier releases requires initializing a clean `./data` directory and re-enrolling 2FA (TOTP) and OVHcloud API accounts.
- **Outbound-Only Notification Center**:
  - Removed inbound Telegram Webhook callback routes (`/api/telegram/*`) in favor of purely outbound push delivery (Telegram Bot API & SMTP Email) with optional `panelUrl` action links.
- **Standardized English Structured Logging**:
  - Replaced localized unstructured logs with standardized English `log/slog` entries (UTC RFC3339 timestamps) persisted in SQLite (`system_logs`) and streamed live over SSE (`/api/logs/stream`).

### Changed
- **Go 1.27 Single Static Binary Architecture (`server/`)**:
  - Replaced the dual-process runtime with a **single statically compiled Go 1.27 binary** (`CGO_ENABLED=0`) powered by `net/http`, `chi/v5`, and `github.com/ovh/go-ovh`.
  - Embedded the React SPA directly into the binary via `//go:embed`, serving immutable cached assets, CSP/security headers, gzip compression, and SPA fallback natively on port `8080` without an internal Nginx tier.
  - Added native Slowloris and request-flood defenses (`ReadHeaderTimeout: 5s`, `ReadTimeout: 15s`, `WriteTimeout: 120s`, `IdleTimeout: 60s`, and a `2 MB` request body cap).
- **Hardened Minimal Container (`~20 MB`, `su-exec` Non-Root Entrypoint, `PUID`/`PGID`)**:
  - Updated `Dockerfile` to a 3-stage build (`node:24-alpine` -> `golang:1.27-alpine` -> `alpine:3.24`) with `ca-certificates`, `tzdata`, `su-exec`, and `/usr/local/bin/docker-entrypoint.sh`.
  - On boot, the entrypoint automatically initializes `/data` (`0700`) and drops privileges in-place via `exec su-exec` to `PUID:PGID` (default `65532:65532`, eliminating first-run host `chown` permission failures while remaining cleanly compatible with Kubernetes `runAsNonRoot: true`).
  - Simplified `docker-compose.yml` to map `"20000:8080"` with a **single persistent volume `./data:/data`** and optional `PUID`/`PGID` overrides.
- **Pure-Go Embedded SQLite WAL Persistence (`/data/nexus.db`)**:
  - Consolidated all runtime state (accounts, TOTP state, purchase queue, order history, stock/VPS subscriptions, SKU baseline & timeline, notification channels, MCP config/aliases/audit logs, and system logs) into a single ACID SQLite database (`modernc.org/sqlite`, `WAL` mode, `0700` dir / `0600` file permissions).
  - Preserved column-level `HKDF-SHA256` + `AES-256-GCM` at-rest encryption (`enc:v1:...`) for OVH API keys, Telegram Bot tokens, SMTP passwords, and TOTP secrets, plus `SHA-256` hashing for MCP Bearer tokens and recovery codes.
- **Unified Procurement Endpoint & Outbound-Only Notifications**:
  - Standardized quick-order procurement under `/api/orders/quick-order` with `auto_pay=false` and `waive_retractation_period=false` defaults.
  - Streamlined the **Notification Center** as a purely outbound dispatcher (Telegram Bot API & SMTP Email) with a configurable **Notification Language (`locale`: `en` default, `fr`, `zh-CN`)** and full container `TZ` timezone support (default `UTC`).
- **CI/CD & Dependabot Governance**:
  - Updated `.github/workflows/ci.yml` to run `npm ci && npm run build`, embed the SPA into `server/internal/webui/dist/`, and execute `go vet ./...` and `go test -race ./...` on Go `1.27`, alongside the Astro Starlight documentation build.
  - Updated `.github/dependabot.yml` to track `/server` (`gomod`) and pinned `node`, `golang`, and `alpine` Docker base images.

### Added
- **Standardized English Structured Logging & SSE Live Console (`/logs`)**:
  - Implemented a unified `log/slog` logging hub emitting standardized English entries across 14 canonical `source` modules (`server`, `http`, `auth`, `totp`, `vault`, `ovh`, `catalog`, `queue`, `stock-monitor`, `vps-monitor`, `sku-watcher`, `fleet`, `notify`, `mcp`) with automatic secret redaction.
  - Persists a **10,000-row rolling ring buffer** in SQLite (`system_logs`), streams real-time entries over **Server-Sent Events (`GET /api/logs/stream`)**, and supports one-click **`.jsonl` / `.log` export** (`GET /api/logs/export`).
  - Upgraded `LogsPage.tsx` with tri-lingual UI (`en` / `fr` / `zh-CN`), module/level/keyword filtering, structured attribute pills, and browser-local timestamp formatting.
- **Proxy-Aware Client IP Resolution (`TRUSTED_PROXIES`) & Container Timezone (`TZ`)**:
  - Added `TRUSTED_PROXIES` CIDR/IP allowlisting so `X-Forwarded-For` / `X-Real-IP` headers are honored only when requests originate from trusted reverse proxies.
  - Added `TZ` environment configuration (default `UTC`) controlling scheduled worker and notification timestamps.

---

## [1.2.3] - 2026-11-16

### Fixed
- **Tailwind CSS v3 Selector Escaping & Sidebar Layout Deadlock**:
  - Pinned `"postcss-selector-parser": "^6.1.6"` in `package.json` `overrides` (preventing resolution to `7.2.0`, which triple-escaped responsive/state selectors like `.lg\:block` and caused the desktop navigation sidebar to stay `hidden`).
  - Added a dedicated sticky top navigation bar (`< 1024px`) in `Layout.tsx` and aligned drawer breakpoints to eliminate the `768px–1023px` viewport navigation gap.
- **First-Time Deployment OVH API Onboarding & Top Notice Banner**:
  - Added **OVH API Accounts (`/api-accounts`)** directly to the left sidebar navigation and added a dedicated OVH API Accounts management card inside `/settings`.
  - Updated the unconfigured API banner (`APINotice.tsx`) to link directly to `/api-accounts`, auto-hide on `/api-accounts` and `/settings`, and support one-click dismissal.
  - Added a 2FA prerequisite onboarding callout on `/api-accounts` and automatic `checkAuthentication()` state refresh after saving/deleting accounts.
- **2FA (TOTP) Status Synchronization (`SettingsPage.tsx`)**:
  - Fixed `/api/auth/totp/status` and `/api/auth/totp/activate` to return `totpEnabled` alongside `enabled` and standardized `message` error payloads so newly activated 2FA immediately transitions to **Enabled** in the WebUI.

### Added
- **Documentation Portal SEO (`website/`)**:
  - Added build-time `/sitemap.xml` generation alongside `/sitemap-index.xml` with `<lastmod>` timestamps and `x-default` `hreflang` alternates, refined `robots.txt` crawler rules, added explicit XML/text `_headers`, and configured OpenGraph / Twitter social preview metadata (`og-image.jpg`).

### Changed
- Upgraded GitHub Actions (`actions/checkout@v7`, `docker/setup-qemu-action@v4`, `docker/login-action@v4`, `docker/metadata-action@v6`, `docker/build-push-action@v7`) and 16 minor/patch frontend dependencies (`tailwindcss@^3.4.19`, `vite@^8.3.8`, `typescript@^5.9.3`, `axios@^1.21.1`, `@tanstack/react-query@^5.107.1`, `framer-motion@^12.43.0`).

---

## [1.2.2] - 2026-11-15

### Changed
- Upgraded security and documentation dependencies (`@astrojs/starlight@^0.42.11` in `website/package.json`).
- Hardened `.github/dependabot.yml` ignore rules for `npm` (`/` and `/website`), explicitly locking major-version boundaries for `react` / `react-dom` (`<19.0.0`), `tailwindcss` (`<4.0.0`), and `recharts` (`<3.0.0`) while suppressing non-security `semver-major` PRs.

---

## [1.2.1] - 2026-11-15

### Security
- **At-Rest Secret Encryption (`DATA_ENCRYPTION_KEY`)**:
  - Added a mandatory, independent `DATA_ENCRYPTION_KEY` environment variable (`>= 16` chars, fail-fast on startup if missing, weak, or identical to `API_SECRET_KEY`).
  - Encrypted all sensitive secrets at rest (`appKey`, `appSecret`, `consumerKey`, Telegram Bot tokens, SMTP passwords, TOTP seeds, and session secrets) using `HKDF-SHA256` key derivation and `AES-256-GCM` authenticated encryption (`enc:v1:<nonce>:<ciphertext>`).
  - Persisted MCP Bearer tokens strictly as irreversible `SHA-256` `tokenHash` digests with redacted `maskedToken` previews.
- **TOTP Two-Factor Authentication (RFC 6238) & Tiered High-Risk Gatekeeper**:
  - Added native RFC 6238 TOTP 2FA with offline QR code enrollment, 30-second anti-replay window (`lastUsedStep`), and 8 single-use emergency recovery codes (`XXXX-XXXX`).
  - Enforced a global high-risk operation gatekeeper: **when 2FA is not enabled, all high-risk routes return `403 TOTP_SETUP_REQUIRED` and MCP `L3` (`operations`) is forcibly locked to `false`**.
  - Implemented two-tier step-up verification (`strict` fresh TOTP required on every call for OS reinstall, service termination, ownership transfer, API credential mutation, and 2FA disable; `sudo` 5-minute session window for server/VPS reboot, rescue mode, IPMI console, firewall/network changes, MCP governance, and enabling `auto_pay` / `waive_retractation_period`).
- **Consumer Protection & Payment Guardrails (`waiveRetractationPeriod` & `auto_pay`)**:
  - Changed `waiveRetractationPeriod` from enabled-by-default to an explicit opt-in defaulting to `false` (preserving the EU 14-day statutory right of withdrawal by default), with per-task dual switches (`auto_pay` + `waive_retractation_period`) in the WebUI and hardcoded `false` in MCP tools.

### Changed
- Upgraded container base images and CI workflow runtimes to **Node 24 LTS (`node:24-alpine`)** and upgraded GitHub Actions (`actions/setup-node@v7`, `docker/setup-buildx-action@v4`, `peter-evans/dockerhub-description@v5`) and npm dependencies (`lucide-react@^1.72.0`, `sonner@^2.0.8`, `autoprefixer@^10.6.2`, `@radix-ui/react-alert-dialog@^1.2.1`, `@radix-ui/react-tooltip@^1.4.1`, `wrangler@^4.160.1`, `qrcode@^1.5.4`), refining `.github/dependabot.yml` to target `develop` with grouped minor/patch updates.

---

## [1.2.0] - 2026-11-15

### Added
- **Model Context Protocol (MCP) Streamable HTTP Gateway (`/api/mcp`)**:
  - Built-in JSON-RPC 2.0 Streamable HTTP endpoint inspired by `ovh/ovhcloud-cli`, disabled by default and authenticated via an isolated high-entropy Bearer Token (`nxs_mcp_...`) with per-IP brute-force rate limiting.
  - **20 MCP Tools across 3 Configurable Permission Scopes**:
    - `L1 Read-Only` (`11 tools`): Obfuscated account profiles, dedicated servers, VPS instances, IP Edge Firewall rules, service expiration countdowns, order delivery tracking, live datacenter stock, and SKU watcher changes.
    - `L2 Unpaid Procurement` (`5 tools`): Two-step price quote (`order_quote` issuing a 5-minute single-use `quote_id`) and unpaid order creation (`order_create_unpaid`), auto-order queue management, and stock monitor subscriptions.
    - `L3 Reversible Operations` (`4 tools`): Dedicated server / VPS hardware reboot, stuck IPMI session reset, and IP Edge Firewall / Anti-DDoS mitigation updates.
  - **L4 Hardcoded Financial & Destructive Redlines**:
    - Unconditionally locks `auto_pay = false` and `quantity = 1` in code for all MCP orders and queue tasks, enforces a rolling hourly order limit, and permanently blocks OS reinstallation, service termination, raw IPMI console URLs, and credential mutations.
- **Bidirectional Privacy Shield (`Balanced Mode`)**:
  - Automatically pseudonymizes OVH account IDs (`acct-01`), dedicated server hostnames (`bm-01`), VPS instances (`vps-01`), public IPs (`ip-01`, masked as `*.*.*.42`), and order IDs (`ord-01`), while stripping `orderPassword` payment/invoice links and PII from AI context.
- **MCP AI Gateway WebUI Console (`/mcp`) & Audit Event (`mcp.action`)**:
  - Added a dedicated **MCP AI Gateway** page under the System sidebar group with token rotation/revocation, L1–L3 scope switches, multi-account visibility whitelist, one-click client config generators (Claude Code, Claude Desktop, Cursor, Antigravity), alias mapping viewer, and real-time `mcp.action` Notification Center alerts.
- **Repository CI/CD & Container Hardening**:
  - Added `.github/workflows/ci.yml` for automated backend, WebUI Vite build, and Astro Starlight documentation build checks on `main` and `develop`.
  - Added `.github/dependabot.yml` covering all 5 dependency ecosystems (`npm` root, `npm` website, backend dependencies, `docker`, and `github-actions`).
  - Added automated Docker Hub README & short-description synchronization and OCI standard image labels to `.github/workflows/dockerhub.yml`.
  - Added end-to-end `HEALTHCHECK` to `Dockerfile`.

---

## [1.1.1] - 2026-11-12

### Security
- Remediated upstream test-suite dependency advisory `CVE-2025-71176` (`GHSA-6w46-j5rx-g56g`).

---

## [1.1.0] - 2026-11-09

### Security
- **Zero-Vulnerability Dependency Tree**:
  - Upgraded `react-router-dom` (`>= 7.18.5`) and `vite` (`>= 8.3.6`) in the main console, and `astro` (`>= 7.4.7`), `@astrojs/starlight` (`>= 0.42.10`), and `sharp` (`>= 0.35.5`) in the `website/` documentation portal.
  - Added npm `overrides` for transitive build-time packages (`esbuild >= 0.28.1`, `glob >= 14.0.2`, `minimatch >= 11.0.1`, `postcss-selector-parser >= 6.1.5`, `zod >= 4.6.6`), resolving all 31 GitHub Dependabot security advisories across both lockfiles (`0 vulnerabilities`).

### Added
- **Tri-Lingual System Architecture Diagrams**:
  - Added localized system architecture diagrams to the Getting Started introduction pages.
- **Home Page Footer & External Link Handling**:
  - Added a dynamic copyright and license footer (`© <Year> OVH-Nexus · AGPL-3.0`) on the documentation home page and automatic `target="_blank"` handling for external links.

### Changed
- **Docker Build Runtime & Standalone README Quick Start**:
  - Upgraded the `frontend-builder` stage in `Dockerfile` from `node:18-alpine` to `node:22-alpine` (LTS).
  - Expanded the Quick Start in `README.md`, `docs/README.fr.md`, and `docs/README.zh-CN.md` with a self-contained `docker-compose.yml` and `.env` setup that runs without cloning the repository.
  - Fixed missing Starlight card icons (`telegram` and `padlock`) on the documentation home page.

---

## [1.0.1] - 2026-11-09

### Added
- **Official Documentation Site (`website/`)**:
  - Built a full tri-lingual (`en`, `fr`, `zh-CN`) documentation site powered by **Astro Starlight** and **Pagefind** static offline search (`https://ovh-nexus.ellery.me`).
  - Configured assets-only **Cloudflare Workers** deployment (`wrangler.jsonc`, `workers_dev: false`, `preview_urls: false`) with strict CSP and immutable asset caching (`_headers`).

### Changed
- **Repository Storefront & CI Triggers**:
  - Streamlined `README.md`, `docs/README.fr.md`, and `docs/README.zh-CN.md` with quick-start instructions and direct links to the documentation portal.
  - Added `paths-ignore` rules to `.github/workflows/dockerhub.yml` and excluded `website/` in `.dockerignore` so documentation-only commits do not trigger unnecessary Docker image builds.

---

## [1.0.0] - 2026-11-09

### Added
- **Initial Public Release**: Unified Dedicated Server & VPS Fleet Control, Orders & 4-stage Delivery Pipeline, Service Renewal Matrix, Live Availability & Pricing Matrix, Public SKU Watcher, and Pluggable Multi-Channel Notification Center (Telegram Bot & SMTP Email) with tri-lingual (`en`, `fr`, `zh-CN`) WebUI and adaptive Light/Dark OVHcloud Blue themes.
