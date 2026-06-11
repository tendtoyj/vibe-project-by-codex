---
id: dailyroll
name: 데일리롤
country: KR
category: photo-reflection
homepage: null
primary_color: "#04c584"
logo:
  type: text
  slug: "데일리롤"
verified: "2026-06-11"
omd: "0.1"
ds:
  name: Dailyroll Design System
  url: null
  type: brandfit
  description: Dailyroll design system adapted from a reference visual system. Visual tokens are retained; brand voice, naming, and UI copy are rewritten from docs/brandvoice.md.
  og_image: null
runtime_deps:
  icons: "@phosphor-icons/react"
  fonts: [Pretendard]
tokens:
  source: reference-retained-brandfit
  extracted: "2026-06-11"
  colors:
    primary: "#04c584"
    primary-hover: "#10df99"
    brand: "#04c584"
    canvas: "#ffffff"
    foreground: "#2b2b2b"
    muted: "#7b7b7b"
    on-primary: "#ffffff"
    surface-alt: "#fbfbfb"
    surface-neutral: "#f5f5f5"
    body: "#434444"
    placeholder: "#999999"
    disabled: "#acacac"
    hairline: "#e1e1e1"
    mint-tint: "#f3fdfa"
    error: "#fe493d"
    error-soft: "#ff8a84"
    warning: "#fd8700"
    warning-deep: "#f56200"
    info: "#0099ff"
    success: "#04c584"
    chart-1: "#34464b"
    chart-2: "#5c818a"
    chart-3: "#1c6c73"
    chart-4: "#a7c7cf"
  typography:
    family: { sans: "Pretendard" }
    hero-display:     { size: 52, weight: 700, lineHeight: 1.23, tracking: -1, use: "Largest landing headline; Pretendard only" }
    display-lg:       { size: 48, weight: 700, lineHeight: 1.2, tracking: -1, use: "Secondary hero" }
    display:          { size: 44, weight: 700, lineHeight: 1.25, tracking: -1, use: "Section-opening figures (roll counts, monthly summaries)" }
    section-heading:  { size: 36, weight: 700, lineHeight: 1.3, tracking: -0.5, use: "Marketing section titles" }
    h1:               { size: 28, weight: 700, lineHeight: 1.14, use: "In-app section titles" }
    h2:               { size: 24, weight: 700, lineHeight: 1.17, use: "Card titles, panel headings" }
    h3:               { size: 20, weight: 700, lineHeight: 1.2, use: "Sub-card headings" }
    subhead:          { size: 18, weight: 700, lineHeight: 1.3, use: "Featured-button text, key callouts" }
    body-lg:          { size: 16, weight: 500, lineHeight: 1.5, use: "Standard reading text on archive and reflection screens" }
    body:             { size: 14, weight: 500, lineHeight: 1.34, use: "Default body text; 500 not 400" }
    body-tight:       { size: 13, weight: 500, lineHeight: 1.34, use: "Compact labels" }
    caption:          { size: 12, weight: 500, lineHeight: 1.34, use: "Metadata, helper text" }
    caption-sm:       { size: 10, weight: 500, lineHeight: 1, use: "Smallest helper labels" }
    button:           { size: 16, weight: 700, lineHeight: 1, tracking: -1, use: "Primary CTAs are 700; keep copy gentle" }
    count-number:     { size: 24, weight: 700, lineHeight: 1, use: "Photo counts, month counts, and archive totals" }
  spacing: { xs: 4, sm: 8, md: 16, base: 16, lg: 24, xl: 32, xxl: 48, section: 64 }
  rounded: { sm: 2, md: 4, lg: 8, full: 9999 }
  shadow:
    soft: "rgba(0,0,0,0.08) 0px 1px 1px 0px"
    standard: "rgba(0,0,0,0.12) 0px 2px 5px 0px"
    elevated: "rgba(0,0,0,0.15) 0px 4px 9px 0px"
    modal: "rgba(0,0,0,0.19) 0px 17px 50px 0px"
  components_harvested: true
  components:
    button-primary: { type: button, bg: "#04c584", fg: "#ffffff", radius: "2px", height: "42px", padding: "12px 24px", font: "16px / 700", hover: "bg #10df99 (lightens)", use: "Primary CTA on photo-pick and reflection flows" }
    button-primary-large: { type: button, bg: "#04c584", fg: "#ffffff", radius: "2px", height: "56px", padding: "16px 32px", font: "18px / 700", hover: "bg #10df99", use: "Hero CTA on landing surfaces" }
    button-ghost: { type: button, bg: "#ffffff", fg: "#04c584", border: "1px solid #04c584", radius: "2px", padding: "12px 24px", font: "16px / 700", hover: "bg #f3fdfa mint tint", use: "Secondary action paired with primary" }
    button-neutral: { type: button, bg: "#f5f5f5", fg: "#434444", radius: "2px", padding: "12px 24px", font: "16px / 700", hover: "bg #e1e1e1", use: "Cancel / dismiss" }
    button-disabled: { type: button, bg: "#e1e1e1", fg: "#acacac", radius: "2px", font: "16px / 700", use: "Disabled state" }
    input-text: { type: input, bg: "#ffffff", fg: "#434444", border: "1px solid #e1e1e1", radius: "2px", height: "48px", padding: "0 16px", font: "16px / 500", focus: "border #10df99 + bg #f3fdfa", use: "Default text input" }
    input-number: { type: input, bg: "#ffffff", fg: "#2b2b2b", border: "2px solid #f5f5f5", radius: "2px", height: "56px", padding: "0 16px", font: "22px / 700", focus: "border #10df99 + bg #f3fdfa", use: "Count or month input; right-aligned when numeric" }
    card-data: { type: card, bg: "#ffffff", border: "1px solid #e1e1e1", radius: "2px", padding: "20px 24px", shadow: "rgba(0,0,0,0.12) 0px 2px 5px 0px", use: "Daily tile, monthly roll, and reflection summary cards" }
    card-highlight: { type: card, bg: "#f3fdfa", border: "1px solid #10df99", radius: "2px", padding: "20px 24px", use: "Selected photo, active roll, or focused reflection card" }
    status-pill: { type: badge, bg: "#f3fdfa", fg: "#04c584", radius: "41px", padding: "4px 10px", font: "12px / 500", use: "Quiet filters and album tags" }
    badge-warning: { type: badge, bg: "#ffffff", fg: "#f56200", border: "1px solid #fd8700", radius: "2px", padding: "2px 8px", font: "12px / 700", use: "Permission, sync, or upload attention indicators" }
    badge-negative: { type: badge, bg: "#ffffff", fg: "#fe493d", border: "1px solid #fe493d", radius: "2px", padding: "2px 8px", font: "12px / 700", use: "Blocking error indicators" }
    table-row: { type: listItem, bg: "#ffffff", fg: "#434444", border: "1px solid #e1e1e1 bottom", padding: "12px 16px", font: "14px / 500", use: "Timeline rows; alternates #fbfbfb, dates/counts right-aligned 14px/700 #2b2b2b" }
