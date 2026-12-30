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
| **Primary Brand Accent** | OVHcloud Royal Blue (`#0050D7`) | OVH Luminous Blue (`#3B82F6`) | `--ovh-accent`, `--primary`, `--ring` — Primary CTAs, active nav indicator, focus rings, links |
| **Active Tint Fill** | Soft Azure (`#DBEAFE` / `10%` accent) | Deep Blue Tint (`rgba(59,130,246,0.10)`) | `--sidebar-accent`, `.cyber-badge` — Active nav item pill, version/zone badges |
| **Secondary Sky Telemetry** | Sky Telemetry (`#0284C7`) | Luminous Sky (`#38BDF8`) | `--ovh-neon` — Secondary data highlights and chart/metric accents |
| **Tertiary Cobalt / Indigo** | Royal Cobalt (`#2563EB`) | Electric Indigo (`#6366F1`) | `--ovh-neon-alt` — Top accent hairline gradient and secondary category highlights |
| **High-Priority Highlight** | Crimson Rose (`#E11D48`) | Bright Rose (`#F43F5E`) | `--ovh-highlight` — Urgent alerts, logout hover, destructive highlights |

### Typography & Text Hierarchy

| Role | Light Mode (`html.light`) | Dark Mode (`html.dark`) | CSS Token / Usage |
|---|---|---|---|
| **Primary Ink** | Deep Slate Ink (`#0F172A`) | Crisp White (`#FAFAFA`) | `--ovh-text`, `--foreground` — Headings, primary metrics, table cell values, form inputs |
| **Secondary / Metadata Ink** | Slate Muted (`#64748B`) | Zinc Muted (`#A1A1AA`) | `--ovh-muted`, `--muted-foreground` — Table headers, helper descriptions, timestamps, inactive nav labels |
| **Accent Action Text** | OVHcloud Royal Blue (`#0050D7`) | OVH Luminous Blue (`#3B82F6`) | Links, active route labels, interactive inline actions |
| **Inverse On-Accent Ink** | Pure White (`#FFFFFF`) | Pure White (`#FFFFFF`) | `--primary-foreground` — Labels on primary solid buttons and active segmented toggles |

### Functional Status States

| State | Light Mode | Dark Mode | Functional Role |
|---|---|---|---|
| **In Stock / Connected / Healthy** | Emerald (`#059669`, dot `#10B981`) | Bright Emerald (`#34D399`, dot `#10B981`) | `.status-available`, `1H-high` / `1H-low` instant stock, connected OVH API dot, completed order |
| **Pending / Warning / Unknown** | Amber (`#D97706`, tint `rgba(245,158,11,0.05)`) | Luminous Amber (`#FBBF24`, border `amber-500/30`) | `.status-unknown`, `24H`–`72H` delayed delivery, `APINotice` unconfigured banner, paused queue |
| **Unavailable / Error / Destructive** | Rose (`#E11D48`) / Red (`#EF4444`) | Bright Rose (`#FB7185`) / Red (`#F87171`) | `.status-unavailable`, `--destructive`, out-of-stock datacenter cells, failed procurement attempts |
| **Promotion / Special Badge** | Deep Indigo (`#4338CA`) / Amber | Soft Indigo (`#818CF8`) / Amber | Active catalog promotion tags, presale generation badges, newly listed SKU indicators |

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
- **Primary Button (`.cyber-button-primary`, `Button`)**: Solid `--ovh-accent` (`#0050D7` light / `#3B82F6` dark) fill, `#FFFFFF` label, `1px` transparent border, `6px` (`rounded-md`) radius, `px-3.5 py-2` (or `h-10 px-4`), `hover:opacity-90`, `active:scale-[0.98]`, `disabled:opacity-40`.
- **Secondary / Utility Button (`.cyber-button`)**: `--ovh-surface` fill, `1px solid --ovh-grid` border, `--ovh-text` label, `6px` radius, `px-3 py-2`; hover shifts border to `accent/60`, fill to `accent/10`, and text to `--ovh-accent`.
- **Panels & Cards (`.cyber-panel`, `.cyber-card`, `Card`)**: `--ovh-surface` background, `1px solid --ovh-grid` border, `8px` (`rounded-lg`, `--radius: 0.5rem`) radius, `shadow-sm`, `overflow-hidden`. Standard internal padding is `16px` (`p-4`) for operational panels, `24px` (`p-6`) for structured cards, and `32px` (`p-8`) for the centered `PasswordGate` authentication card (`max-w-md`).
- **Navigation Sidebar (`Sidebar.tsx`)**: Fixed `288px` (`w-72`) left rail on `--ovh-surface` with `1px` right hairline. Organized into 4 uppercase muted groups (`Overview`, `Fleet`, `Procurement`, `System`). Active route uses a `4px` left vertical accent bar (`w-1 h-5 rounded-r-full bg-cyber-accent`), `accent/10` fill, `accent/25` border, and `font-semibold` accent ink. Footer houses the API status dot, segmented Theme (`Light` / `Dark` / `System`) and Language (`EN` / `FR` / `中文`) switchers inside `1px` bordered trays, OVH account/zone selector, and full-width Logout button.
- **Inputs & Form Controls (`.cyber-input`)**: `--ovh-surface` background, `1px solid --ovh-grid` border, `6px` (`rounded-md`) radius, `px-3 py-2` (`py-2.5` in auth forms), muted placeholder at `75%` opacity; focus transitions border to `--ovh-accent` with a `2px` ring at `20%` accent opacity (`ring-cyber-accent/20`).
- **Data Tables (`.cyber-table`)**: Uppercase `12px` muted headers with `1px` bottom `--ovh-grid` divider (`pb-2.5`), data rows padded `py-3` with `70%` opacity `--ovh-grid` separators for calm horizontal scanning.
- **Banners & Toasts (`APINotice`, Sonner)**: Contextual notices wrap inside `.cyber-panel` tinted with semantic border/fill (e.g., `border-amber-500/30 bg-amber-500/5` with icon + inline CTA + dismiss button). Sonner toasts adapt strictly to `--ovh-surface`, `--ovh-grid`, and `--ovh-text`.

