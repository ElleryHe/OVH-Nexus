---
title: Changelog
description: Release history and notable changes for OVH Nexus.
---

:::note[Latest Release: v1.4.5]
Track official tagged releases and multi-architecture container builds on [GitHub Releases](https://github.com/ElleryHe/OVH-Nexus/releases) and [Docker Hub (`elleryhe/ovh-nexus`)](https://hub.docker.com/r/elleryhe/ovh-nexus).
:::

All notable changes to **OVH Nexus** are documented on this page following the [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format and [Semantic Versioning](https://semver.org/).

## [1.4.5] - 2026-12-31 — Light-Mode WCAG AA Polish, Mobile 40px Touch Targets, Docs Route Parity & Automated Branch Sync

### Fixed & Improved

- **Light-Mode Queue Drawer & WCAG AA Contrast Calibration**:
  - Replaced hardcoded `text-white` datacenter selector classes in the `/queue` drawer with theme-aware tokens, calibrated light-mode `--ovh-muted` (`#475569`) / `--muted-foreground`, upgraded light-mode filter count pills, and darkened `Announced` badge/notice ink (`text-amber-800`) to meet WCAG 2.1 AA (`>= 4.5:1`) across `/availability`, `/queue`, and `/monitor`.
- **Mobile Ergonomics, 40px Touch Targets & Compact Monitor Layout (#73, #74, #75)**:
  - Wrapped `/availability` lifecycle filter tabs onto multiple rows on `390px` screens so `Announced`, `Presale`, and `New` tabs stay visible (#73).
  - Suppressed `APINotice` on `/monitor` and flattened its status bar into a single compact row with inline KPI chips so subscriptions sit above the fold (#74).
  - Stacked mobile datacenter tiles in `QuickMonitorDialog` onto two rows with compact 8-tier `availabilityTiers` badges and `inline-block` `DCLabel` rendering (#75).
  - Added `.cyber-action-btn` and `.cyber-icon-btn` (`40×40px` mobile touch floor) across `/queue`, `/monitor`, `/availability`, and `APINotice` with visual separation before destructive delete controls.
- **Unified Secondary Status Badges**:
  - Aligned `/availability`'s `1H` instant-stock header pill to Emerald and updated `/monitor` stock change history to render `oldStatus → status` transitions via `AvailabilityBadge` with neutral Slate/Zinc out-of-stock indicators.

### Documentation

- **Least-Privilege Token Rights & Account Management Route Parity (#71, #72, #76)**:
  - Added `PUT /me/*` and `DELETE /dedicated/server/*` to Option B least-privilege OVHcloud token tables across EN, FR, and ZH-CN (#71).
  - Aligned 18 tri-lingual feature guides and FAQ entries with `/account-management` tabs (`ssh`, `orders`, `services`, `vps`), `/notifications` SKU rule controls, and sidebar footer account switching (#72).
  - Documented zero-key `/monitor`, 8-tier SLA badges, collapsible SKU timeline, and redesigned queue controls (#76), and pointed Starlight `editLink` to `develop`.

### Security, Dependencies & CI Automation

- **Zero-Vulnerability Dependency Overrides**: Upgraded root `minimatch` override to `^11.0.25` (`11.0.31`, fixing `GHSA-p9q2-3w37-w9wr`) and added `ws >= 8.23.4` override in `website/package.json` (fixing 4 high-severity `ws` advisories), keeping both root and docs `npm audit` at zero vulnerabilities.
- **Branch Sync & Main PR Guard Workflows**: Added reusable `.github/workflows/sync-main-to-develop.yml` (scoped GitHub App back-merge after Squash releases) and no-checkout `.github/workflows/main-pr-guard.yml` restricting `main` PRs to `develop`, plus updated PR template and tri-lingual contributing guides.

---

## [1.4.4] - 2026-12-30 — Procurement & Monitoring UI Density Overhaul, WCAG AA Badges, APAC Zones & Tri-Lingual Docs Parity

### Added & Improved

- **Procurement & Monitoring UI Density Overhaul, Engine Controls & WCAG AA Calibration (#68)**:
  - **Live Availability Matrix (`/availability`)**: Suppressed the unconfigured-API banner on this public view, added inline header summary pills, defaulted the SKU change timeline to collapsed, and compressed desktop/mobile filter bars so live stock cards appear above the fold at `1280×800`.
  - **Order Queue (`/queue`)**: Moved active task monitoring above the fold with clickable status KPI filter chips, 3-tier progress cards (progress bar, live 1-second retry countdown, explicit failure counts), and a slide-over task creation/edit drawer.
  - **Stock Monitor (`/monitor`)**: Added Start/Stop monitor engine controls (`POST /api/monitor/start|stop`), decoupled public monitor status/subscriptions from OVH API auth, and differentiated target operational states (`Auto-Order Armed` / `Notify Only` / `Paused`).
  - **Shared 8-Tier SLA Badges, WCAG AA Contrast & Mobile Responsiveness**: Extracted `src/lib/availabilityTiers.ts` and `AvailabilityBadge` (`1H-high`, `1H-low`, `24H`, `72H`, `240H`, `480H`, muted `Out`, `—`), split dark-mode `--ovh-accent-solid` (`#2563EB`) from `--ovh-accent-text` (`#60A5FA`), calibrated light-mode overrides to WCAG AA `>= 4.5:1`, scoped mobile `40px` touch targets, and fixed `390px` mobile and long-label clipping across `AccountManagementPage`, `ServersPage`, `QuickMonitorDialog`, `MCPGatewayPage`, and `Dashboard`.
- **APAC Billing Subsidiaries (`SG` / `AU`) & Auto-Detection (#67)**: Added Singapore (`SG`) and Australia (`AU`) to `ovhclient.SupportedZones()` and the **OVH API Accounts** (`/api-accounts`) selector, and extended `POST /api/accounts/resolve-info` and `POST /api/accounts` to expose and auto-apply OVH `/me` `ovhSubsidiary` for new accounts.
- **Documentation Portal Architecture & Tri-Lingual Parity (#63, #64, #65, #66, #67)**:
  - Added hero documentation CTAs and clickable `LinkCard` guide grids across EN, FR, and ZH-CN splash homepages, plus structured `Next Steps` / `Related Guides` cross-links across guide pages (#65, #66).
  - Documented the mandatory TOTP 2FA gate (`403 TOTP_SETUP_REQUIRED` / `403 TOTP_STEP_UP_REQUIRED`) across onboarding, credential, and troubleshooting guides (#64), and aligned `docker-compose.yml` & environment variable docs (`SECRET_KEY`, `CORS_ORIGINS`, `ALLOW_PRIVATE_SMTP`) with runtime defaults (#63).
  - Added the **MCP AI Gateway** 5th capability pillar to `getting-started/introduction`, removed hardcoded `v1.3.0` labels from architecture SVGs, updated Docker tag examples to `1.4.4`, aligned WebUI navigation labels (`OVH API Accounts`, `System & Security`, sidebar footer switcher), and restored French documentation parity (`mcp-gateway` two-step unpaid ordering flow, `security` concrete `strict`/`sudo` lists, `troubleshooting` 14 `source` modules, and concise French `sidebar.label` frontmatter).

### Fixed

- **Order Queue Theme Tokens**: Replaced undefined `cyber-*` utility classes in `QueuePage` with valid theme classes (#62).
- **Stale Availability Route References**: Updated remaining `/ovh-availability` links to `/availability` across EN, FR, and ZH-CN documentation (#67).
- **Documentation Dependabot `EOVERRIDE` Failure**: Converted `website/package.json` direct-dependency overrides to `"$astro"` and `"$sharp"` references (and dropped the obsolete `@napi-rs/wasm-runtime` override), fixing weekly `/website` Dependabot runs that had silently failed with `EOVERRIDE`.

### Dependencies

- **Backend**: Updated `golang.org/x/crypto` (`v0.62.0`) (#54).
- **WebUI & Lint Toolchain**: Updated Radix UI primitives ×6, `@tanstack/react-query` (`5.108.10`), `axios` (`1.23.0`), `lucide-react` (`1.96.0`), `vite` (`8.4.6`), and `typescript-eslint` (`8.77.0`) (#55, #57, #58, #60).
- **Documentation Portal**: Updated `wrangler` (`4.177.0`), `astro` (`7.5.3`, with `vite` `8.4.5`), `sharp` (`0.35.6`), and `@astrojs/starlight` (`0.43.4`) (#56, #59).

### CI & Tooling

- **Overrides Compatibility Check**: Added a verification step in the `Security Audit` CI job ensuring direct-dependency npm `overrides` always use `$<pkg>` references.
- **Design System Specifications**: Added `DESIGN.md` (WebUI light/dark tokens and components) and `website/DESIGN.md` (Starlight documentation portal tokens), and ignored local `.stitch/` / `.stitch.json` workspace files in `.gitignore` and `.dockerignore` (#61).

---

## [1.4.3] - 2026-12-20 — Go 1.27.5 & Astro/Vite Security Patches and CI Security Audit Gate

### Security & Dependencies

- **Go 1.27.5 Security Patch (Source & Docker Image)**:
  - Upgraded `server/go.mod` and `Dockerfile` (`golang:1.27.5-alpine`) from Go `1.27.4` to `1.27.5`, resolving 4 Go standard library vulnerabilities (`GO-2026-7052`, `GO-2026-7051`, `GO-2026-7049`, `GO-2026-7038`) and returning `govulncheck` to zero.
- **Documentation Portal Astro 7.5.2 & Vite Security Patch**:
  - Upgraded `astro` to `^7.5.2` in `website/package.json` (lifting transitive `vite` from `8.3.6` to `8.4.4`) and aligned scoped `@napi-rs/wasm-runtime` `@emnapi` overrides (`2.0.0-beta.3`), resolving the critical Vite dev-server advisory (`GHSA-p4f5-76q4-ffq7`) with zero `npm audit` vulnerabilities.
- **Routine Dependency Updates**:
  - Backend: updated `golang.org/x/crypto` (`v0.61.0`) and `golang.org/x/sys` (`v0.51.0`) (#46, #48).
  - WebUI & Lint Toolchain: updated Radix UI primitives ×6, `@tanstack/react-query` (`5.108.7`), `lucide-react` (`1.94.0`), `react-router-dom` (`7.18.8`), `@types/node` (`22.20.8`), `postcss` (`8.5.35`), `typescript-eslint` (`8.75.0`), and `vite` (`8.4.4`) (#47, #49, #52).
  - Documentation Portal: updated `@astrojs/starlight` (`0.43.3`) and `wrangler` (`4.173.1`) (#50).

### CI & Security Automation

- **Security Audit Job & Weekly Schedule**:
  - Added a blocking parallel **`Security Audit`** (`security-audit`) job to `.github/workflows/ci.yml` running `npm audit --audit-level=high` (root + `website/`) and `govulncheck ./...` (`server/`), alongside a weekly Monday `02:00 UTC` schedule trigger (`cron: "0 2 * * 1"`).
  - Switched `actions/setup-go` to `go-version-file: server/go.mod` to keep CI, local development, and container builds strictly aligned on the exact Go patch version.

---

## [1.4.2] - 2026-12-10 — CI Type/Lint Gates, Astro Check & Dependency Maintenance

### Security & Dependencies

- **Backend & WebUI Updates**:
  - Updated `modernc.org/sqlite` from `v1.63.0` to `v1.64.0` (#43).
  - Updated WebUI dependencies (`axios` `1.22.0`, `lucide-react` `1.87.0`, `autoprefixer` `10.7.1`, `vite` `8.4.1`) (#44).
- **Documentation Portal Security**:
  - Added `css-select` (`>=7.0.0`) and `css-what` (`>=8.1.0`) overrides in `website/package.json` to clear transitive `css-what` moderate advisories (`GHSA-4x64-245j-54h4`, `GHSA-2xp8-p559-r942`, `GHSA-9j36-46c5-8qff`), keeping both root and docs `npm audit` at zero vulnerabilities.

### CI, Quality Gates & Tooling

- **WebUI TypeScript & ESLint Gate**:
  - Added `npm run typecheck` (`tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.node.json --noEmit`) to run full TypeScript checking across both app and tooling configs.
  - Fixed 16 genuine ESLint errors (`no-unused-expressions`, `no-empty`, `prefer-const`, and ESM import for `tailwindcss-animate` in `tailwind.config.ts`), excluded `website/**` and `server/**` in `eslint.config.js`, set `@typescript-eslint/no-explicit-any` to `warn`, and ratcheted `npm run lint` with `--max-warnings 193` ahead of v1.5.0 typing cleanup.
  - Added a parallel **`WebUI Type Check & Lint`** (`webui-quality`) job to `.github/workflows/ci.yml` alongside `build-and-test` and `docs-build`.
- **Documentation `astro check`, RSS UX & Dependabot Grouping**:
  - Installed `@astrojs/check` and `typescript` in `website/`, added `npm run check` (`astro check`), and enforced it in the `docs-build` CI job.
  - Added a locale-aware RSS icon beside GitHub in the documentation header (`/rss.xml`, `/zh-cn/rss.xml`, `/fr/rss.xml`), removed the redundant `Subscribe via RSS` callout from changelog pages, and pointed RSS `<item><link>` URLs to each version's GitHub Tag Release page (`https://github.com/ElleryHe/OVH-Nexus/releases/tag/v<version>`).
  - Grouped lint and type-check dependencies into separate Dependabot groups (`webui-lint-toolchain` and `docs-check-toolchain`) in `.github/dependabot.yml` so linter updates do not block runtime dependency PRs.

---

## [1.4.1] - 2026-12-07 — Security Hardening, Backlog Polish & Documentation Site Name SEO

### Security & Dependencies

- **Go Toolchain & Backend Dependencies**:
  - Upgraded `server/go.mod` minimum Go version from `1.27.1` to `1.27.4` and pinned `ENV GOTOOLCHAIN=local` in `Dockerfile`, clearing 12 reachable Go standard library vulnerabilities (`net/http`, HTTP/2, `crypto/tls`, `crypto/x509`, `net/textproto`) for source and container builds (`govulncheck` clean).
  - Updated `github.com/ovh/go-ovh` to `v1.10.0` and `modernc.org/sqlite` to `v1.63.0`.
- **WebUI & Documentation Portal Dependencies**:
  - Updated WebUI minor/patch dependencies (`vite` `8.4.0`, `@tanstack/react-query` `5.108.4`, `lucide-react` `1.82.0`, `react-router-dom` `7.18.7`, `typescript-eslint` `8.74.0`, etc.) and added targeted `package.json` `overrides` (`cross-spawn` `^7.1.2`, `glob` `^14.0.7`, `minimatch` `^11.0.10`), bringing root `npm audit` and all open Dependabot alerts to zero.
  - Updated documentation portal dependencies (`@astrojs/starlight` `^0.43.2`, `wrangler` `^4.171.0`), resolving the transitive `miniflare` / `ws` high-severity advisory (`GHSA-37g9-w4hg-h9qr`) and bringing `website/` `npm audit` to zero.
- **Auth, CSRF, Network & Runtime Hardening**:
  - Bound Cookie CSRF checks strictly to Cookie-authenticated requests (exempting verified loopback `X-API-Key` and `X-Internal-Token` callers even with stale cookies) and rejected headerless (`Origin`/`Sec-Fetch-Site`/`Referer` all absent) browser cookie mutations with `403 CSRF_ORIGIN_REQUIRED`.
  - Made `bumpSessionEpoch` fail closed on SQLite write errors and preserved the newly granted 5-minute `SudoUntil` window across 2FA recovery-code regeneration.
  - Added outbound SMTP SSRF/DNS-rebinding protection via `net.Dialer.Control` (unconditionally blocking `169.254.0.0/16` & `fe80::/10` metadata/link-local targets; blocking loopback/RFC1918/CGNAT by default with optional `ALLOW_PRIVATE_SMTP=true` for private self-hosted relays).
  - Hardened dedicated server IP security resolution (`resolveServerIPv4`) with `net/netip` CIDR prefix membership matching and strict `403` rejection for non-owned IPs.
  - Enforced optional `SECRET_KEY` length/weak-secret validation, removed default production trust for `localhost:19999` in `CORS_ORIGINS`, capped auth rate-limiter IP buckets (`10,000`), and synced `.env.example`.

### Changed & Optimized

- **Catalog Promotions, Procurement & Runtime Stability**:
  - Upgraded `BestPromoMode` to prioritize recurring monthly discounts over one-off setup-fee waivers, backfilled savings/badges for pure voucher-only plans, invalidated `bm:` caches on server list refresh, protected `full:` dictionaries against single-sided `vps` catalog outages, and bypassed SHA-256 short-circuiting whenever a scheduled promotion crosses its `StartDate` or `EndDate` boundary.
  - Aligned HTTP/MCP procurement validation (`pricingMode` enum + finite non-negative checks), added backwards-compatible explicit zero setup-fee cap support (`maxSetupFee = 0`), stopped backfilling ex-VAT sums into `WithTax`, converted `inflightLocks` to a reference-counted lock map, normalized SQLite `file:` URI paths via `filepath.Abs`, added `±20%` jitter & `Retry-After` handling to `CallWithRetry`, and wired `sync.WaitGroup` background worker draining into server shutdown.
- **MCP Privacy Shield, WebUI & Documentation SEO**:
  - Added token-boundary checks on forward alias scrubbing and fixed compressed IPv6 boundary matching (`::1`, `fe80::`, `2001:db8::/32`); added a `60s` request timeout and 20-item JSON-RPC batch cap on `/api/mcp`.
  - Switched browser catalog dictionary 12-hour TTL to client-local `fetchedAt`, added active account isolation to `OrderPromoDebugPanel`, passed `promotions` into `QuickMonitorDialog` on `MonitorPage` and `OVHAvailabilityPage`, registered the 21st tool (`catalog_promotions`) on `MCPGatewayPage` with async clipboard error handling, and translated the entire MCP Gateway page into English, French, and Simplified Chinese.
  - Injected homepage-only Schema.org `WebSite` (`name: "OVH Nexus"`, `alternateName: ["OVH-Nexus", "OVHNexus"]`) and `SoftwareApplication` JSON-LD across `/`, `/zh-cn/`, and `/fr/`, and refined locale homepage `<title>`, `og:title`, and `og:type="website"`.

---

## [1.4.0] - 2026-11-19 — Memory & Cache Engine Overhaul, Live Promotions Radar & Debug Inspector, and MCP Promotion Intelligence

### Added

- **Live OVH Promotions Radar, Collapsible Top Banner & Dual-Level Promo Debug (`/servers`, `GET /api/catalog/promotions`)**:
  - Added `GET /api/catalog/promotions` aggregating active OVHcloud catalog promotion campaigns (`promoCode`, `context`, `autoApplied`, `capacities`, `supportedModes`, `durationMonths`, `minimumDurationMonths`, `startDate`/`endDate`, `remainingHours`, `maxSavingsAmount`, in-stock counts, and per-plan mode eligibility).
  - Fixed dual-channel promotion parsing so plans carrying both recurring and setup-fee discounts (such as `26game01-v4` with `BF26_OVH_GAME_15OFF` + `BF26_OVH_GAME_15OFF_SETUP`) preserve both `renewPromo` and `setupPromo` details simultaneously.
  - Added a collapsible **Live OVH Promotions Radar Banner** at the top of `/servers` with interactive campaign chips, one-click plan filtering, expiration countdowns, batch-aware hide persistence, and a **Global Promo Rules & Debug Inspector** modal distinguishing automatic catalog promotions (`context="standard"`) from manual cart voucher codes.
  - Added a per-server **Promo Hit & Pricing Debug** panel inside the Configuration & Ordering Modal with base plan vs hardware upgrade addon pricing math, missed-mode switch alerts (e.g., warning when `upfront24` misses a `default`/`upfront12` campaign), **Smart Auto-Promo Coupon Guard** (preventing accidental submission of `autoApplied` campaign IDs to `/coupons`), and one-click **Verify in Cart** live ephemeral cart probing via `POST /api/servers/{planCode}/price`.
- **MCP Promotion Intelligence & Commitment/Coupon Procurement Loop (`21 Tools`)**:
  - Added L1 read-only MCP tool **`catalog_promotions`** (works without an OVH API key, expanding L1 to **12 tools** and total MCP tools to **21**), returning structured campaigns, per-plan savings, `autoAppliedCodes`, `supportedPromoModes`/`missedPromoModes`, and actionable `agentGuidance`.
  - Upgraded L2 **`order_quote`** (carried through **`order_create_unpaid`**) and **`queue_add`** with optional `pricing_mode` (`default`, `upfront12`, `upfront24`), `coupon`, and `max_monthly_price` parameters while strictly keeping `auto_pay=false` and `quantity=1` hardcoded.

### Changed & Optimized

- **99% Disk Cache Reduction & ~85%+ Container Memory Footprint Overhaul**:
  - Eliminated write-only in-memory raw JSON tree leaks (`Service.rawCatalogs` and unused `Service.vpsCache` / `vps_*.json`) that previously pinned hundreds of MB of untyped `map[string]any` allocations on the Go heap.
  - Replaced untyped `map[string]any` catalog decoding with sequential streaming `json.NewDecoder` into minimal strongly-typed Go structs, raising the decompressed public catalog cap from `32 MiB` to `128 MiB` and extending public catalog HTTP timeout to `60s`.
  - Added canonical **Gzip-stream SHA-256 short-circuiting** with partial-outage protection on 120-second `SKUWatcher` refreshes so unchanged upstream catalogs execute zero JSON decoding, zero dictionary rebuilds, and zero disk writes.
  - Deduplicated `CatalogDictionary` via lightweight `PlanAliases`, stripped non-hardware software/OS license addon families (`application-license`, `distribution-license`), and served a wire-slimmed projection on `GET /api/catalog/dictionary` shrinking responses from **56 MB to ~0.5 MB** (restoring browser `localStorage` caching).
  - Migrated disk caches to streaming atomic `.json.gz` (`catalog_dict_v4_*.json.gz` & `servers_v4_*.json.gz`), reducing `/data/cache/` from **~95 MB to < 1 MB** with automatic startup pruning of legacy `v1`/`v2`/`v3`/`vps_*.json` files.
  - Configured default `GOMEMLIMIT=256MiB` and `GOGC=50` in `Dockerfile` and `main.go` (overridable via environment variables), paired with throttled asynchronous `debug.FreeOSMemory()` after cold catalog rebuilds.

### Security & Reliability Hardening

- **Catalog Concurrency, Disk Atomicity & Promotion Rule Hardening**:
  - Eliminated in-place `UpdatedAt` pointer mutation on SHA-256 cache hits via immutable shallow copies, persisted upstream SHA-256 digests in `.json.gz` disk caches for cold-start short-circuiting and partial-outage protection across `GetBaremetalDictionary` and `buildServerPlans`, isolated bare-metal (`catalog_bmdict_v4_*`) from full (`catalog_dict_v4_*`) dictionaries, and switched `writeGzipJSONFile` to unique `os.CreateTemp` files.
  - Added explicit `ErrResponseTooLarge` payload guards, gzip CRC32 trailer verification, subsidiary zone whitelisting, deterministic alias resolution, active time/quantity filtering for promotions, `voucherPromos` separation, commitment-only `monthlySavings`/`bestPromoMode` calculation, and monthly-normalized campaign `maxSavingsAmount`.
- **Procurement & MCP Price Re-Verification, In-Flight Locking & Auto-Promo Stripping**:
  - Enforced strict live-cart monthly and setup-fee re-verification between MCP `order_quote` and `order_create_unpaid` (`PRICE_CHANGED_SINCE_QUOTE` on increases > `€0.01`), added `max_setup_fee` cap support, rejected explicit `<= 0` price limits and invalid `pricing_mode` inputs, and distinguished transient `429`/`5xx` coupon errors from permanent `INVALID_COUPON` rejections.
  - Added per-configuration in-flight locking (`accountID + planCode + options/mode/coupon`) with `"any"` datacenter wildcard deduplication and unified frontend/backend auto-stripping of auto-applied catalog campaign IDs.
- **Session Revocation, SSE Deadlines, Container & HTTP Hardening**:
  - Implemented persistent `session_epoch` + `API_SECRET_KEY` fingerprint (`keyFp`) session revocation on logout, 2FA toggles, recovery code regeneration, and key rotation; bounded SSE log streams with `10s` per-frame write deadlines, a `32`-subscriber cap (`503`), clean shutdown closure, and URL-encoded secret redaction.
  - Fixed wildcard CORS credential reflection, enforced cookie CSRF `Origin`/`Sec-Fetch-Site`/`Referer` validation unconditionally when `ovh_session` is present (exempting only `/api/mcp` and non-cookie programmatic calls), enforced `Content-Type`-agnostic JSON body inspection for 2FA tier gates, emitted HSTS when `COOKIE_SECURE=true`, removed `GET /api/servers/{planCode}/price`, added per-endpoint/zone 30s manual refresh throttling, sanitized `/api/cache/info` paths, switched container entrypoint to symlink-safe `chown -RP`, encoded SQLite PRAGMAs into the URI DSN, updated the Dockerfile builder to `golang:1.27.4-alpine`, and added `AbortController` probe guards, 12h browser dictionary expiry, live `endDate` countdowns, and `https://`-only order links in the WebUI.

---

## [1.3.4] - 2026-11-18 — Availability Matrix Layout & Promo Accuracy Fixes, SKU Baseline Self-Healing & `/llms.txt` AI Search Optimization

### Added

- **Multi-Lingual Changelog RSS 2.0 Feeds (`/rss.xml`, `/feed.xml`, `/zh-cn/rss.xml`, `/fr/rss.xml`)**:
  - Automatically generates standard RSS 2.0 feeds with full HTML release notes (`<![CDATA[...]]>`) and HTML `<head>` RSS autodiscovery tags across English (`/rss.xml` and `/feed.xml`), Simplified Chinese (`/zh-cn/rss.xml`), and French (`/fr/rss.xml`) during `astro build`.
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

## [1.3.3] - 2026-11-17 — Password Manager Login (`ADMIN_USERNAME`), Setup Fees, Catalog Promotions, Annual Commitments & Coupon Guard

### Added

- **Password Manager-Compatible Console Login (`ADMIN_USERNAME`)**:
  - Added the `ADMIN_USERNAME` environment variable (compatible alias `NEXUS_USERNAME`, default `Nexus`, strictly case-sensitive and verified in constant time alongside `API_SECRET_KEY`) and standard `username` + `current-password` login form fields (`autoComplete="on"`) for seamless browser and password manager (1Password, Bitwarden, Apple Passwords) auto-fill.
- **Dedicated Server Configuration & Ordering Modal (`/servers`)**:
  - Added a dedicated **Server Configuration & Ordering Modal** in the Server Catalog for inspecting hardware configurations (`Default` badge), ex-VAT monthly pricing, datacenter availability (**Show all inventory (including out-of-stock)** toggle), collapsible **Advanced Options** (Bandwidth / vRack), quick monitoring, queue submission, and direct ordering.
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
  - Redesigned the Server Catalog into a 3-column fixed-height card grid with a 2×2 modular hardware specification layout (**CPU**, **Memory**, **Storage**, **Bandwidth**), dedicated datacenter stock row, and uniform card alignment.
- **Unified Liquid Glass "N" Brand Identity & Social Assets**:
  - Unified the brand logo, site icons (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`), and OpenGraph social preview banner to the new translucent blue Liquid Glass "N" design.

---

## [1.3.2] - 2026-11-17 — Announced & Replaced SKU Tracking, Configuration-Level Stock Targets & Compact UI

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

## [1.3.1] - 2026-11-17 — Presale Detection, Quick Monitor, Tri-Lingual Datacenters & MCP Enhancements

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

## [1.3.0] - Go 1.27 Single Static Binary, SQLite WAL Persistence & SSE Structured Logging

:::caution[Breaking Changes in v1.3.0]
`v1.3.0` introduces a single static Go binary architecture (`:8080`), embedded SQLite WAL storage (`/data/nexus.db` with **no automatic migration** from `<= v1.2.3` JSON state files), outbound-only notifications, and standardized English `slog` logging. Review the **Breaking Changes** below before upgrading from `<= v1.2.3`.
:::

### Breaking Changes

- **Container Port & Single-Volume Layout (`docker-compose.yml`)**:
  - Internal HTTP listening port changed from `:80` to `:8080` (`ports: ["20000:8080"]`); update any port mappings or reverse proxy targets from `:80` to `:8080`.
  - Consolidated persistent mounts into a single `./data:/data` volume and removed separate `logs`/`cache` mounts as well as legacy `BIND_HOST`, `DEBUG`, and `ENABLE_API_KEY_AUTH` environment variables.
- **Embedded SQLite WAL Storage (`/data/nexus.db` — Clean Data Directory Required)**:
  - Replaced standalone JSON state files with `/data/nexus.db`. There is **no automatic migration** from `<= v1.2.3` JSON files — upgrading from earlier releases requires initializing a clean `./data` directory and re-enrolling 2FA (TOTP) and OVHcloud API accounts.
- **Outbound-Only Notification Center**:
  - Removed inbound Telegram Webhook callback routes (`/api/telegram/*`) in favor of outbound-only push delivery (Telegram Bot API & SMTP Email) with optional `panelUrl` links.
- **Standardized English Structured Logging**:
  - Replaced localized unstructured logs with English `slog` entries (UTC RFC3339 timestamps) and SSE live streaming (`/api/logs/stream`).

### Changed

- **Go 1.27 Single Static Binary Architecture (`server/`)**:
  - Compiled into a single static Go 1.27 binary (`CGO_ENABLED=0`) powered by `net/http`, `chi/v5`, and `github.com/ovh/go-ovh` with the React SPA embedded directly via `//go:embed`.
  - Added native Slowloris and request-flood defenses (`ReadHeaderTimeout: 5s`, `ReadTimeout: 15s`, `WriteTimeout: 120s`, `IdleTimeout: 60s`, `2 MB` body cap) plus CSP headers and gzip compression natively on port `8080`.
- **Hardened Minimal Container (`~20 MB`, `su-exec` Non-Root Entrypoint, `PUID`/`PGID`)**:
  - 3-stage `Dockerfile` (`node:24-alpine` -> `golang:1.27-alpine` -> `alpine:3.24`) bundling `su-exec` and `/usr/local/bin/docker-entrypoint.sh` to automatically initialize `/data` (`0700`) and drop privileges in-place to `PUID:PGID` (default `65532:65532`, eliminating manual host `chown` prerequisites while supporting Kubernetes `runAsNonRoot: true`).
  - Simplified `docker-compose.yml` to map `"20000:8080"` with a **single host mount `./data:/data`** and optional `PUID`/`PGID` overrides.
- **Pure-Go SQLite WAL Database (`/data/nexus.db`)**:
  - Consolidated accounts, TOTP state, purchase queue, order history, stock/VPS subscriptions, SKU baseline & timeline, notification channels, MCP config/aliases/audit logs, and system logs into ACID SQLite (`modernc.org/sqlite`, `WAL` mode, `0700` dir / `0600` file).
  - Column-level `HKDF-SHA256` + `AES-256-GCM` encryption (`enc:v1:...`) for stored API credentials, bot tokens, SMTP passwords, and TOTP secrets, plus `SHA-256` hashing for MCP Bearer tokens and recovery codes.
- **Unified Quick-Order & Outbound-Only Notifications**:
  - Standardized quick-order procurement under `/api/orders/quick-order` (`auto_pay=false` and `waive_retractation_period=false` by default).
  - Streamlined the **Notification Center** as an outbound-only dispatcher (Telegram Bot API & SMTP Email) with a **Notification Language (`locale`: `en`, `fr`, `zh-CN`)** selector and container `TZ` support (default `UTC`).

### Added

- **Standardized English `log/slog` Hub & SSE Live Console (`/logs`)**:
  - Emits English structured logs across 14 canonical `source` modules (`server`, `http`, `auth`, `totp`, `vault`, `ovh`, `catalog`, `queue`, `stock-monitor`, `vps-monitor`, `sku-watcher`, `fleet`, `notify`, `mcp`) with automatic secret redaction.
  - Persists a **10,000-row rolling ring buffer** in SQLite (`system_logs`), streams real-time entries via **Server-Sent Events (`GET /api/logs/stream`)**, and supports **`.jsonl` / `.log` export** (`GET /api/logs/export`).
  - Upgraded `LogsPage.tsx` with tri-lingual UI, module/level/keyword filters, attribute pills, and browser-local timestamps.
- **`TRUSTED_PROXIES` IP Extraction & `TZ` Configuration**:
  - Added CIDR/IP allowlisting for `X-Forwarded-For` / `X-Real-IP` headers and container timezone configuration via `TZ` (default `UTC`).

---

## [1.2.3] - Responsive Layout Fix, First-Run API Onboarding, 2FA Status Sync & Docs SEO

### Fixed

- **Tailwind CSS v3 Selector Escaping & Sidebar Layout**:
  - Pinned `"postcss-selector-parser": "^6.1.6"` in `package.json` `overrides` (preventing resolution to `7.2.0`, which corrupted responsive selectors like `lg:block` and hid the desktop sidebar).
  - Added a sticky mobile/tablet header bar (`< 1024px`) in `Layout.tsx` so navigation is always accessible across all viewport widths.
- **First-Time Deployment OVH API Onboarding & Dismissible Notice**:
  - Added **OVH API Accounts (`/api-accounts`)** to the main sidebar and linked `/settings` and `APINotice` directly to `/api-accounts`, with one-click banner dismissal and a clear 2FA prerequisite callout.
- **2FA (TOTP) Status Synchronization**:
  - Standardized `totpEnabled` and `message` payloads across `/api/auth/totp/*` endpoints so newly bound 2FA immediately displays as **Enabled** without false-negative UI resets.

### Added

- **Documentation Portal SEO (`robots.txt` & `sitemap.xml`)**:
  - Added direct `/sitemap.xml` generation alongside `/sitemap-index.xml` with `<lastmod>` and `x-default` `hreflang` tags, refined `robots.txt` crawler rules, and configured `og:image` / `twitter:image` metadata.

---

## [1.2.2] - Dependency Baseline Updates & Dependabot Governance Hardening

### Changed

- Upgraded security and documentation dependencies (`@astrojs/starlight@^0.42.11` in `website/package.json`).
- Hardened `.github/dependabot.yml` ignore rules for `npm` (`/` and `/website`), explicitly locking major-version boundaries for `react` / `react-dom` (`<19.0.0`), `tailwindcss` (`<4.0.0`), and `recharts` (`<3.0.0`) while suppressing routine breaking `semver-major` PRs.

---

## [1.2.1] - AES-256-GCM At-Rest Vault, TOTP 2FA Gatekeeper, EU 14-Day Retraction Opt-In & Node 24 LTS

### Security

- **At-Rest Secret Encryption (`DATA_ENCRYPTION_KEY`)**:
  - Added a mandatory, independent `DATA_ENCRYPTION_KEY` environment variable (`>= 16` chars, fail-fast on startup if missing, weak, or identical to `API_SECRET_KEY`).
  - Encrypted all secrets at rest (`appKey`, `appSecret`, `consumerKey`, Telegram Bot tokens, SMTP passwords, TOTP seeds, and session secrets) using `HKDF-SHA256` + `AES-256-GCM` (`enc:v1:<nonce>:<ciphertext>`).
  - Persisted MCP Bearer tokens strictly as irreversible `SHA-256` `tokenHash` digests with redacted `maskedToken` previews.
- **TOTP Two-Factor Authentication (RFC 6238) & Tiered High-Risk Gatekeeper**:
  - Added native RFC 6238 TOTP 2FA with offline QR code enrollment, 30-second anti-replay window, and 8 single-use emergency recovery codes (`XXXX-XXXX`).
  - Enforced a global high-risk operation gatekeeper: **when 2FA is not enabled, all high-risk routes return `403 TOTP_SETUP_REQUIRED` and MCP `L3` (`operations`) is forcibly locked to `false`**.
  - Implemented two-tier step-up verification (`strict` fresh TOTP required on every call for OS reinstall, service termination, ownership transfer, API credential mutation, and 2FA disable; `sudo` 5-minute session window for server/VPS reboot, rescue mode, IPMI console, firewall/network changes, MCP governance, and enabling `auto_pay` / `waive_retractation_period`).
- **Consumer Protection & Payment Guardrails (`waiveRetractationPeriod` & `auto_pay`)**:
  - Changed `waiveRetractationPeriod` from enabled-by-default to an explicit opt-in defaulting to `false` (preserving the EU 14-day statutory right of withdrawal by default), with per-task dual switches (`auto_pay` + `waive_retractation_period`) in the WebUI and hardcoded `false` in MCP tools.

### Changed

- Upgraded container base images and CI workflow runtimes to **Node 24 LTS (`node:24-alpine`)** and upgraded GitHub Actions (`actions/setup-node@v7`, `docker/setup-buildx-action@v4`, `peter-evans/dockerhub-description@v5`) and npm dependencies (`lucide-react@^1.72.0`, `sonner@^2.0.8`, `autoprefixer@^10.6.2`, `@radix-ui/react-alert-dialog@^1.2.1`, `@radix-ui/react-tooltip@^1.4.1`, `wrangler@^4.160.1`, `qrcode@^1.5.4`), refining `.github/dependabot.yml` to target `develop` with grouped minor/patch updates.

---

## [1.2.0] - MCP AI Gateway, Bidirectional Privacy Shield & Unpaid Order Guardrails

### Added

- **Model Context Protocol (MCP) Streamable HTTP Gateway (`/api/mcp`)**:
  - Built-in JSON-RPC 2.0 Streamable HTTP endpoint inspired by `ovh/ovhcloud-cli`, disabled by default and authenticated via an isolated high-entropy Bearer Token (`nxs_mcp_...`) with per-IP brute-force protection.
  - **20 MCP Tools across 3 Configurable Permission Scopes**:
    - `L1 Read-Only` (`11 tools`): Obfuscated account profiles, dedicated servers, VPS instances, IP Edge Firewall rules, service expiration countdowns, order delivery tracking, live datacenter stock, and SKU watcher changes.
    - `L2 Unpaid Procurement` (`5 tools`): Two-step price quote and unpaid order creation (`order_quote` → `order_create_unpaid`), auto-order queue management, and stock monitor subscriptions.
    - `L3 Reversible Operations` (`4 tools`): Dedicated server / VPS hardware reboot, stuck IPMI session reset, and IP Edge Firewall / Anti-DDoS mitigation updates.
  - **L4 Hardcoded Financial & Destructive Redlines**:
    - Unconditionally locks `auto_pay = false` and `quantity = 1` in code for all MCP orders and queue tasks, enforces a rolling hourly order limit, and permanently blocks OS reinstallation, service termination, raw IPMI console URLs, and credential mutations.
- **Bidirectional Privacy Shield (`Balanced Mode`)**:
  - Automatically pseudonymizes OVH account IDs (`acct-01`), dedicated server hostnames (`bm-01`), VPS instances (`vps-01`), public IPs (`ip-01`, masked as `*.*.*.42`), and order IDs (`ord-01`), while stripping `orderPassword` payment/invoice links and PII from AI context.
- **MCP AI Gateway WebUI Console (`/mcp`) & Audit Event (`mcp.action`)**:
  - Added a dedicated **MCP AI Gateway** page under the System sidebar group with token rotation/revocation, L1–L3 scope switches, multi-account visibility whitelist, one-click client config generators (Claude Code, Claude Desktop, Cursor, Antigravity), alias mapping viewer, and real-time `mcp.action` Notification Center alerts.

---

## [1.1.1] - Test Dependency Security Patch

### Security

- Remediated upstream test-suite dependency advisory `CVE-2025-71176` (`GHSA-6w46-j5rx-g56g`).

---

## [1.1.0] - Security Hardening, Visual Architecture Diagrams & Documentation Polish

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

## [1.0.1] - Documentation Site & CI/CD Optimization

### Added

- **Official Documentation Site (`website/`)**:
  - Built a full tri-lingual (`en`, `fr`, `zh-CN`) documentation site powered by **Astro Starlight** and **Pagefind** static offline search (`https://ovh-nexus.ellery.me`).
  - Configured assets-only **Cloudflare Workers** deployment (`wrangler.jsonc`, `workers_dev: false`, `preview_urls: false`) with strict CSP and immutable asset caching (`_headers`).

### Changed

- **Repository Storefront & CI Triggers**:
  - Streamlined `README.md`, `docs/README.fr.md`, and `docs/README.zh-CN.md` with quick-start instructions and direct links to the documentation portal.
  - Added `paths-ignore` rules to `.github/workflows/dockerhub.yml` and excluded `website/` in `.dockerignore` so documentation-only commits do not trigger unnecessary Docker image builds.

---

## [1.0.0] - Initial Public Release

### Added

- **Dedicated Server & Cloud Fleet Control**:
  - Dedicated Server inventory, MRTG traffic graphs, IPMI/KVM remote access (`SOL`, `KVM`, `xterm.js`), and power/rescue management.
  - Automated OS reinstallation (`/dedicated/server/{serviceName}/install/start`) with custom hardware/software RAID, Proxmox VE ZFS profiles, and one-click SSH public key injection (`/me/sshKey`).
  - IP Edge Firewall (`/ip/{ip}/firewall`) rule management and permanent VAC Anti-DDoS mitigation toggle (`/ip/{ip}/mitigation`).
- **Purchased VPS Fleet Control**:
  - Live overview of purchased VPS instances (`/vps`), vCore/RAM/Disk allocations, IPv4/IPv6 addresses, operational status, and one-click reboot (`/vps/{serviceName}/reboot`).
- **Orders, Live Delivery Pipeline & Renewal Matrix**:
  - Official OVHcloud order sync (`/me/order`), invoice/payment links, and real-time 4-stage hardware delivery pipeline (`CREATING` → `VALIDATING` → `DELIVERING` → `INSTALLATION`).
  - Unified Dedicated Server and VPS expiration countdown matrix (`/serviceInfos`) with `<= 7d` critical and `<= 30d` warning indicators.
- **Live Availability Matrix, Catalog Service & Pricing**:
  - Public Eco + Baremetal catalog dictionary with 12h caching and deterministic fallback parser for unreleased SKUs.
  - Human-readable memory/storage formatting (`DDR4/DDR5 ECC`, `NVMe/SSD/SATA`, `Soft/HW RAID`) and exact configuration-level (`FQN`) monthly pricing with price sorting.
- **Public SKU Change Watcher**:
  - Zero-key background shelf watcher with silent baseline initialization, 2-round removal confirmation, >30% drop circuit breaker, and regional suffix deduplication.
- **Pluggable Notification Center**:
  - Multi-instance **Telegram Bot** and **SMTP Email** (`SSL/TLS`, `STARTTLS`, `Plain`, HTML templates) channels subscribing to fine-grained events (`stock.available`, `stock.unavailable`, `sku.changed`, `order.success`, `order.failed`, `order.delivered`, `service.expiring`).
- **Multi-Account, Security & Tri-Lingual UI**:
  - Multi-account registry (`ovh-eu`, `ovh-ca`, `ovh-us`) with `X-OVH-Account` isolation.
  - Mandatory `API_SECRET_KEY` validation, `HttpOnly` session cookies, brute-force rate limiting, secret masking (`****`), and `0600` data file permissions.
  - Built-in **English (`en`)**, **Français (`fr`)**, and **简体中文 (`zh-CN`)** localization and adaptive Light/Dark OVHcloud Blue themes.
