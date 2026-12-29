---
name: EasySASBench
description: Self-hosted Spectrum Access System console, on the shared Easy* design system (see EasyRMM/DESIGN.md).
colors:
  # Dark theme (default; bare :root, and [data-theme="dark"])
  rail: "#080b12"        # navy sidebar
  rail-2: "#172033"      # sidebar hover
  rail-3: "#253145"      # sidebar active / divider
  rail-fg: "#a3aec0"
  rail-mute: "#7b8698"
  rail-sel: "#8cafff"
  ground: "#0b0f17"      # canvas
  panel: "#121824"       # surface
  panel-2: "#171e2c"     # raised
  panel-3: "#1c2433"     # hover
  line: "#243044"
  line-strong: "#33415a"
  ink: "#e6ebf2"         # fg
  ink-2: "#9aa6b8"       # muted
  ink-3: "#6b778b"       # subtle
  sel: "#4f8cff"         # accent
  sel-soft: "#15233d"    # accent-soft
  sel-ink: "#7da8ff"     # accent text on soft
  ok: "#4ade80"
  ok-soft: "#12291d"
  warn: "#fbbf24"
  warn-soft: "#2d2410"
  bad: "#f87171"         # danger
  bad-soft: "#2f1517"
  info: "#22d3ee"
  info-soft: "#0f2a31"
  neutral-soft: "#1e2635"
  led-off: "#343b48"
  primary: "#4f8cff"     # primary button = accent
  primary-fg: "#06101f"
  patch-orange: "#f58838"
  patch-green: "#48be60"
  patch-blue: "#409aee"
  patch-brown: "#b8804c"
  patch-slate: "#8c9aaa"
  patch-violet: "#9c76f0"
  patch-rose: "#f0568c"
  patch-teal: "#28beb0"
  # Light theme ([data-theme="light"], and system when the OS prefers light)
  rail-light: "#0f172a"
  rail-2-light: "#1e293b"
  rail-3-light: "#253145"
  rail-fg-light: "#cbd5e1"
  rail-mute-light: "#94a3b8"
  ground-light: "#f4f6f9"
  panel-light: "#ffffff"
  panel-2-light: "#f8fafc"
  panel-3-light: "#eef2f7"
  line-light: "#dde3ea"
  line-strong-light: "#c5ced9"
  ink-light: "#0f172a"
  ink-2-light: "#5b6678"
  ink-3-light: "#8a94a6"
  sel-light: "#2563eb"
  sel-soft-light: "#e7efff"
  sel-ink-light: "#2563eb"
  ok-light: "#15803d"
  ok-soft-light: "#e3f6ea"
  warn-light: "#b45309"
  warn-soft-light: "#fdf1df"
  bad-light: "#c62828"
  bad-soft-light: "#fde8e8"
  info-light: "#0e7490"
  info-soft-light: "#e0f4f8"
  neutral-soft-light: "#edf0f4"
  led-off-light: "#cdd3dc"
  primary-light: "#2563eb"
  primary-fg-light: "#ffffff"
  patch-orange-light: "#e8711c"
  patch-green-light: "#2f9e44"
  patch-blue-light: "#1772c6"
  patch-brown-light: "#8d5a2b"
  patch-slate-light: "#5c6b7a"
  patch-violet-light: "#7b4fd6"
  patch-rose-light: "#d6336c"
  patch-teal-light: "#0f9488"
typography:
  # The native UI face of the operator's own OS. No web fonts.
  headline:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: "28px"
    letterSpacing: "-0.01em"
  title:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "22px"
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    fontFeature: "'tnum' 1"
  body-sm:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "15px"
    letterSpacing: "0.06em"
  table-head:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0.05em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, 'Cascadia Mono', 'Segoe UI Mono', Menlo, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
    fontFeature: "'zero' 1, 'tnum' 1"
