# Design System: OVH Nexus Documentation Portal

Design specification for the **OVH Nexus** tri-lingual documentation site (`https://ovh-nexus.ellery.me`), built with **Astro 7 + `@astrojs/starlight`** and themed in `website/src/styles/custom.css` and `website/src/components/SocialIcons.astro`. Mirrors the WebUI's OVHcloud Blue identity while optimizing for long-form technical reading, deployment tutorials, and multi-language (`en`, `fr`, `zh-CN`) navigation.

## 1. Visual Theme & Atmosphere

- **Visual Identity**: Clean, authoritative open-source developer documentation combining Astro Starlight's structured three-column reading layout with OVH Nexus's signature OVHcloud Royal Blue (`#0050D7` light / `#2563EB` dark) and deep navy-slate dark surfaces (`#090D16` / `#0F172A`).
- **Dual-Theme Reading Comfort**:
  - **Dark Mode (`:root`, default)**: Deep navy-carbon canvas (`#090D16`) with midnight slate navigation rails and callout containers (`#0F172A`), soft ice body copy (`#E2E8F0`), and luminous royal blue accents (`#2563EB`) accented by ice-blue highlights (`#BFDBFE`).
  - **Light Mode (`:root[data-theme='light']`)**: Crisp pure white reading canvas (`#FFFFFF`) with cool off-white sidebars (`#F8FAFC`), subtle slate borders (`#E2E8F0`), deep charcoal body copy (`#1E293B` / `#334155`), and OVHcloud Royal Blue (`#0050D7`) interactive highlights.
- **Editorial Tone**: Scannable, command-ready engineering handbook. Prioritizes 30-second Docker deployment onboarding, clear tabular reference matrices (environment variables, security controls, release changelogs), and frictionless switching across English, French, and Simplified Chinese.

## 2. Color Palette & Roles

### Primary Foundation

| Role | Dark Mode (`:root`) | Light Mode (`data-theme='light'`) | Starlight CSS Variable / Usage |
|---|---|---|---|
| **Page Canvas** | Deep Navy Carbon (`#090D16`) | Pure White (`#FFFFFF`) | `--sl-color-black`, `--sl-color-gray-7` — Main article & landing canvas |
| **Sidebar & Surface Well** | Midnight Slate (`#0F172A`) | Cool Off-White (`#F8FAFC`) | `--sl-color-gray-6` — Left nav rail, right TOC rail, code block frames, cards |
| **Structural Hairline** | Slate Border (`#1E293B`) | Slate Hairline (`#E2E8F0`) | `--sl-color-gray-5` — Header bottom divider, card borders, footer top rule, `.nexus-arch-diagram` border |
| **Muted Chrome / Icons** | Steel Slate (`#475569`) | Muted Silver (`#94A3B8`) | `--sl-color-gray-4` — Subtle dividers, disabled icons, scrollbar thumbs |

### Accent & Interactive

| Role | Dark Mode (`:root`) | Light Mode (`data-theme='light'`) | Starlight CSS Variable / Usage |
|---|---|---|---|
| **Primary Brand Accent** | OVH Luminous Blue (`#2563EB`) | OVHcloud Royal Blue (`#0050D7`) | `--sl-color-accent` — Primary hero CTA, active sidebar link, focus rings, footer link hover |
| **Accent Soft Container** | Deep Cobalt (`#0B2454`) | Soft Azure (`#DBEAFE`) | `--sl-color-accent-low` — Active sidebar pill tint, highlighted inline badge backgrounds |
| **Accent High-Contrast Text** | Ice Blue (`#BFDBFE`) | Deep Navy (`#00297A`) | `--sl-color-accent-high` — High-contrast accent text & links over `--sl-color-accent-low` |
| **Hero Emblem Glow** | `rgba(0, 80, 215, 0.35)` | `rgba(0, 80, 215, 0.35)` | `.hero > img` `drop-shadow(0 12px 28px ...)` — Soft royal blue depth behind the brand emblem |

### Typography & Text Hierarchy