### Domain-Specific Components
- **Datacenter Label & Stock Availability Matrix (`DCLabel`, `OVHAvailabilityPage`)**: Compact localized datacenter tags (`GRA`, `SBG`, `RBX`, `FRA`, `BHS`, `SGP`, `SYD`) paired with full region tooltips. Availability cells differentiate instant delivery (`1H-high` / `1H-low` in Emerald), delayed delivery (`24H` / `72H` / `240H` in Amber), and unavailable (`unavailable` in muted Rose) alongside monospace `planCode` names, decoded RAM/storage specs, presale tags, and exact monthly/setup pricing.
- **Procurement Queue & Monitor Cards (`QueuePage`, `MonitorPage`, `CatalogPromoBanner`)**: Structured status cards pairing monospace hardware specs, target datacenter chips, retry counters/intervals, and explicit status badges (`running`, `pending`, `paused`, `completed`, `failed`) with direct pause/resume/cancel controls and collapsible campaign promo banners.

## 5. Layout Principles

- **Viewport & Grid Standard**: Designed around a `1280×800` desktop operational canvas (`container mx-auto max-w-7xl`, expanding up to `1400px` at `2xl`). Base spatial rhythm uses a `4px` / `8px` grid (`gap-2`, `gap-3`, `gap-4`, `gap-6`, `space-y-5`).
- **App Shell Geometry**:
  - **Desktop (`>= 1024px`, Tailwind `lg:`)**: Permanent fixed left sidebar (`288px` / `w-72`), `1px` top brand gradient hairline, scrollable main column (`lg:ml-72 py-6 px-4 sm:px-6`).
  - **Compact / Mobile (`< 1024px`)**: Sidebar collapses into an edge-swipeable (`24px` left edge gesture) slide-over drawer (`-290px` → `0`) paired with a `56px` (`h-14`) sticky frosted header (`bg-cyber-surface/95 backdrop-blur`) displaying menu toggle, brand emblem, and compact API status pill. Interactive buttons and links enforce a minimum `40px` height below `640px` (`max-sm`).
- **Authentication Gate (`PasswordGate`)**: Full-viewport centered single-card layout (`max-w-md`) over the `.cyber-grid-bg` canvas with top-right floating theme and tri-lingual (`EN`/`FR`/`中文`) controls and seamless transition into TOTP 2FA verification.

## 6. Design System Notes for Stitch Generation

- **Atmosphere Keywords**: Calm enterprise cloud console, OVHcloud Royal Blue (`#0050D7` light / `#3B82F6` dark), crisp `1px` structural hairlines, cool dot-grid canvas (`#F8FAFC` light / `#09090B` dark), tabular monospace telemetry, high-density operational scannability, zero decorative clutter.
- **Canonical Palette Anchors**:
  - Light: Canvas `#F8FAFC`, Surface `#FFFFFF`, Inset `#F1F5F9`, Border `#E2E8F0`, Ink `#0F172A`, Muted `#64748B`, Primary `#0050D7`.
  - Dark: Canvas `#09090B`, Surface `#121215`, Inset `#18181B`, Border `#27272A`, Ink `#FAFAFA`, Muted `#A1A1AA`, Primary `#3B82F6`.
  - Semantic: Available Emerald `#059669` / `#34D399`, Warning Amber `#D97706` / `#FBBF24`, Unavailable Rose `#E11D48` / `#FB7185`.
- **Component Prompts for Future Prototypes**:
  1. *Availability Matrix Row*: A `1px` bordered white (`#FFFFFF`) or obsidian (`#121215`) panel row featuring a bold commercial model name beside a monospace `planCode` pill, concise RAM/NVMe specs, tabular monthly pricing, and color-coded datacenter stock chips (`1H` emerald, `24H` amber, `unavailable` muted rose) with a single-click monitor/queue CTA.
  2. *Operational KPI & Queue Card*: A clean `8px`-rounded `.cyber-panel` with an uppercase `11px` muted metric label, bold tabular numeric count, subtle status dot, and compact action rows separated by `1px` hairlines—never heavy drop shadows or glowing neon borders.
  3. *Multi-Locale Resilience*: Reserve comfortable horizontal breathing room in navigation tabs, buttons, and filter pills so longer French (`fr`) strings and CJK (`zh-CN`) characters align cleanly without truncation or line-wrap overflow.