rounded:
  sm: "4px"
  DEFAULT: "6px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  hair: "2px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-fg}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "34px"
  button-primary-hover:
    backgroundColor: "{colors.sel}"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "34px"
  button-secondary-hover:
    backgroundColor: "{colors.panel-2}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "34px"
  button-ghost-hover:
    backgroundColor: "{colors.panel-3}"
    textColor: "{colors.ink}"
  button-danger:
    backgroundColor: "{colors.bad}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "34px"
  button-sm:
    typography: "{typography.body-sm}"
    padding: "0 10px"
    height: "28px"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
    height: "34px"
  module:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.lg}"
    padding: "12px"
  module-header:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink-3}"
    typography: "{typography.label}"
    padding: "4px 12px"
    height: "34px"
  table-head-cell:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink-3}"
    typography: "{typography.table-head}"
    padding: "8px 12px"
  table-row:
    typography: "{typography.body-sm}"
    padding: "4px 12px"
    height: "36px"
  tag:
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 6px"
    height: "20px"
  rail-nav-item:
    backgroundColor: "transparent"
    textColor: "{colors.rail-fg}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "32px"
  rail-nav-item-active:
    backgroundColor: "{colors.rail-3}"
    textColor: "#ffffff"
  dialog:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.xl}"
  led:
    backgroundColor: "{colors.led-off}"
    rounded: "{rounded.full}"
    size: "8px"
---

# Design System: EasySASBench

## Overview

**Creative North Star: "The Quiet Operator Console"**

EasySASBench is on the shared **Easy\*** design system — the same calm, dense, flat operator UI as EasyRMM, EasyEAP and EasyFTP. Its canonical statement is `EasyRMM/DESIGN.md`; this document records how EasySASBench applies it, and what it adds for its own domain. `web/src/index.css` is the single source of truth for every token here, and `web/tailwind.config.js` exposes them to the components.

The system is calm, dense and flat. Bordered surfaces on a dark canvas, one blue accent, four status tones with soft fills, a navy sidebar, the native system UI font at a 14px base. Shadows are hairline at rest and lift only for things that float. Nothing is decorative; every row, tag and tile is server data.

EasySASBench keeps its own token *names* (a legacy of the console it grew from) mapped to Easy semantic roles, so both are true at once:

| EasySASBench token | Easy role |
| --- | --- |
| `rail`, `rail-2`, `rail-3` | sidebar, sidebar hover, sidebar active |
| `ground` | canvas |
| `panel`, `panel-2`, `panel-3` | surface, raised, hover |
| `ink`, `ink-2`, `ink-3` | fg, muted, subtle |
| `sel`, `sel-soft` | accent, accent-soft |
| `bad` | danger |
| `primary` | the accent fill behind the primary button |