| Role | Dark Mode (`:root`) | Light Mode (`data-theme='light'`) | Starlight CSS Variable / Usage |
|---|---|---|---|
| **Headings & Strong Ink** | Pure Off-White (`#F8FAFC`) | Deep Slate Ink (`#0F172A`) | `--sl-color-white` — Page titles, `h1`–`h4` headings, hovered utility icons |
| **Primary Reading Body** | Soft Ice (`#E2E8F0`) | Deep Charcoal (`#1E293B`) | `--sl-color-gray-1` — Primary prose paragraphs and list items |
| **Secondary Body / Links** | Light Slate (`#CBD5E1`) | Charcoal Slate (`#334155`) | `--sl-color-gray-2` — Footer links, card descriptions, secondary table cells |
| **Muted Metadata** | Cool Gray (`#94A3B8`) | Slate Secondary (`#475569`) | `--sl-color-gray-3` — Copyright footer, captions, inactive TOC links |

### Functional States (Starlight Admonitions)

| Admonition | Semantic Tone | Functional Role |
|---|---|---|
| **Note (`:::note`)** | OVH Blue (`--sl-color-accent`) | Release banners (`Latest Release: vX.Y.Z`), architectural context, operational defaults |
| **Tip (`:::tip`)** | Emerald / Green | Recommended Docker/proxy hardening flags and productivity shortcuts |
| **Caution (`:::caution`)** | Amber / Gold | Configuration pitfalls, port/cookie flags, reverse-proxy `TRUSTED_PROXIES` requirements |
| **Danger (`:::danger`)** | Rose / Red | Security-critical warnings (secret key rotation, exposing unauthenticated endpoints) |

## 3. Typography Rules

