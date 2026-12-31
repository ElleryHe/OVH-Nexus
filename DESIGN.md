# Design System: OVH Nexus WebUI

Design specification for the **OVH Nexus** self-hosted OVHcloud infrastructure control, real-time stock monitoring, and automated procurement console (`React 19 + TypeScript + Tailwind CSS + shadcn/ui`). Supports first-class **Light Mode** (`html.light`) and **Dark Mode** (`html.dark`) sharing a unified OVHcloud Blue identity and semantic token architecture defined in `src/index.css` and `tailwind.config.ts`.

## 1. Visual Theme & Atmosphere

- **Visual Identity**: High-precision, calm enterprise infrastructure console inspired by OVHcloud's official royal blue identity paired with crisp technical telemetry. Prioritizes high-density scannability for hardware specs, datacenter availability codes, pricing, and automated procurement queues over decorative spectacle.
- **Dual-Theme Materiality**:
  - **Light Mode (Default when system is light)**: Crisp pure white cards (`#FFFFFF`) resting on a cool off-white canvas (`#F8FAFC`) textured with a subtle `24×24px` `1px` radial dot grid (`#E2E8F0`) and anchored by OVHcloud Royal Blue (`#0050D7`).
  - **Dark Mode (Carbon Telemetry)**: True neutral carbon black canvas (`#09090B`) with elevated obsidian panels (`#121215`), subtle neutral zinc hairlines (`#27272A`), and luminous blue accents (`#3B82F6`) tuned for extended dark-room operations without neon glare.
- **Surface Discipline**: Flat structural elevation built on `1px` hairlines (`--ovh-grid`), low-contrast inset surfaces (`--ovh-dark`), and restrained `shadow-sm` depth—avoiding heavy glassmorphism blur stacks, glowing text shadows, or ungrounded floating pills.

## 2. Color Palette & Roles

### Primary Foundation

| Role | Light Mode (`html.light`) | Dark Mode (`html.dark`) | CSS Token / Usage |
|---|---|---|---|
| **Canvas Background** | Cool Off-White (`#F8FAFC`) | Carbon Black (`#09090B`) | `--ovh-bg`, `--background` — App shell canvas & dot-grid base |
| **Card / Panel Surface** | Pure White (`#FFFFFF`) | Obsidian Panel (`#121215`) | `--ovh-surface`, `--card`, `--popover` — Panels, dialogs, cards, sidebar |
| **Sidebar Surface** | Pure White (`#FFFFFF`) | Deep Obsidian (`#0B0B0D`) | `--sidebar-background` — Left desktop navigation rail (`288px`) |
| **Inset / Recessed Surface** | Slate Mist (`#F1F5F9`) | Zinc Inset (`#18181B`) | `--ovh-dark`, `--secondary`, `--muted` — Code chips, table zebra/inset wells, secondary fills |
| **Structural Hairline Border** | Cool Slate (`#E2E8F0`) | Zinc Hairline (`#27272A`) | `--ovh-grid`, `--border`, `--input` — `1px` panel borders, dividers, dot-grid points |

### Accent & Interactive

| Role | Light Mode (`html.light`) | Dark Mode (`html.dark`) | CSS Token / Usage |
|---|---|---|---|
| **Primary Brand Accent (Ink & Borders)** | OVHcloud Royal Blue (`#0050D7`, `>= 7.3:1`) | OVH Luminous Blue (`#60A5FA`, `>= 7.5:1`) | `--ovh-accent`, `--ovh-accent-text`, `--ring` — Links, active nav text/borders, focus rings |
| **Primary Solid CTA Fill** | OVHcloud Royal Blue (`#0050D7`, `>= 7.3:1` w/ `#FFF`) | Deep Cobalt (`#2563EB`, `>= 5.17:1` w/ `#FFF`) | `--ovh-accent-solid`, `.cyber-button-primary` — Solid primary buttons and active segmented toggles with `#FFFFFF` ink |
| **Active Tint Fill** | Soft Azure (`#DBEAFE` / `10%` accent) | Deep Blue Tint (`rgba(96,165,250,0.10)`) | `--sidebar-accent`, `.cyber-badge` — Active nav item pill, version/zone badges |
| **Secondary Sky Telemetry** | Sky Telemetry (`#0284C7`) | Luminous Sky (`#38BDF8`) | `--ovh-neon` — Secondary data highlights and chart/metric accents |
| **Tertiary Cobalt / Indigo** | Royal Cobalt (`#2563EB`) | Luminous Indigo (`#818CF8`) | `--ovh-neon-alt` — Top accent hairline gradient and secondary category highlights |
| **High-Priority Highlight** | Crimson Rose (`#BE123C`, `>= 6.2:1`) | Bright Rose (`#FB7185`) | `--ovh-highlight` — Urgent alerts, logout hover, destructive highlights |