What EasySASBench **adds** to the system — status LEDs, the per-CBSD patch-cable identity colours, the CBSD rack row, the band strip and plan, the live wire column — is marked "(EasySASBench addition)" below. These carry real meaning on the wire and the band plan (the way EasyRMM's charts and device tree are its own additions), so they stay; they are drawn in the system's font, radii, tones and motion.

**Key Characteristics:**
- One set of tokens, components and both themes, defined in `web/src/index.css`.
- Dark theme by default; light and system are opt-in through the header's theme switch, stored in `localStorage` and applied before first paint.
- Flat bordered surfaces; shadows are a hairline at rest and only lift for overlays.
- System UI stack, 14px base, tabular figures for machine values. No web fonts.
- Live state shown as 8px LEDs in a fixed four-tone vocabulary, updated from SSE wire events.

## Colors

One restrained blue accent over cool slate neutrals, with four semantic status tones each paired with a soft fill. Every colour is a semantic CSS custom property defined once per theme (RGB triplets on `:root`, `[data-theme="light"]`, and a `[data-theme="system"]` media block) and consumed through the Tailwind role names (`bg-panel`, `text-ink`, `border-line`, `bg-ok-soft` …); components never use raw palette colours.

### Primary
- **Console Blue** (sel = accent): the single interaction colour. The primary button fill (through `primary`), focus rings, the active tab underline, links (`sel-ink`), the focused input border, the switch-on state, the followed-row tint (`sel-soft`), the caret and selection. Hover deepens in light, brightens in dark. It is never a status colour.

### Status tones
- **OK Green / Warn Amber / Danger Red / Info Cyan** (ok, warn, bad, info): text and icon colour for state, each with a `-soft` fill used behind it in tags, notes and banners. `bad` also fills the destructive button. The LED mapping is fixed: ok = AUTHORIZED / listening / success; warn = suspended / pending / 105 / 501; bad = terminated / error / listener down; info = GRANTED but not yet transmitting.
- **Neutral Soft** (neutral-soft): neutral tag fill and inline chips.

### Neutral
- **Canvas** (ground): the page background behind everything.
- **Surface / Raised / Hover** (panel, panel-2, panel-3): module faces; header strips, table heads, JSON wells and dialog footers; row hover, unselected tracks and neutral tags.
- **Lines** (line, line-strong): every border and divider; line-strong outlines inputs on hover and segmented tracks.
- **Foreground / Muted / Subtle** (ink, ink-2, ink-3): primary text; secondary text, field labels and table heads; muted metadata, placeholders and uppercase labels.
- **Navy Sidebar** (rail, rail-fg, rail-2, rail-3): the sidebar is navy in both themes; hovered items sit on rail-2 and the active item on rail-3 with white text and an accent icon.

### Patch-cable code (EasySASBench addition)
- **Patch-Cable Code** (patch-orange … patch-teal, CSS `--p0`..`--p7`): one identity colour per CBSD, chosen by hashing its registration order. It is the swatch at the start of each rack row, the fill of that CBSD's grant blocks in the band strip and plan, and its map markers. Suspended grants show the colour as a 135° stripe of full and 45% alpha. Text on a patch fill uses its partner `--p0-fg`..`--p7-fg` (through `patchFg()`). These eight hues are validated for contrast on both themes and are reserved for CBSD identity only.

### Named Rules
**The Semantic Token Rule.** Components reference semantic tokens only, so both themes stay consistent. The only literal colours in shipped components are white text on the navy sidebar and on the danger button, and the patch-identity hues.

**The Single Source Rule.** A token value changes in `web/src/index.css` and nowhere else; components never carry a literal copy.

**The LED Vocabulary Rule.** Status colour means exactly one thing everywhere (ok / warn / bad / info / off). Don't reuse these hues for decoration, and don't use `sel` blue to signal status.

**The One Cable Per Radio Rule.** A CBSD's patch colour is its identity across every page (`patchColor(cbsdId)`); never assign it by list position or reuse it for anything that is not a CBSD.

## Typography

**Body Font:** system UI stack (ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif).
**Mono Font:** ui-monospace, SFMono-Regular, Cascadia Mono, Segoe UI Mono, Menlo, Consolas, monospace.

**Character:** the native UI face of the operator's own OS, set small and dense. No web fonts are loaded. The mono face carries the wire truth — IDs, codes, MHz, timers and JSON — with a slashed zero and tabular figures.

### Hierarchy
- **Headline** (600, 20px/28px, -0.01em): page titles in the page header, with an optional 13px ink-3 sub-line capped at 80ch.
- **Title** (600, 15px/22px): drawer and dialog titles, empty-state titles, and the product name in the sidebar.
- **Body** (400, 14px/20px): default interface text, inputs, buttons, nav items, readout values; tabular figures globally.
- **Body Small** (400, 13px/18px): table cells, notes, small buttons. Field labels are 13px at 500, ink-2.
- **Label** (600, 11px/15px, 0.06em, uppercase, ink-3): module header strips, readout keys and sub-block legends — quiet uppercase in the system face.
- **Table head** (600, 12px/16px, 0.05em, uppercase, ink-3): sticky table heads on the raised tone.
- **Mono** (400–500, 12px; 11px for timers, tick labels and code tags): cbsdId / FCC ID / serial, grant ranges, response codes, timestamps, URLs, JSON.

### Named Rules
**The Machine Values Are Mono Rule.** Anything a radio sent or a spec defines (IDs, codes, frequencies, EIRP, timers, URLs, payloads) is set in the mono face with tabular figures, so columns line up and zeros can't be read as O.

**The Tabular Count Rule.** Counts in columns, tiles and badges use tabular figures so they align.

## Layout

The shell is a full-viewport flex row: the navy sidebar on the left, then a 48px top bar over a scrolling main area. The sidebar is 56px wide with icons only from `md` (768px) up, grows to 216px with labels at `lg` (1024px), and below `md` becomes a 240px slide-in drawer over a rail-tinted scrim. A "Skip to content" link is the first tab stop.

Content is capped at 1680px and padded 16px (24px × 20px from `lg`). Pages stack modules with 16px gaps. The overview uses a main column with a fixed side column (380px at `xl`, 440px at `2xl`) that holds the live wire log.

Spacing works on a 4px base; the steps reused are 4, 8, 12, 16 and 24px. Module bodies pad 12px, table cells 12px horizontally, controls 8–12px. The vertical rhythm is the "1U" row: 36px table rows, 34px module header strips, 34px controls and buttons, 28px small buttons. Grouping comes from hairlines and header strips, not whitespace.

### Named Rules
**The 1U Rhythm Rule.** Rows are 36px; medium controls, inputs and buttons share 34px so toolbar fields line up; header strips are 34px; small buttons are 28px. New dense lists keep the same cadence.

## Elevation & Depth

Flat, layered by border and tone rather than shadow. Ground, surface and the raised/hover steps separate surfaces; hairlines do the rest. A real lift is reserved for things that float above the page.

### Shadow Vocabulary
- **Panel (hairline)** (`shadow-panel`: 0 1px 2px 0 rgb(var(--shadow) / 0.05)): resting modules, stat tiles, inputs, buttons and the selected segment of a segmented control.
- **Pop** (`shadow-pop`: 0 12px 32px -8px rgb(var(--shadow) / 0.28), 0 2px 6px rgb(var(--shadow) / 0.12)): drawers, dialogs, menus, toasts and map popups.
- **Focus ring** (box-shadow 0 0 0 2px rgb(var(--sel) / 0.3)): focused inputs, with the border switching to sel.
- **LED glow** (0 0 5px rgb(var(--led-c) / 0.55)): lit LEDs only; unlit LEDs get a 1px inset ring at 12% (EasySASBench addition).

### Named Rules
**The Flat Faces Rule.** Surfaces are flat at rest. Only floating layers (drawer, dialog, menu, toast, popup) use the pop shadow, and only a lit LED glows.

## Shapes

Gently rounded rectangles with 1px borders in `line`. Radius steps by object size: 4px for tags, segments, band blocks, swatches and inline chips; 6px for buttons, inputs, nav items, notes and code wells; 8px for modules, stat tiles and table wraps; 12px for dialogs. Circles are reserved for LEDs, change marks, the switch and the TX drain track. Suspended spectrum is hatched with a repeating diagonal stripe rather than greyed out.

## Components

### Buttons
Compact and quiet; weight comes from fill, not size.
- **Shape:** 6px corners, 1px border, 34px tall with 14px side padding (small: 28px / 10px). Icon-only buttons are square. Icons are 14px Lucide, 6px gap.
- **Primary:** accent fill with accent-fg text (near-black in dark); hover deepens/brightens one step.
- **Secondary (default):** surface face, line-strong border, ink text; hover darkens the border and fills panel-2; active panel-3.
- **Ghost:** transparent and ink-2; hover fills panel-3 and darkens text.
- **Danger / Danger-ghost:** bad fill with white text, hover brightens; or transparent with bad-ink text and a bad-soft hover.
- **States:** 150ms colour transitions; disabled at 50% opacity; loading swaps the icon for a spinner.

### Tags
- **Style:** 20px tall, 4px corners, 1px tinted border, `-soft` fill with `-ink`/tone text per tone (ok, warn, bad, info, sel, off). Uppercase label face, or mono at 11px for numeric tags.
- **Variants:** grant-state tags follow the LED vocabulary (and append "SUSPENDED"); response-code tags show the number in mono plus its name; HTTP tags are neutral below 300, warn below 500, bad above. Transport tags (HTTP, HTTPS, INTERNAL) are neutral mono tags: they name a path, not a state.

### Modules (cards / containers)
- **Corner Style:** 8px.
- **Background:** surface face; header strip on panel-2, under a 1px line.
- **Shadow:** hairline only (see Elevation).
- **Header:** at least 34px, uppercase label title in ink-3, optional 12px meta, right-aligned actions.
- **Internal Padding:** 12px, or flush for tables and lists.

### Inputs / Fields
- **Style:** surface fill, 1px line border, 6px corners, 6px × 12px padding, 14px text, at least 34px tall so toolbar fields line up with medium buttons. Selects use a custom chevron; textareas switch to the mono face with spellcheck off.
- **Hover:** border to line-strong.
- **Focus:** border to sel plus a 2px sel ring at 30%.
- **Error / Disabled:** `aria-invalid` turns the border bad (with a bad ring on focus) and the message below is 12px bad-ink; disabled is a panel-2 fill with ink-3 text.
- **Field:** 13px, 500, ink-2 label above (4px gap); hints/errors are 12px below. `Field` wires `htmlFor`/`id` and `aria-describedby`; a control with its own `aria-label` (one of a min/max pair) keeps the hint but not the id.
- **Switch:** 32×18 pill; on is sel fill, off is panel-3 with a line-strong border; the 12px white knob slides over 150ms.
- **Segmented:** a panel-2 trough with a line-strong border; the selected segment is a raised surface chip with the hairline shadow and a line-strong ring. Arrow keys, Home and End move the choice (roving tabindex), as on Tabs; options that can't fit one row lay out as an even grid, never a clipped scroller.
- **Focus:** a 2px sel outline at 2px offset; on the sidebar the outline is rail-sel so it reads on the dark ground.

### Navigation
- **Sidebar:** navy background, a 48px brand row with the rack mark and wordmark, and groups (Operate / Diagnose / Configure) headed by rail-mute uppercase labels. Items are 32px, 6px corners, 14px; hover is rail-2; active is rail-3 with white text and a light-blue icon. Count badges are right-aligned tabular numerals. The footer shows an LED, label and mono port per listener, plus the version line.
- **Tabs:** 36px items, a 2px sel underline when active, line-strong on hover, optional mono count chip.
- **Top bar:** the followed-CBSD chip (or a "Follow a CBSD…" picker), the settings-profile tag (warn on the open profile), the live LED, the three-way theme switch (system / light / dark) and the account menu. On phones it carries the page title and a menu button that opens the sidebar as a focus-trapped sheet.
- **Followed-only filter:** pages that list per-CBSD records (grants, wire log, events) offer a "Followed CBSD only" switch, shown only while a CBSD is followed.

### Data Tables
Full-width, collapsed borders, 14px. Hairline rules between 36px rows; sticky uppercase heads (12px, ink-3) on the raised tone; hover tints rows to panel-3 at 70%, as does `focus-within` for keyboard travel; the selected (followed) row takes a sel-soft fill. Wrapped in an 8px bordered surface.

### CBSD Rack Row (EasySASBench addition, signature)
Each radio is one 1U table row. Left to right: the 10px patch swatch (4px corners) and a change-mark slot; three LEDs (REG, GNT, HB) spaced 19px apart under uppercase column heads; the TX indicator; the mono `FCC ID / serial` link with category and state tags and a muted 12px detail line; the held spectrum as mono ranges; and the last-seen age. The HB LED replays a 900ms white-hot flash on every heartbeat received.

The LEDs read from the radio's own schedule. HB uses the shortest heartbeat interval among its active grants (60s when unknown): ok while the last heartbeat is within 1.5× that interval plus 5s, warn when late or the last answer was 501/105, bad on any other non-zero code, off once older than 3× the interval plus 5s. On the CBSDs page the rack runs in detail mode (the sub-line adds deployment, user ID, location and height; Last seen and Follow columns join on the right). On phones each row stacks into a labelled LED line above the name.

### LED (EasySASBench addition)
An 8px flat circle. Unlit it is led-off with a 12% inset ring; lit it takes ok, warn, bad or info with a 5px glow at 55%. Colour changes transition over 200ms. The flash keyframe starts white with a 12px halo and settles by 35% on `cubic-bezier(0.16, 1, 0.3, 1)`. With reduced motion, the flash shortens to 1ms.

### TX Drain Indicator (EasySASBench addition)
An LED followed by a 40×3px rounded track in line, filled with ok (warn under 15s) in proportion to the time left before transmitExpireTime, then a mono countdown. The fill eases linearly over 1s per tick.

### Band Strip & Band Plan (EasySASBench addition)
A 3550–3700 MHz occupancy view. The strip's 8px panel-3 track shows GAA availability in line-strong at 70%; below it, lanes hold grant blocks in each CBSD's patch colour with white mono MHz labels; non-authorized grants drop to 60% opacity and suspended grants are hatched; mono ticks every 10 MHz. The spectrum page's full plan adds GAA, PAL, protection and grant lanes on one MHz axis. GAA is neutral (availability is not a status): available ranges are an opaque 50% mix of line-strong into surface over a hatched "not available" track. Grant blocks are opaque patch colour with `--pN-fg` labels; keyboard focus thickens the outline to 2.5px in sel.

### Live Wire Column (EasySASBench addition)
The overview's right column streams exchanges newest first and fills the column height. Consecutive good heartbeats from one CBSD fold into a single line with a ×N count; a non-zero response code or any other method gets its own row, and a new row ends the fold. Pause holds incoming rows and offers "Resume (N new)".

### Change Mark (EasySASBench addition)
A 7px hollow ring (1.5px inset, sel) beside a row whose state changed, held until the row is hovered, focused or touched. It is accent blue rather than an LED hue, because a change is news, not a fault; it enters with a 400ms scale-in.

### Feedback
- **Note / ErrorNote:** 6px box with a tone `-soft` fill, tinted border and 13px tone text.
- **Toast:** bottom-right, max 380px, surface face with the pop shadow and a leading LED as the tone signal; slides in 8px over 200ms; errors stay 7s, others 3.5s.
- **Drawer:** right-side, 640px by default, with a 48px panel-2 header and a rail-tinted 30% scrim; slides in 24px over 220ms.
- **Confirm dialog:** native `<dialog>` at 12px radius on surface over a rail-tinted backdrop; destructive actions use the danger button and require typing the object's name (shown in mono) before Confirm enables.
- **Skeleton:** a panel-3 → line shimmer over 1.4s with 4px corners.
- **Empty:** centred, 24px stroke-1.5 icon in ink-3, 15px title, 13px ink-3 copy capped at 60ch.
- **JSON view:** panel-2 well with a hairline border and mono 12px. Keys are sel-ink, strings ok-ink, numbers warn-ink, booleans and null patch-violet.

## Do's and Don'ts

### Do:
- **Do** take every token from `web/src/index.css`, and change tokens only there.
- **Do** use the semantic role classes (`bg-panel`, `text-ink`, `border-line`, tone `-soft` fills) so both themes hold.
- **Do** keep dark as the default theme; light and system are opt-in through the header switch (`data-theme` on `<html>`).
- **Do** keep the native system UI stack — don't load web fonts.
- **Do** keep surfaces flat; only overlays get more than a hairline shadow, and only a lit LED glows.
- **Do** show live state with 8px LEDs in the fixed vocabulary (ok / warn / bad / info / off).
- **Do** mark every CBSD with its patch-cable colour from `patchColor(cbsdId)`, wherever it appears.
- **Do** set IDs, codes, frequencies, timers, URLs and JSON in the mono face with tabular figures.
- **Do** keep the 1U rhythm: 36px rows, 34px medium controls/inputs/buttons, 16px gutters.
- **Do** honour `prefers-reduced-motion`: flashes collapse and slide/scale entrances are removed.

### Don't:
- **Don't** fork a token value or add a local palette colour.
- **Don't** use status hues (ok, warn, bad, info) or patch colours for decoration, or use sel blue to signal status.
- **Don't** put more than a hairline shadow on a resting surface; the pop shadow belongs to floating layers only.
- **Don't** round containers past 12px; circles are reserved for LEDs, marks, switches and drain tracks.
- **Don't** dress the console up as hardware — no screws, brushed metal, bezels, decorative gradients or 3D LEDs. The only gradients allowed are functional: the hatch on suspended spectrum and the skeleton shimmer.
- **Don't** set font sizes off the ramp or hard-code colours outside the token set.