- **Prose Sans Stack**: Starlight's clean native system UI sans (`--sl-font`: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif) for fast zero-FOUT loading across English, French, and Simplified Chinese.
- **Technical Monospace Stack**: `--sl-font-mono` (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`) for shell commands, `.env` keys (`API_SECRET_KEY`, `DATA_ENCRYPTION_KEY`), Docker Compose blocks, OVH `planCode` names, and API endpoints.
- **Editorial Scale**:
  - **Splash Hero Title**: `48px`–`64px` (`clamp(2.5rem, 5vw, 4rem)`), weight `700`, line-height `1.1`, tight tracking.
  - **Doc Page Title (`h1`)**: `32px`–`40px`, weight `700`, line-height `1.2`.
  - **Section Heading (`h2`)**: `24px`–`28px`, weight `600`, line-height `1.3`, with anchor links (changelog `h2` headings also carry short version anchor IDs).
  - **Subsection (`h3` / `h4`)**: `18px`–`21px`, weight `600`, line-height `1.35`.
  - **Body Copy**: `16px` (`1rem`), weight `400`, line-height `1.7`, max readable measure ~`65ch`–`72ch` (`45rem` content column).
  - **Inline Code & Tables**: `14px` (`0.875rem`), line-height `1.5`–`1.6`.

## 4. Component Stylings

### Starlight Shell & Navigation
- **Top Header Bar**: Sticky full-width navigation header containing the OVH Nexus logo + site title on the left, **Pagefind Search** trigger in the center-right, and utility controls on the right: custom `SocialIcons.astro` (**GitHub** + theme-matched **locale-aware Changelog RSS icon** linking to `/rss.xml`, `/zh-cn/rss.xml`, or `/fr/rss.xml`), **Theme Switcher** (Auto / Dark / Light), and **Language Switcher** (`English` / `Français` / `简体中文`).
- **Left Documentation Sidebar**: 5 top-level collapsible sections (`Getting Started`, `Configuration`, `Feature Guides`, `Operations & Security`, `About`) translated across all 3 locales. Long French guide titles define concise `sidebar.label` frontmatter (`<= 27` chars) to prevent multi-line sidebar wrapping. Active item highlighted with `--sl-color-accent` pill/text contrast.
- **Right On-This-Page TOC**: Sticky outline tracking scroll position across `h2`/`h3` headings on desktop viewports (`>= 1152px`).

### Landing & Content Components
- **Landing Hero (`index.mdx`, `template: splash`)**: Two-column desktop hero pairing concise tagline copy and 3 actions (`Quick Start (30s)` primary blue pill CTA + `Browse Documentation` secondary outline CTA + `View on GitHub` minimal CTA) with the OVH Nexus emblem logo floating over a soft royal-blue drop shadow (`drop-shadow(0 12px 28px rgba(0, 80, 215, 0.35))`).
- **Clickable Guide Card Grid (`<CardGrid>` + `<LinkCard>`)**: Two-column clickable guide grids framed with `1px` `--sl-color-gray-5` borders and elevated `--sl-color-gray-6` fill, routing visitors directly from the splash homepage into core onboarding, fleet, procurement, MCP, and security guides across all 3 locales.
- **Guide Cross-Links (`Next Steps` / `Related Guides`)**: Every documentation page concludes with curated locale-matched cross-links so readers move seamlessly between deployment, credentials, 2FA security, features, and troubleshooting.
- **Full-Width Reference Tables**: Custom override `.sl-markdown-content table { display: table; width: 100%; }` ensures environment variable matrices, port tables, and security checklists span the full content column cleanly without cramped horizontal collapse.
- **Architecture Diagram Frame (`.nexus-arch-diagram`)**: Rounded `12px` container with `1px solid var(--sl-color-gray-5)` border, subtle `0 8px 24px rgba(15, 23, 42, 0.08)` elevation, and full-bleed responsive diagram image.
- **Minimal Landing Footer (`.nexus-home-footer`)**: Centered copyright + GitHub + AGPL-3.0 license line separated by a `1px` top border (`margin-top: 3.5rem`, `padding-top: 1.5rem`, `0.875rem` muted ink).

## 5. Layout Principles

- **Viewport & Columns**: Standard `1280×800` desktop documentation viewport.
  - **Splash Landing (`/`, `/zh-cn/`, `/fr/`)**: Full-width centered container (`max-width: 67.5rem`), no sidebars, generous vertical rhythm between Hero, staggered 2-column `CardGrid`, and footer.
  - **Documentation Pages (`/getting-started/*`, `/configuration/*`, `/features/*`, `/operations/*`, `/about/*`)**: Three-column desktop grid — left navigation sidebar (`~18.75rem`), centered main reading column (`~45rem` content width), and right On-This-Page TOC (`~18rem`).
- **Responsive Collapse**: Right TOC collapses into a mobile top dropdown below `72rem` (`1152px`); left sidebar collapses into a header menu drawer below `50rem` (`800px`); landing `CardGrid` stacks to single column on narrow viewports.
- **Spacing Rhythm**: `4px` / `8px` baseline; `1.5rem` (`24px`) vertical margin around diagrams, code blocks, and callouts; clear visual separation (`---` or `2rem+`) between changelog release versions.

## 6. Design System Notes for Stitch Generation

- **Atmosphere Keywords**: Technical developer documentation, Astro Starlight clean three-column grid, OVHcloud Royal Blue (`#0050D7` light / `#2563EB` dark), deep navy-slate dark mode (`#090D16` / `#0F172A`), crisp white light mode, high-scannability reference tables and copyable code blocks.
- **Canonical Palette Anchors**:
  - Dark: Canvas `#090D16`, Surface `#0F172A`, Border `#1E293B`, Heading `#F8FAFC`, Body `#E2E8F0`, Muted `#94A3B8`, Accent `#2563EB` / `#BFDBFE`.
  - Light: Canvas `#FFFFFF`, Surface `#F8FAFC`, Border `#E2E8F0`, Heading `#0F172A`, Body `#1E293B`, Muted `#475569`, Accent `#0050D7` / `#DBEAFE`.
- **Component Prompts for Future Prototypes**:
  1. *Docs Splash Landing*: A crisp technical documentation homepage with a sticky top bar (OVH Nexus emblem, Pagefind search box, GitHub + RSS icon pair, theme toggle, language selector), a two-column hero with a royal-blue drop-shadowed emblem and 3 actions (`Quick Start (30s)` primary pill, `Browse Documentation` secondary CTA, `View on GitHub`), followed by a 2-column grid of clickable `1px`-bordered `LinkCard` guide links.
  2. *Quick Start & Reference Article*: A Starlight three-column layout with 5 categorized sidebar groups on the left, copyable Docker Compose & `.env` code blocks and full-width configuration tables in the center, a blue `:::note` callout, and a sticky right-hand table of contents.
  3. *Changelog Timeline*: A reverse-chronological Keep-a-Changelog article featuring a top blue `Latest Release` callout, clear `vX.Y.Z` section anchors with categorized bullets (`Security & Dependencies`, `Fixed`, `CI & Tooling`), and a prominent header RSS feed icon beside GitHub.