---

## 1. Visual Theme & Atmosphere

Dailyroll (데일리롤) is the design language of a **quiet photo-reflection companion**. It does not push the user to maintain a streak or prove a habit. It helps them open a roll of days, choose one image, and notice what has quietly accumulated. The visual system keeps a white canvas (`#ffffff`/`#fbfbfb`) with warm near-black text (`#2b2b2b` for headings, `#434444` for body — never pure `#000`), anchored by a saturated mint-green `#04c584` for gentle action and active selection.

The single most distinctive geometric choice is the radius scale. The system stays **almost-flat**: 2px is just enough to take the harshness off a corner without turning the app into a plush habit game. This supports Dailyroll's tone: calm, factual, and affectionate without becoming sticky. Dense cards and rows are allowed because the core experience is a roll, a mosaic, and a month of small moments gathered together.

Typography uses **Pretendard only**. The scale, weights, and line heights are retained from the reference system, but the font family is simplified to avoid a cute display accent. The default weight remains **700** for headings, counts, and primary calls to action, with 500 as the secondary reading weight. Light weights (300) are reserved only for the largest display moments where size carries the hierarchy.

**Key Characteristics:**
- Pretendard + Apple SD Gothic Neo + Noto Sans KR font stack — Korean-native typography first
- Pretendard only — no separate display accent font
- Signature green `#04c584` (roll mint) for all interactive moments
- Hover/focus green `#10df99` (one shade brighter) — interaction makes things *lighter*, not darker
- 2px radius dominance — the brand reads as quiet archive, not gamified habit tracker
- Warm near-black `#2b2b2b`/`#434444` for type instead of `#000000`
- Mint focus tint `#f3fdfa` on input backgrounds — the only branded background tint in the system
- 700 weight as default for headings and roll counts; 500 for body emphasis
- Subtle single-layer shadows `0 2px 5px rgba(0,0,0,.12)` — never colored, never theatrical
- Teal-gray data palette (`#34464b`/`#5c818a`/`#1c6c73`/`#a7c7cf`) for month, album, and reflection summaries — cool and reserved

## 2. Color Palette & Roles

### Primary
- **Roll Mint** (`#04c584`): Primary brand color, CTA backgrounds, links, active photo selection, and the current roll marker. Mint with enough brightness to feel alive without becoming playful.
- **Hover Mint** (`#10df99`): Brighter mint applied on hover, focus border, and the resting state of less-prominent CTAs. Dailyroll lightens to indicate an invitation rather than pressure.
- **Soft Mint Tint** (`#f3fdfa`): Focus background on inputs, selected tile fill, and quiet success surfaces. The only branded tint in the system.

### Heading & Body
- **Heading** (`#2b2b2b`): Warm near-black for headlines, prominent labels, and roll counts. Never `#000`.
- **Body** (`#434444`): Standard reading text. Filled-input text color.
- **Body Light** (`#7b7b7b`): Captions, secondary descriptions.
- **Placeholder** (`#999999`): Input placeholders, muted metadata.
- **Disabled** (`#acacac` / `#c0c0c0`): Disabled text and icons.

### Surface & Border
- **Page** (`#ffffff`): Default canvas.
- **Surface Light** (`#fbfbfb`): Soft surface alternation, panel fills.
- **Surface Neutral** (`#f5f5f5`): Dividers, separator backgrounds, content shelf fills (most-used neutral after green).
- **Border Input** (`#e1e1e1`): Default input border, divider line.
- **Surface Mint** (`#f3fdfa`): Success-state surface fill.

### Summary / Chart Palette (teal-slate family)
- **Deep Slate** (`#0b0c0c`): Maximum-depth axis labels.
- **Teal-Slate 900** (`#333a44`): Primary chart series.
- **Teal-Slate 800** (`#34464b`): Secondary chart series, table headers.
- **Teal-Slate 700** (`#436068`): Tertiary chart.
- **Teal 600** (`#1c6c73`): Highlighted summary point.
- **Teal-Gray 500** (`#5c818a`): Subdued summary data, legend.
- **Teal 400** (`#318b93`): Mid-range fills.
- **Pale Teal** (`#a7c7cf`): Background fills for chart bands.

