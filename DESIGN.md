# Starway Website Design System (`starwayai.com`)

Canonical visual, typography, layout, and interaction specification for the bilingual (`zh-CN` / `en`) corporate website of **Jiangsu Starway Intelligent Technology Co., Ltd.** (`starwayai.com`).

Aligned with Wavetel Headless Engineering Standards (`marketing/wix/docs/headless-engineering-standards.md`), tailored to Starway's minimalist industrial AIoT brand identity.

---

## 1. Brand Visual Identity

- **Tone**: Minimalist Swiss editorial × industrial engineering restraint (Zhipu / Linear clarity). No decorative noise, no generic AI gradients or glowing sci-fi clichés.
- **Color Palette**:
  - Canvas background: `#FAFBFC` (`--bg`)
  - Soft surface / subtle tint: `#F2F4F6` (`--surface-solid`) and `rgba(231, 235, 239, 0.42)` (`--surface`)
  - Primary ink: `#111111` (`--ink`)
  - Secondary ink: `#525866` (`--ink-secondary`)
  - Muted ink: `#86909C` (`--ink-muted`)
  - Hairline divider: `#E8EBEF` (`--line`)
  - Brand accent (Starway Orange): `#D94B14` (`--brand`), hover `#BF3F0E` (`--brand-hover`)
  - Primary pill fill: `#0D0E11` (`--pill-bg`), hover `#23262F` (`--pill-hover`)
  - Obsidian footer: `#131415` (`--footer-bg`)
- **Accent Discipline**: Reserve `#D94B14` strictly for primary focal CTAs (Hero CTA, Pre-Footer CTA, Form Submit) and explicit action links (`.text-action`). Keep navigation, tabs, pills, and headings neutral charcoal/slate.

---

## 2. Strict 7-Step Typography Scale

Only seven font sizes are permitted across the entire CSS stylesheet:

| Step | Size | Permitted Usage |
| :--- | :--- | :--- |
| 1 | `48px` | Home Hero `<h1>` (desktop) |
| 2 | `32px` | Subpage `<h1>`, Section `<h2>`, Pre-Footer `<h2>`, Home Hero `<h1>` (mobile) |
| 3 | `24px` | Detail panel `<h2>` (Capabilities / Solutions / About feature), mobile Section `<h2>` |
| 4 | `20px` | Card titles, grid titles, form heading, partner wordmarks |
| 5 | `16px` | Lead copy, body paragraphs, primary contact values, solution point titles, pill buttons (lg) |
| 6 | `14px` | Navigation, pill filters, compact card copy, buttons (sm), action links, form labels, footer links |
| 7 | `12px` | **Restricted exclusively** to legal/ICP footer bar and header language toggle (`中文 / EN`) |

- **Zero stray intermediate sizes**: Do not introduce `11px`, `13px`, `13.5px`, `15px`, `18px`, `19px`, `22px`, `26px`, `28px`, `34px`, `38px`, `40px`, etc.
- **Typeface Division**:
  - `Inter` + system Chinese sans (`PingFang SC`, `HarmonyOS Sans SC`, `Hiragino Sans GB`, `Microsoft YaHei`) for all UI and editorial text (`400` / `500` / `600`).
  - `Montserrat` (`600`) reserved exclusively for wordmarks, 404 code, and explicit brand numerals when needed. Avoid `700+` bold weights in body UI.

---

## 3. Anti-Small-Text & Anti-Clutter Guardrails

1. **No eyebrow kickers**: Never stack small uppercase tags (`VISION`, `MISSION`, `01`, `02`, `03`) above section or card headings.
2. **No redundant section subtitles**: When an `<h2>` is self-explanatory (`核心产品能力`, `行业解决方案`, `关于星为智能`, `愿景、使命与价值观`, `企业资质与知识产权`), omit explanatory sub-paragraphs beneath it.
3. **No duplicate contact micro-copy**: The Pre-Footer CTA consists strictly of one headline + one centered brand-orange pill button. Do not repeat email/phone numbers directly above the footer.
4. **No double-framing (nested boxes)**: Do not place white cards inside gray outer boxes (e.g., nested `.subcard` boxes or white inner panels inside tinted containers). Use flat single-layer cards or hairline-divided layouts on the `#FAFBFC` canvas.
5. **No truncated `...` card summaries**: Overview cards (such as the 3×3 Industry Solutions grid) display only clean imagery, the `20px` title, and the `14px` action cue (`查看方案 →`). Full details live inside the selected industry view.
6. **No micro-captions under certificates**: Certificate wall items show one `14px` label only; omit `12px` secondary descriptions.
7. **No repeated address cards**: On Contact pages, place map navigation actions directly alongside the office address without duplicating the company name and street address below.

---

## 4. Interaction & Component Patterns

- **Segmented Sliding Pill Switcher (`.pill-filter-track`)**:
  - Used on `/capabilities/` (5 single-select capabilities) and `/solutions/` (`全部` 3×3 overview + 9 single-industry detail views).
  - Light gray rounded-full track (`#EEF0F4`) with a smooth `#0D0E11` sliding indicator (`300ms cubic-bezier(0.22, 1, 0.36, 1)`), URL hash deep-linking (`#id`), and zero horizontal clipping on desktop (`1440px`).
- **Quiet Hover Discipline**:
  - Top navigation links change ink color only (no gray pill hover fill).
  - Inline action arrows (`→`) remain stationary on hover.
  - Global `button:not(:disabled), [role="button"] { cursor: pointer; }`.
- **Media Standards**:
  - Hardware visuals use clean transparent cutouts (`.webp`, zero white frames, zero third-party logos) or crisp single-layer framed UI illustrations.
  - AI-generated photography/illustrations must be scrubbed via `photocraft-cli convert --metadata scrub` and compressed as WebP.
- **No SKU Enumeration**: Per Starway corporate positioning, showcase modular engineering capabilities rather than specific hardware catalog model numbers.