### Typography & Text Hierarchy

| Role | Light Mode (`html.light`) | Dark Mode (`html.dark`) | CSS Token / Usage |
|---|---|---|---|
| **Primary Ink** | Deep Slate Ink (`#0F172A`) | Crisp White (`#FAFAFA`) | `--ovh-text`, `--foreground` — Headings, primary metrics, table cell values, form inputs |
| **Secondary / Metadata Ink** | Slate Muted (`#475569`, `>= 6.5:1`) | Zinc Muted (`#A1A1AA`) | `--ovh-muted`, `--muted-foreground` — Table headers, helper descriptions, timestamps, tinted chips, inactive nav labels |
| **Accent Action Text** | OVHcloud Royal Blue (`#0050D7`) | OVH Luminous Blue (`#60A5FA`) | `--ovh-accent-text` — Links, active route labels, interactive inline actions |
| **Inverse On-Accent Ink** | Pure White (`#FFFFFF`) | Pure White (`#FFFFFF`) | `--primary-foreground` — Labels on `--ovh-accent-solid` buttons and active segmented toggles |

### Functional Status States (WCAG AA Calibrated)

| State | Light Mode | Dark Mode | Functional Role / Token |
|---|---|---|---|
| **Instant Stock / Connected (`1H-high`, `1H-low`)** | Emerald-700/900 (`#047857` / `#064E3B`) | Emerald-200/300 (`#A7F3D0` / `#6EE7B7`) | `--ovh-status-success`, `.status-available`, high-emphasis instant delivery badges, connected OVH API dot |
| **Short Delay / Info (`24H`, Completed)** | Sky-800/900 (`#075985` / `#0C4A6E`) | Sky-200/300 (`#BAE6FD` / `#7DD3FC`) | `--ovh-status-info`, `24H` availability cells, completed procurement queue status |
| **Medium Delay / Pending (`72H`, `240H`)** | Amber-800/900 (`#92400E`) / Orange-900 | Amber-200/300 (`#FCD34D`) / Orange-200 | `--ovh-status-warning`, `.status-unknown`, `72H` / `240H` delayed delivery, `APINotice`, pending/paused queue |
| **Extended Delay (`480H`) / Promotions** | Indigo-900 (`#312E81`) / `#4338CA` | Indigo-200 (`#C7D2FE`) / `#818CF8` | `480H` availability tier, active catalog promotion tags, presale badges |
| **Out of Stock / Unavailable (`Out`)** | Neutral Slate (`#334155` on `#F1F5F9`) | Neutral Zinc (`#A1A1AA` on `#18181B`) | Muted neutral `unavailable` / `unknown` datacenter cells so real stock and errors stand out |
| **Failed / Destructive / Error** | Rose-700 (`#BE123C`, `>= 6.2:1`) | Rose-300 (`#FDA4AF`) | `--ovh-status-danger`, `.status-unavailable`, `--destructive`, failed procurement attempts |

## 3. Typography Rules

- **Primary UI Font Stack (`font-cyber`, `body`)**: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif`. Optimized for balanced legibility across English (`en`), French (`fr`), and Simplified Chinese (`zh-CN`) interfaces.
- **Technical Monospace Stack (`code`, `pre`, `font-mono`)**: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`. Mandatory for OVH `planCode` identifiers, datacenter codes (`GRA`, `SBG`, `RBX`, `BHS`), monthly prices and setup fees (with `tabular-nums`), TOTP 2FA codes (`tracking-widest`), IP addresses, and live SSE logs.
- **Type Scale & Weights**:
  - **Page Display (`h1`)**: `30px` (`1.875rem`), weight `600`–`700`, line-height `1.35`, tracking `-0.025em` (`tracking-tight`).
  - **Section Heading (`h2`)**: `24px` (`1.5rem`), weight `600`, line-height `1.35`, tracking `-0.025em`.
  - **Panel / Card Title (`h3`)**: `20px` (`1.25rem`), weight `600`, line-height `1.35`.
  - **Subheading (`h4` / `h5` / `h6`)**: `18px` / `16px` / `15px`, weight `600`, line-height `1.35`.
  - **Body & Table Cells**: `15px` (`0.9375rem`), weight `400`, line-height `1.6`, tracking `0.01em`, antialiased.
  - **Interactive Controls (Buttons, Inputs, Labels)**: `14px`–`15px` (`text-sm` / `0.9375rem`), weight `500`, line-height `1.5`.
  - **Table Headers & Nav Group Headers**: `11px`–`12px` (`text-[11px]` / `text-xs`), weight `600`, `uppercase`, `tracking-wider` (`0.05em`), muted ink (`--ovh-muted`).
  - **Micro Metadata & Badges**: `10px`–`12px`, weight `500`–`600` (version pill, OVH zone tag, timestamps).