The teal-slate family is intentionally **cooler than Roll Mint**, so that summaries and month views read as quiet structure rather than branded decoration. Roll Mint is for action, selection, and "this is today's place."

### Semantic
- **Error Red** (`#fe493d`): Strong error states, blocking validation.
- **Error Soft** (`#ff8a84`): Light error tint, secondary error indicators.
- **Warning Orange** (`#fd8700`): Warning emphasis (permissions, sync delay, expiry).
- **Warning Deep** (`#f56200`): Highest-severity warning.
- **Warning Light** (`#ff9900`): Soft warning highlights.
- **Info Blue** (`#0099ff`): External links and info notices (used sparingly — green is the default link color).
- **Success Green** (`#04c584` / `#10df99` / `#13bd7e`): Success uses Roll Mint; there is no separate success hue.

## 3. Typography Rules

### Font Family
- **Primary**: `Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif`
- **Display Accent**: none. Use Pretendard for every display, product, and in-app surface.
- Variable-axis Pretendard supplies 300/400/500/700/800/900 weights as needed; subset woff2 files for ExtraBold (800), Bold (700), Medium (500), Regular (400) may be preloaded.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| Hero Display | Pretendard | 52px | 700 | 64px (1.23) | -1px | Largest landing headline; Pretendard only |
| Display Large | Pretendard | 48px | 700 | 1.2 | -1px | Secondary hero |
| Display | Pretendard | 38–44px | 700 | 1.25 | -1px | Section-opening figures (roll counts, monthly summaries) |
| Section Heading | Pretendard | 32–36px | 700 | 1.3 | -0.5px | Marketing section titles |
| Heading 1 | Pretendard | 28px | 700 | 32px | normal | In-app section titles |
| Heading 2 | Pretendard | 22–24px | 700 | 28px | normal | Card titles, panel headings |
| Heading 3 | Pretendard | 20px | 700 | 24px | normal | Sub-card headings |
| Subhead | Pretendard | 18px | 700 | 1.3 | normal | Featured-button text, key callouts |
| Body Large | Pretendard | 16px | 500 | 1.5 | normal | Standard reading text on archive and reflection screens (700 for emphasis) |
| Body | Pretendard | 14px | 500 | 1.34 | normal | Default body text; 500 weight, not 400 |
| Body Tight | Pretendard | 13px | 500 | 1.34 | normal | Compact labels |
| Caption | Pretendard | 12px | 500 | 1.34 | normal | Metadata, helper text |
| Caption Small | Pretendard | 10px | 500 | 1 | normal | Smallest helper labels |
| Button | Pretendard | 16–18px | 700 | tight | -1px on display CTAs | All CTAs are 700 |
| Count / Archive Number | Pretendard | 20–36px | 700 | 1 | normal | Always 700 for roll counts, month counts, and archive totals |

### Principles
- **700 is the default for everything that matters.** Headings, CTAs, roll counts, and archive totals. 500 is for body text. 400 is rare. There is no "400 headline" in Dailyroll.
- **Pretendard everywhere.** Dailyroll does not mix sans families. No display accent font.
- **Korean and Latin are co-equal.** Pretendard's optical metrics align Korean (한글) and Latin in the same line; never assume English is primary.
- **Tight letter-spacing at display.** Hero headlines and 18px+ CTAs use `-1px` tracking to compress for density.
- **Numerals as headings.** Roll counts and month totals at 20–36px / 700 are treated as headings, not body — they get the same hierarchical weight as page titles.
- **Lightweight body is forbidden.** 300 only appears on display sizes where the size itself carries hierarchy (52px hero numerals); never on body text.

## 4. Component Stylings

### Buttons

**Primary CTA (Roll Mint)**
- Background: `#04c584`
- Text: `#ffffff`
- Border: none
- Radius: 2px
- Padding: 12px 24px
- Height: 42px (line-height-driven)
- Font: 16px / 700 / Pretendard
- Hover: background `#10df99` (lightens — opposite of convention)
- Use: Primary CTA on photo-pick and reflection flows (`사진 골라볼까요`, `오늘 칸 열기`)

**Primary CTA — Large Display**
- Background: `#04c584`
- Text: `#ffffff`
- Border: none
- Radius: 2px
- Padding: 16px 32px
- Height: 56px
- Font: 18px / 700 / Pretendard
- Letter-spacing: -1px
- Hover: `#10df99`
- Use: Hero CTA on landing surfaces (`사진첩 넘겨보기`, `오늘부터 담아보기`)

**Primary CTA — Hover-Inverted (Retry)**
- Background: `#10df99` (default lighter)
- Text: `#ffffff`
- Border: none
- Radius: 2px
- Padding: 10px 20px
- Font: 14px / 500 / Pretendard
- Hover: background `#04c584` (darkens — the one place this system uses the darken pattern)
- Use: Secondary retry / `다시 해볼까요` actions where the resting state is a softer mint

**Ghost / Outlined**
- Background: `#ffffff`
- Text: `#04c584`
- Border: 1px solid `#04c584`
- Radius: 2px
- Padding: 12px 24px
- Font: 16px / 700 / Pretendard
- Hover: background `#f3fdfa` (mint tint)
- Use: Secondary actions paired with a Primary CTA

**Neutral / Cancel**
- Background: `#f5f5f5`
- Text: `#434444`
- Border: none
- Radius: 2px
- Padding: 12px 24px
- Font: 16px / 700 / Pretendard
- Hover: background `#e1e1e1`
- Use: Cancel / "취소" / dismiss actions

**Disabled**
- Background: `#e1e1e1`
- Text: `#acacac`
- Border: none
- Radius: 2px
- Font: 16px / 700 / Pretendard
- Use: Disabled state (form incomplete, retry cooling down)

**Link Button (Inline Text Link)**
- Background: transparent
- Text: `#04c584`
- Border: none
- Padding: 0
- Font: 14px / 500 / Pretendard
- Hover: text-decoration: underline
- Use: Inline links within content (`자세히 보기`, `지난 달 보기`), timeline-row jump links

### Cards & Containers

**Data Card (Default)**
- Background: `#ffffff`
- Border: 1px solid `#e1e1e1` (some surfaces use no border + shadow only)
- Radius: 2px
- Padding: 20px 24px
- Shadow: `0 2px 5px rgba(0, 0, 0, 0.12)`
- Use: Daily tiles, monthly roll summaries, and quiet reflection cards

**Card — Soft Variant**
- Background: `#fbfbfb`
- Border: none
- Radius: 8px
- Padding: 24px
- Shadow: `0 2px 8px rgba(0, 0, 0, 0.1)`
- Use: Marketing/landing feature cards and photo-preview groups (the rare 8px-radius case)

**Card — Highlight (Selected)**
- Background: `#f3fdfa`
- Border: 1px solid `#10df99`
- Radius: 2px
- Padding: 20px 24px
- Use: Selected photo, active day, or focused reflection highlight

### Inputs & Forms

**Text Input (Default)**
- Background: `#ffffff`
- Text: `#999999` (placeholder) / `#434444` (filled)
- Border: 1px solid `#e1e1e1`
- Radius: 2px
- Padding: 0 16px
- Height: 48px
- Font: 16px / 500 / Pretendard

**Text Input — Focus**
- Background: `#f3fdfa`
- Text: `#434444`
- Border: 1px solid `#10df99`
- Radius: 2px
- Use: Active typing state — the mint tint is the only branded background fill in the system

**Text Input — Error**
- Background: `#ffffff`
- Text: `#434444`
- Border: 1px solid `#fe493d`
- Radius: 2px
- Error message below: 12px / 500 / `#fe493d`
- Use: Validation failure state

**Numeric Input**
- Background: `#ffffff`
- Text: `#2b2b2b`
- Border: 2px solid `#f5f5f5`
- Radius: 2px
- Padding: 0 16px
- Height: 56px
- Font: 22px / 700 / Pretendard (right-aligned)
- Use: Specialized input for counts or month numbers — heavier border (2px), bigger type, right-aligned when numeric, 700 weight

### Badges & Tags

**Status Pill (Brand)**
- Background: `#f3fdfa`
- Text: `#04c584`
- Border: none
- Radius: 41px (rare pill — used only on tag chips, not buttons)
- Padding: 4px 10px
- Font: 12px / 500 / Pretendard
- Use: Quiet filters (`지난 한 달`, `여행`, `집 앞`) and album tags

**Status Badge (Warning)**
- Background: `#ffffff`
- Text: `#f56200`
- Border: 1px solid `#fd8700`
- Radius: 2px
- Padding: 2px 8px
- Font: 12px / 700 / Pretendard
- Use: Permission, sync, expiry, or attention-needed indicators

**Status Badge (Negative)**
- Background: `#ffffff`
- Text: `#fe493d`
- Border: 1px solid `#fe493d`
- Radius: 2px
- Padding: 2px 8px
- Font: 12px / 700 / Pretendard
- Use: Blocking error indicators

### Tables & Dense Lists

**Table Header Row**
- Background: `#f5f5f5`
- Text: `#7b7b7b`
- Border-bottom: 1px solid `#e1e1e1`
- Padding: 12px 16px
- Font: 13px / 700 / Pretendard / uppercase letter-spacing 0.05em
- Use: Column headers on timeline, album, and archive lists

**Table Body Row**
- Background: `#ffffff` (alternates with `#fbfbfb` on dense tables)
- Text: `#434444`
- Border-bottom: 1px solid `#e1e1e1`
- Padding: 12px 16px
- Font: 14px / 500 / Pretendard
- Counts and dates right-aligned: 14px / 700 / `#2b2b2b` (or `#fe493d` for blocking errors)
- Use: Timeline rows, album rows, and compact archive displays

### Charts & Data Viz