## 4. Component Stylings

### Core UI Primitives
- **Primary Button (`.cyber-button-primary`, `Button`)**: Solid `--ovh-accent-solid` (`#0050D7` light / `#2563EB` dark) fill, `#FFFFFF` label (`>= 4.5:1` WCAG AA in both themes), `1px` transparent border, `6px` (`rounded-md`) radius, `px-3.5 py-2` (or `h-10 px-4`), `hover:opacity-90`, `active:scale-[0.98]`, `disabled:opacity-40`.
- **Secondary / Utility Button (`.cyber-button`)**: `--ovh-surface` fill, `1px solid --ovh-grid` border, `--ovh-text` label, `6px` radius, `px-3 py-2`; hover shifts border to `accent/60`, fill to `accent/10`, and text to `--ovh-accent`.
- **Panels & Cards (`.cyber-panel`, `.cyber-card`, `Card`)**: `--ovh-surface` background, `1px solid --ovh-grid` border, `8px` (`rounded-lg`, `--radius: 0.5rem`) radius, `shadow-sm`, `overflow-hidden`. Standard internal padding is `16px` (`p-4`) for operational panels, `24px` (`p-6`) for structured cards, and `32px` (`p-8`) for the centered `PasswordGate` authentication card (`max-w-md`).
- **Navigation Sidebar (`Sidebar.tsx`)**: Fixed `288px` (`w-72`) left rail on `--ovh-surface` with `1px` right hairline. Organized into 4 uppercase muted groups (`Overview`, `Fleet`, `Procurement`, `System`). Active route uses a `4px` left vertical accent bar (`w-1 h-5 rounded-r-full bg-cyber-accent`), `accent/10` fill, `accent/25` border, and `font-semibold` accent ink. Footer houses the API status dot, segmented Theme (`Light` / `Dark` / `System`) and Language (`EN` / `FR` / `中文`) switchers inside `1px` bordered trays, OVH account/zone selector, and full-width Logout button.
- **Inputs & Form Controls (`.cyber-input`)**: `--ovh-surface` background, `1px solid --ovh-grid` border, `6px` (`rounded-md`) radius, `px-3 py-2` (`py-2.5` in auth forms), muted placeholder at `75%` opacity; focus transitions border to `--ovh-accent` with a `2px` ring at `20%` accent opacity (`ring-cyber-accent/20`).
- **Data Tables (`.cyber-table`)**: Uppercase `12px` muted headers with `1px` bottom `--ovh-grid` divider (`pb-2.5`), data rows padded `py-3` with `70%` opacity `--ovh-grid` separators for calm horizontal scanning.
- **Banners & Toasts (`APINotice`, Sonner)**: Contextual notices wrap inside `.cyber-panel` tinted with semantic border/fill (e.g., `border-amber-500/30 bg-amber-500/5` with icon + inline CTA + dismiss button). Sonner toasts adapt strictly to `--ovh-surface`, `--ovh-grid`, and `--ovh-text`.

### Domain-Specific Components
- **Datacenter Label & 8-Tier Availability Matrix (`DCLabel`, `AvailabilityBadge`, `src/lib/availabilityTiers.ts`, `OVHAvailabilityPage`)**: Compact localized datacenter tags (`GRA`, `SBG`, `RBX`, `FRA`, `BHS`, `SGP`, `SYD`) paired with full region tooltips. Shared 8-tier SLA cells distinguish instant delivery (`1H-high` / `1H-low` in Emerald), delayed delivery (`24H` Sky, `72H` Amber, `240H` Orange, `480H` Indigo), and unavailable (`Out` in muted Slate/Zinc) alongside monospace `planCode` names, decoded RAM/storage specs, presale tags, and exact monthly/setup pricing. The `/availability` view suppresses `APINotice`, surfaces inline header summary pills, defaults the SKU timeline to collapsed, and uses a compact 2-row desktop filter bar (mobile filter drawer below `lg`) so server cards appear above the fold at `1280×800`.
- **Queue-First Procurement & Stock Monitor Cards (`QueuePage`, `MonitorPage`, `CatalogPromoBanner`)**: `/queue` prioritizes active tasks above the fold with clickable status KPI filter chips, 3-tier progress cards (progress bar, live 1-second retry countdown, localized `QUEUE_STATUS_META` badges, explicit failure counts), and a slide-over task creation/edit drawer with theme-aware datacenter selector cards. `/monitor` suppresses `APINotice`, flattens engine status and inline KPI chips (`Subscriptions`, `Check Interval`, `Known Servers`, Start/Stop toggle) into a single horizontal control bar above the collapsible SKU timeline and subscription list, and uses `AvailabilityBadge` for both live chips and stock change history transitions.