**Chart Series Tokens**
- Series 1: `#34464b` (primary)
- Series 2: `#5c818a` (secondary)
- Series 3: `#1c6c73` (tertiary)
- Series 4: `#a7c7cf` (quaternary / pale)
- Highlight: `#04c584` (always reserved for "today", active roll, or the user's selected photo)
- Negative: `#fe493d`
- Positive trend: `#04c584`

**Axis & Gridlines**
- Axis label: 10–12px / 500 / `#7b7b7b`
- Gridline: 1px dashed `#e1e1e1`
- Background: `#ffffff` or `#fbfbfb`

### Navigation

- Header: sticky white (`#ffffff`), no shadow at rest, 1px bottom border `#f5f5f5`
- Logo: left, ~24–28px tall, brand wordmark in `#04c584` (or `#2b2b2b` mono variant)
- Nav links: 14px / 500 / Pretendard / `#434444`, hover `#04c584`
- Sign-in CTA: white background, `#2b2b2b` text, 1px solid `#d8dfe6` border, 16px radius, 6px 14px padding, 14px / 400 (a soft auth pill exception to the 2px default)

### Shadows

| Level | Treatment | Use |
|---|---|---|
| Flat | none | Page background, inline elements |
| Soft (L1) | `0 1px 1px rgba(0,0,0,.08)` | Subtle row separators |
| Standard (L2) | `0 2px 5px rgba(0,0,0,.12)` | Default cards — most common (~38 occurrences) |
| Elevated (L3) | `0 4px 9px rgba(0,0,0,.15)` | Dropdowns, popovers |
| Deep (L4) | `0px 2px 8px rgba(0,0,0,.1)` | Floating panels |
| Modal (L5) | `0 17px 50px rgba(0,0,0,.19)` | Modal dialogs |
| Inset | `inset 0 1px 1px rgba(0,0,0,.12)` | Pressed-button / depressed input feel |

---

**Brandfit note:** 2026-06-11. Visual tokens are retained from the reference design system. Product naming, voice rationale, UI copy examples, icon package, and font policy are rewritten for Dailyroll from `docs/brandvoice.md`. The former display accent font was removed by decision; Pretendard is the only font family.

## 5. Layout Principles

### Spacing System
- Base unit: 4px
- Scale: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px
- Card internal padding: 20px / 24px (tight enough for a mosaic/archive surface without feeling busy)
- Table-row vertical padding: 12px (dense enough for month and album lists)

### Grid & Container
- Marketing/landing: max content width ~1080–1200px, centered
- App / archive surfaces: full-width with 16–24px gutters; dense lists go edge-to-edge on mobile
- Roll and reflection card lists: single-column on mobile, 2–3 column grid on desktop
- Charts: full-width within their card container, never bleed outside

### Whitespace Philosophy
- **Accumulation is the brand.** Dailyroll should show that small days have gathered. A month, a selected photo, a short note, and quiet filters can coexist without becoming a productivity dashboard.
- **Section rhythm by surface fill.** White (`#ffffff`) and off-white (`#fbfbfb`) sections alternate quietly — not for drama, but to chunk memories into scannable bands.
- **Tight gaps inside, generous gaps outside.** Inside a roll card, rows sit on 12px vertical gaps. Between cards, 24–32px. The hierarchy of grouping is communicated through gap-size alone.

### Border Radius Scale
- **2px (dominant — 81 occurrences in CSS)**: Buttons, inputs, cards, badges, banners. The signature.
- 4px: Small badges, inline pills.
- 8px: Soft marketing cards (rare).
- 10–12px: Promotional banner corners (rare).
- 30–41px: Filter pills, tag chips, avatar circles.
- 50%: Avatars, icon backdrops.

Dailyroll's 2px is a quiet-archive commitment: sharp enough to avoid childish softness, soft enough to keep photo surfaces approachable. Any radius >= 12px is reserved for explicitly soft moments such as auth pills or promotional previews.

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat (L0) | No shadow | Page background, inline elements |
| Soft (L1) | `0 1px 1px rgba(0,0,0,.08)` | Subtle row lift, list-item separators |
| Standard (L2) | `0 2px 5px rgba(0,0,0,.12)` | Default cards — by far the most common (~38 occurrences) |
| Elevated (L3) | `0 4px 9px rgba(0,0,0,.15)` | Dropdowns, hover-elevated cards |
| Deep (L4) | `0px 2px 8px rgba(0,0,0,.1)` | Floating action panels |
| Modal (L5) | `0 17px 50px rgba(0,0,0,.19)` | Dialog modals, photo-source overlays |
| Inset (L-1) | `inset 0 1px 1px rgba(0,0,0,.12)` | Pressed button state, depressed input visual |
| Halo | `0 0 2px rgba(0,0,0,.26)` | Thin outline on overlay menus and popovers |

**Shadow Philosophy.** Shadows are **always neutral and single-layer.** No colored shadows, no parallax stacks. Dailyroll uses lift only to separate photos, notes, and month summaries from the canvas. The signature `0 2px 5px rgba(0,0,0,.12)` is a small, restrained lift.

## 7. Do's and Don'ts

### Do
- Use `#04c584` for every interactive moment — CTAs, links, focus accents, active roll, selected photo
- Use `#10df99` for hover (it's *brighter* than `#04c584` — Dailyroll lightens on invitation)
- Use `#f3fdfa` mint tint on input focus background — the only branded surface tint in the system
- Keep border-radius at 2px for buttons, inputs, cards, badges — the system's geometric signature
- Use Pretendard with the full Korean fallback stack; 700 as default weight for headings and CTAs
- Use `#2b2b2b`/`#434444` warm near-blacks for type instead of `#000000`
- Use the teal-slate family (`#34464b`/`#5c818a`/`#1c6c73`/`#a7c7cf`) for month and archive summaries — cooler than Roll Mint by design
- Use `#04c584` only for active selection, today, or the user's chosen photo — never as a generic decorative fill
- Right-align dates or counts in dense lists; use 700 weight for important counts even at 14px
- Keep actual Korean UI copy short, gentle, and reflective (`한 칸 채워졌어요`, `천천히 넘겨봐요`)

### Don't
- Don't use 12px+ rounded corners by default — Dailyroll is 2px; 8px is the soft-marketing exception
- Don't use warm yellow or orange as the primary interaction hue — green is the sole interactive hue
- Don't use any display accent font — Pretendard only
- Don't use weight 400 for body — Dailyroll's body weight is 500
- Don't apply colored shadows (blue, green, branded) — shadows are always neutral black
- Don't pad roll cards so generously that the mosaic loses accumulated density
- Don't use streak, mission, challenge, proof, or certification language
- Don't use `#0099ff` info-blue for default links — green is the default link color; blue is reserved for *external* references
- Don't use Pretendard 300 on body — light weights only at hero display sizes (52px+)
- Don't sprinkle Roll Mint across chart or mosaic fills — green is for interaction and selection, teal-slate is for structure

## 8. Responsive Behavior

### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Mobile | <600px | Single column, full-width dense lists (horizontal scroll if needed), 16px gutters |
| Tablet | 600–1024px | 2-column card grids, 20px gutters |
| Desktop | 1024–1280px | Full marketing layout, 3-column feature grids |
| Large | >1280px | Centered content max-width ~1200px |

### Touch Targets
- Buttons minimum 42px height (default), 56px for hero display CTAs
- Table/list rows minimum 44px (slightly denser than 48px standard)
- Filter pill chips: 28–32px height
- Input minimum 48px height; numeric input 56px

### Collapsing Strategy
- Hero: 52px → 36px on mobile, weight 700 maintained
- Marketing 3-col feature grids → 2-col → single column
- Archive tables: maintain table form on tablet, switch to stacked cards on mobile (each row becomes a card with key/value pairs)
- Charts: full-width, maintain aspect ratio, axis-label font drops 12px → 10px on mobile
- Filter chip rows: horizontal scroll (no wrap) on mobile to preserve the chip rhythm

### Image Behavior
- Photo thumbnails: 40–72px, consistent square framing within rows
- Mosaic previews in marketing: full-width on mobile, 2-col on desktop
- Decorative illustrations: rare; when used, locked to a single accent illustration per landing surface (photos are the visual)

## 9. Agent Prompt Guide

### Quick Color Reference
- Primary CTA: Roll Mint (`#04c584`)
- Hover: Hover Mint (`#10df99`)
- Page background: White (`#ffffff`)
- Surface alt: Off-white (`#fbfbfb`)
- Neutral surface: (`#f5f5f5`)
- Heading text: Warm near-black (`#2b2b2b`)
- Body text: (`#434444`)
- Caption: (`#7b7b7b`)
- Placeholder: (`#999999`)
- Border: (`#e1e1e1`)
- Focus background tint: Mint (`#f3fdfa`)
- Chart series: `#34464b` / `#5c818a` / `#1c6c73` / `#a7c7cf`
- Error: `#fe493d`
- Warning: `#fd8700` / `#f56200`

### Example Component Prompts
- "Create a Dailyroll primary CTA: `#04c584` background, white text, 2px border-radius (not 12px), 700-weight Pretendard at 16px, 12px 24px padding, 42px height. Hover lightens to `#10df99`. Copy: `오늘 칸 열기`."
- "Design a monthly roll card: white background, 1px solid `#e1e1e1` border, 2px radius, 20px 24px padding, shadow `0 2px 5px rgba(0,0,0,.12)`. Photo thumbnail 40px left, title 16px/700 `#2b2b2b`, three quiet filters below (`#f3fdfa` bg, `#04c584` text, 41px radius, 12px/500), count right-aligned 18px/700."
- "Build a focused day-note input: 2px border `#f5f5f5`, on focus border `#10df99` and background `#f3fdfa`. Text 16px/500 `#434444`, helper copy in 12px/500 `#7b7b7b`."
- "Create a month summary chart: white background, axis labels 10px/500 `#7b7b7b`, gridlines 1px dashed `#e1e1e1`. Series 1 `#34464b`, series 2 `#5c818a`, series 3 `#1c6c73`. Today's selected day uses `#04c584` against neutral teal-slate."
- "Design a timeline row: alternating `#ffffff` / `#fbfbfb` background, 12px 16px padding, 1px solid `#e1e1e1` bottom border. Date column 14px/500 `#7b7b7b`, note 14px/500 `#434444`, photo count right-aligned 14px/700 `#2b2b2b`."

### Iteration Guide
1. **Default radius is 2px.** If the AI produces 12px or 16px corners by default, reject — Dailyroll should feel like a quiet archive, not a plush habit game.
2. **Default weight is 700 for anything important.** Headings, CTAs, roll counts, and archive totals. 500 for body. Never 400 for body.
3. **Green is for interaction only.** Never use `#04c584` as a generic background fill or decorative element. It means: the user can tap this, this is today, or this photo is selected.
4. **Hover lightens.** `#04c584` → `#10df99` on hover (the opposite of conventional darken-on-hover). This is a signature.
5. **Shadows are neutral and single-layer.** `0 2px 5px rgba(0,0,0,.12)` is the workhorse. No colored shadows.
6. **Summary series are teal-slate, not green.** `#34464b` / `#5c818a` / `#1c6c73` / `#a7c7cf`. Reserve green for today or selected photos.
7. **Pretendard is non-negotiable.** Always include the full Korean fallback stack. Do not add a display accent font.

---

## 10. Voice & Tone

Dailyroll speaks like a **kind record-keeper who quietly opens the user's photo album with them**. It is calm, plain, and warm without becoming sentimental. The product does not coach, reward, or push. It notices what has gathered: a day, a photo, a small frame (한 칸), a month of moments.

| Context | Tone |
|---|---|
| CTAs | Gentle invitation, concrete next step. `오늘 칸 열기`, `사진 골라볼까요`, `천천히 넘겨봐요`. Never `지금 바로 시작하기` or arrow flourish. |
| Section headlines | Quiet observation, not a hook. `지난 한 달이 한 화면에 모였어요` not `이번 달도 완벽하게 해냈어요`. |
| Photo selection | Suggestive and low-pressure. `사진첩에서 한 장 골라볼까요.` Never imply proof or certification. |
| Roll / mosaic review | Most crafted and reflective. `이런 날들이 있었네요.` The copy should let the user feel quiet pride without praise pressure. |
| Success messages | One short line. `한 칸 채워졌어요.` No emoji, no exclamation. |
| Error / validation | Specific cause + soft next action. `사진을 못 불러왔어요. 잠깐 뒤에 다시 해볼까요.` Never blame the user. |
| Empty states | Leave room, then suggest one small action. `여기에 오늘이 쌓일 거예요. 사진첩에서 한 장 골라볼까요.` |
| Push notifications | Rare and quiet. `사진첩에 오늘이 한 장쯤 있을지도 몰라요.` Never streak pressure. |

**Forbidden phrases.** `인증`, `증거`, `검증`, `스트릭`, `연속`, `며칠째`, `챌린지`, `미션`, `목표 달성`, `분발`, `갓생`, `동기부여`, `화이팅`, `해내자`, `지금 바로`, `잊지 마세요`, `어서 채워주세요`, `대박`, `미쳤어요`, `최고`, `스마트필`, `AI 자동 큐레이션`, all emoji, and routine exclamation marks.

## 11. Principles

1. **Notice accumulation, do not demand consistency.** The interface should show that small days have gathered without turning them into a streak. UI implication: month views can show counts and filled frames, but never pressure language like `3일 연속`.
2. **One frame is enough.** Dailyroll's unit is a frame (한 칸), a photo (한 장), or a day (오늘). UI implication: primary flows should not ask for multiple decisions when one selected photo can carry the moment.
3. **Green is interaction, not decoration.** `#04c584` only appears where the user can act, focus, select, or recognize today's place. Never on a decorative gradient, never as a page-section background.
4. **2px keeps the archive calm.** The sharp corner prevents the product from becoming a soft gamified tracker. UI implication: keep default cards, inputs, buttons, and badges at 2px.
5. **Counts can be headings, but never pressure.** Roll counts at 20px+ / 700 can guide scanning, but copy must frame them as reflection, not achievement.
6. **The photo is the emotional surface.** Product chrome should stay quiet so the user's images carry the feeling. UI implication: avoid decorative illustration overload and keep shadows neutral.
7. **Korean and Latin numerals must align.** Pretendard's optical alignment between 한글 and Latin numerals is non-negotiable. UI implication: never substitute a Latin-only font for numeric display.
8. **Summary colors are teal-slate, not Roll Mint.** Reserving green for active selection makes today's frame immediately legible against neutral month summaries.
9. **Kindness stays dry.** The voice may be warm, but never sticky. UI implication: prefer `이런 날들이 있었네요` over praise-heavy lines like `오늘의 당신, 너무 멋져요`.

## 12. States

| State | Treatment |
|---|---|
| **Empty (first day)** | White canvas. Single short paragraph in `#434444` body text (`여기에 오늘이 쌓일 거예요. 사진첩에서 한 장 골라볼까요.`). One primary CTA in Roll Mint (`#04c584`, 2px radius). No emoji. |
| **Empty (filter cleared)** | Single line of `#7b7b7b` caption (`조건에 맞는 날이 없어요. 필터를 조금 바꿔볼까요.`). No pressure CTA. |
| **Empty (no photos this period)** | Two-line message in `#434444` explaining the scope (`선택한 기간에 담긴 사진이 없어요. 다른 기간을 천천히 넘겨봐요.`). |
| **Loading (first paint)** | Skeleton blocks at `#f5f5f5` matching the final layout exactly. Count slots render as `--` placeholders rather than skeleton bars. 1s shimmer with 8% white highlight using a `linear-gradient` sweep. |
| **Loading (refresh / in-place)** | Subtle `#04c584` 2px progress bar at top of the section. Previous photos stay visible. Never block the roll during refresh. |
| **Error (inline field)** | `#fe493d` 1px border on the input, 12px error text below in `#fe493d` weight 500. One soft actionable sentence (`사진을 못 불러왔어요. 잠깐 뒤에 다시 해볼까요.`). |
| **Error (photo fetch failed)** | Inline banner inside the roll area. `#fe493d` left border, white background, 14px `#434444` text explaining what failed + a `다시 해볼까요` button in the retry-button style (`#10df99` resting -> `#04c584` on hover). Never a generic toast. |
| **Error (permission warning)** | Soft warning banner with `#fd8700` left accent bar, white background, 13px `#7b7b7b` text noting photo access is limited. Non-blocking when existing photos remain visible. |
| **Success (action confirmed)** | Inline confirmation row in `#f3fdfa` mint-tint background, `#04c584` 16px / 700 confirmation text (`한 칸 채워졌어요`), the relevant date or count in 22px / 700 `#2b2b2b` below. |
| **Success (passive update)** | 3s auto-dismiss toast at top-right. `#2b2b2b` background (NOT brand green — green is reserved for interactive surfaces), white 14px / 500 text, 2px radius, shadow `0 2px 5px rgba(0,0,0,.12)`. No emoji. |
| **Skeleton** | `#f5f5f5` blocks at exact final dimensions, 2px radius matching the component being loaded. 1s shimmer. Count slots show `--`, not a bar. |
| **Disabled** | Background `#e1e1e1`, text `#acacac`, 2px radius preserved. Cursor `not-allowed`. The geometry stays identical to the enabled state so re-enabling does not shift layout. |
| **Pressed (button)** | Inset shadow `inset 0 1px 1px rgba(0,0,0,.12)` + background shifts by ~5% darker for the press duration. Returns instantly on release (no spring). |

## 13. Motion & Easing

**Durations:**

| Token | Value | Use |
|---|---|---|
| `motion-instant` | 0ms | State commits, checkbox flips, focus ring appearance |
| `motion-fast` | 150ms | Hover, focus, button press overlays, inline value updates |
| `motion-standard` | 250ms | Card expand, dropdown open, tab content switch, modal open |
| `motion-slow` | 400ms | Page-level transitions, roll-card reveal animation |
| `motion-data` | 600ms | Mosaic reveal, month-summary draw-in — slower because the user needs time to notice the change |

**Easings:**

| Token | Curve | Use |
|---|---|---|
| `ease-enter` | `cubic-bezier(0.0, 0.0, 0.2, 1)` | Arriving — modals, dropdowns, sheets |
| `ease-exit` | `cubic-bezier(0.4, 0.0, 1, 1)` | Dismissals |
| `ease-standard` | `cubic-bezier(0.4, 0.0, 0.2, 1)` | Two-way transitions, summary draw-in |
| `ease-data` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Month summaries and mosaic reveals — eases out gradually so the final state feels settled |

**Explicitly forbidden.** No spring overshoot anywhere. No bounce. No `cubic-bezier` with a middle control above `1.0`. Dailyroll's voice is quiet reflection, not celebration or productivity coaching.

**Signature motions.**

1. **Mosaic reveal.** When a month view opens, tiles fade in with `motion-data` (600ms) and `ease-data`. The reveal should feel like turning a page, not earning a reward.
2. **Selected photo emphasis.** The selected photo receives the `#04c584` border/focus treatment after the surrounding grid is visible, so the eye lands gently on the chosen frame.
3. **Roll card reveal.** When a fresh roll loads, cards fade in with `motion-standard / ease-enter` from `opacity: 0; translateY(4px)`. Translate is intentionally small (4px, not 20px) — the cards arrive, they do not fly in.
4. **Reduce motion.** Under `prefers-reduced-motion: reduce`, all `motion-*` tokens collapse to `motion-instant`. Mosaic reveals render their final state immediately. Dailyroll remains fully usable; nothing in the product is information-dependent on motion.

<!--
Brandfit note (2026-06-11):
- Visual token values, spacing, radius, shadows, breakpoints, and motion values are retained from the reference.
- Brand metadata, voice rationale, product naming, UI copy examples, icon package, and font policy are rewritten for Dailyroll using docs/brandvoice.md.
- Brand Narrative and Personas sections were removed because strategy and audience definition belong in brandvoice/PRD, not this design system.
- Korean UI copy examples are unvalidated planning copy and should be tested during prototyping.
-->


---

## Included Components

The following components are part of this design system:

- Button
- Input
- Table
- Card
- Badge
- Tabs
- Dialog


---

## Iconography & SVG Guidelines

### Icon Library

Use **Phosphor React** as the single icon library throughout the project.

- Package: `@phosphor-icons/react`
- Default weight: `regular`
- Use `thin` only for large, quiet decorative moments.
- Use `fill` only for selected or active states when outline alone is not enough.
- Do not mix icon libraries within the same project.

### SVG Usage Rules

- All icons must be inline SVG components (not `<img>` tags) for color and size control.
- Icon size follows the type scale: 16px (inline), 20px (buttons), 24px (standalone).
- Icon color inherits from `currentColor` -- never hard-code fill/stroke colors.
- For custom/brand icons, export as SVG components with `currentColor` fills.
- Stroke weight should visually match 1.5px-2px outline icons. Keep weight consistent across the project.

### Icon Sizing Scale

| Context | Size | Usage |
|---------|------|-------|
| Inline text | 16px (1rem) | Badges, labels, breadcrumbs |
| Button icon | 18px (1.125rem) | Icon buttons, CTA icons |
| Standalone | 24px (1.5rem) | Navigation, card icons |
| Feature | 32-48px | Hero sections, empty states |

### SVG Optimization

- Run all custom SVGs through SVGO before committing.
- Remove unnecessary attributes: `xmlns`, `xml:space`, editor metadata.
- Use `viewBox` instead of fixed `width`/`height` for scalability.


---

## Document Policies

### No Emojis

This design system must not use emojis in any UI element, component, label, status indicator, or documentation.
Use SVG icons from the chosen icon library instead. Emojis render inconsistently across platforms and break visual coherence.

- Status indicators: use colored dots or icon components, not emoji.
- Section markers: use text prefixes ("DO:" / "DON'T:") or icons, not checkmark/cross emojis.
- Navigation: use icon components, not emoji.

### Format Compliance

This document keeps the Google Stitch DESIGN.md 9-section foundation:
1. Visual Theme & Atmosphere
2. Color Palette & Roles
3. Typography Rules
4. Component Stylings
5. Layout Principles
6. Depth & Elevation
7. Do's and Don'ts
8. Responsive Behavior
9. Agent Prompt Guide

Extended with:
- Voice & Tone
- Principles
- States
- Motion & Easing
- Iconography & SVG Guidelines
- Document Policies

Keep sections concise and actionable. Visual token tables may make this brandfit file longer than the base 9-section target.