## 5. Layout Principles

- **Viewport & Grid Standard**: Designed around a `1280×800` desktop operational canvas (`container mx-auto max-w-7xl`, expanding up to `1400px` at `2xl`). Base spatial rhythm uses a `4px` / `8px` grid (`gap-2`, `gap-3`, `gap-4`, `gap-6`, `space-y-5`).
- **App Shell Geometry**:
  - **Desktop (`>= 1024px`, Tailwind `lg:`)**: Permanent fixed left sidebar (`288px` / `w-72`), `1px` top brand gradient hairline, scrollable main column (`lg:ml-72 py-6 px-4 sm:px-6`).
  - **Compact / Mobile (`< 1024px`)**: Sidebar collapses into an edge-swipeable (`24px` left edge gesture) slide-over drawer (`-290px` → `0`) paired with a `56px` (`h-14`) sticky frosted header (`bg-cyber-surface/95 backdrop-blur`) displaying menu toggle, brand emblem, and compact API status pill. Minimum `40px` touch heights below `640px` (`max-sm`) are scoped strictly to `.cyber-button`, `.cyber-button-primary`, `.cyber-action-btn`, `.cyber-icon-btn` (`40×40px`), and `.mobile-menu-item` so compact inline badges stay crisp on `390px` viewports while all operational card controls remain mis-tap safe.
- **Authentication Gate (`PasswordGate`)**: Full-viewport centered single-card layout (`max-w-md`) over the `.cyber-grid-bg` canvas with top-right floating theme and tri-lingual (`EN`/`FR`/`中文`) controls and seamless transition into TOTP 2FA verification.

## 6. Design System Notes for Stitch Generation

- **Atmosphere Keywords**: Calm enterprise cloud console, OVHcloud Royal Blue (`#0050D7` light / `#2563EB` solid & `#60A5FA` text dark), crisp `1px` structural hairlines, cool dot-grid canvas (`#F8FAFC` light / `#09090B` dark), tabular monospace telemetry, high-density operational scannability, zero decorative clutter.
- **Canonical Palette Anchors**:
  - Light: Canvas `#F8FAFC`, Surface `#FFFFFF`, Inset `#F1F5F9`, Border `#E2E8F0`, Ink `#0F172A`, Muted `#475569`, Primary `#0050D7`.
  - Dark: Canvas `#09090B`, Surface `#121215`, Inset `#18181B`, Border `#27272A`, Ink `#FAFAFA`, Muted `#A1A1AA`, Primary Solid `#2563EB` / Primary Text `#60A5FA`.
  - Semantic (WCAG AA): `1H` Emerald `#047857` / `#6EE7B7`, `24H` Sky `#075985` / `#7DD3FC`, `72H` Amber `#92400E` / `#FCD34D`, `240H` Orange, `480H` Indigo, `Out` Muted Slate/Zinc, Error Rose `#BE123C` / `#FDA4AF`.
- **Component Prompts for Future Prototypes**:
  1. *Availability Matrix Row*: A `1px` bordered white (`#FFFFFF`) or obsidian (`#121215`) panel row featuring a bold commercial model name beside a monospace `planCode` pill, concise RAM/NVMe specs, tabular monthly pricing, and 8-tier datacenter stock chips (`1H` emerald, `24H` sky, `72H` amber, `240H` orange, `480H` indigo, `Out` muted slate/zinc) with a single-click monitor/queue CTA.
  2. *Operational KPI & Queue Card*: A clean `8px`-rounded `.cyber-panel` with clickable status filter pills, 3-tier progress bar + live 1s retry countdown, explicit failure count, and compact action rows separated by `1px` hairlines—never heavy drop shadows or glowing neon borders.
  3. *Multi-Locale Resilience*: Reserve comfortable horizontal breathing room (`min-w-0`, `flex-wrap`) in navigation tabs, buttons, and filter pills so longer French (`fr`) strings and CJK (`zh-CN`) characters align cleanly without truncation or overflow on `390px` mobile and `1280px` desktop viewports.
