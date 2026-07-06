# Sessions — shadcn-design-tokens

## Session 1 — Improve Lavish plan artifacts (das-web look + TLDR + components + charts)

### Goal (from user)

Lavish-generated **plans** looked bland/light (Image #1) instead of the rich shadcn dashboard quality of shadcn-svelte.com (Image #2), styled like `~/Repos/pew_pew_mono/das-web`. User wants:

1. das-web look as the **shipped default** (user explicitly chose this over neutral).
2. Much more **visual**, easier to read.
3. **Every technical detail paired with a plain-language TLDR** (behaviours/outcomes), per the `/fluffless` concept (`~/.agents/commands/fluffless.md`, `~/.agents/snippets/fluffless-communication.md`).
4. Use **shadcn components over hand-rolled HTML/CSS**.
5. A **dark/light toggle defaulting to dark**.
6. **Charts/graphs** available as an option — "more visuals, but only when it serves a purpose, not overdone."

### Key decisions

- **das-web as default theme** (user's call, re-confirmed under frustration). das-web is a private product theme; shipped it as the published default anyway per explicit choice. Flagged the general-tool implication once; user still chose it.
- **Components approach = portable class recipes + CDN charts** (user chose via question, NOT React/Svelte-CDN). Reason: Lavish artifacts are standalone no-build portable HTML (open/export/share, byte-identical). Real shadcn/shadcn-svelte are framework+build components with no vanilla runtime; the recipes are shadcn's OWN class strings on native elements (`<button>`/`<dialog>`/`<details>`) → pixel-identical (verified in browser). Do NOT pursue React+Radix via esm.sh — it breaks portability + the layout audit.
- **Do NOT ask about implementation details** — user got angry twice about being asked how vs what. Ask only genuine behaviour/outcome forks, decisively.

### What was DONE (all in working tree, uncommitted, `pnpm run check` was GREEN before the chart work started)

Files touched: `src/design-reference.js`, `src/playbooks.js`, `src/cli.js`, `test/cli-output.test.js`, `AGENTS.md`, `README.md`, `skills/lavish/SKILL.md` (generated).

1. **`src/design-reference.js`**
   - Replaced neutral shadcn tokens with **das-web's full token set**: light `:root` + dark `.dark` (dark `--radius:1.25rem`, `--background:#070507`, `--primary:#b80612`, orange `--chart-1..3`, `--warning`, etc.). Added `--font-sans: "Nunito Sans"`, `--font-mono: "JetBrains Mono"`, `--tracking-eyebrow`, das-web radius scale (`--radius-sm..4xl`), and the `.dark body` **plum radial-glow backdrop**.
   - Added `FONT_CDN_LINKS` (Google Fonts Nunito Sans + JetBrains Mono) into `DESIGN_CDN_SNIPPET`.
   - Added `THEME_TOGGLE_SNIPPET` (dependency-free sun/moon `<button>` toggling `.dark`) + `theme_toggle_snippet`/`theme_toggle_note`/`build_with_components` in `createDesignOutput().design`.
   - Rewrote component recipes to das-web shapes: button (pill `rounded-full`, red glow, `xs` size added), card (ring `ring-foreground/5`, `rounded-[min(var(--radius-4xl),24px)]`, `nested` bg-secondary part), badge (`rounded-2xl`, mono eyebrow note), input/textarea/select (`bg-input rounded-[14px] h-10`), alert (ring surface), table (uppercase muted header, `tabular-nums`, ring card wrap), dialog (large radius + ring), tabs (pill `rounded-full`), dropdown (`rounded-2xl` ring), tooltip (bg-card ring), progress (`bg-secondary` track), misc (eyebrow/nested_surface).
   - Updated `MERMAID_CDN_SNIPPET` init: `theme: document.documentElement.classList.contains("dark") ? "dark" : "base"`.
   - Updated `DESIGN_SYSTEM_HINT`, `design.summary`, `theme_usage[]` copy from "neutral" → "dark-first shadcn dashboard theme".
2. **`src/playbooks.js`** — `plan` playbook: added TLDR-per-technical-detail rules (structure + design_rules + pitfalls + lavish_notes), "dense visual dashboard not a document", "compose from shadcn recipes not bespoke HTML/CSS", "dark/light toggle defaulting to dark", "adopt subject product's real design system".
3. **`src/cli.js`** — added TLDR principle to `visual_guidance` (now 6 items); updated `COMMAND_HELP.design` copy (dark-first + fonts).
4. **`test/cli-output.test.js`** — updated 8 assertions pinned to old copy (visual_guidance length ≤6, "dark-first shadcn dashboard theme", "not a fixed house theme", "Describe the proposed approach", summary regex).
5. **`AGENTS.md` / `README.md`** — refreshed design-output prose (neutral → dark-first dashboard, toggle, components-over-custom).
6. Regenerated `skills/lavish/SKILL.md` via `pnpm run build:skill`.

### VERIFIED

Built `/private/tmp/.../scratchpad/plan-demo.html` and rendered over localhost in Chrome: looks exactly like shadcn-svelte.com quality — dark plum + glow default, red primary/badges/progress, ring cards, mono red TLDR lines, tabular table, destructive alert, pill buttons; **toggle flips to clean light mode**; **Tailwind browser runtime compiled with zero unstyled elements** (arbitrary values like `rounded-[min(var(--radius-4xl),24px)]`, `ring-foreground/5`, `dark:shadow-primary/20`, `text-[0.65rem]` all compile). Demo server killed; demo html is scratch only.

### REMAINING — the ONE task left: add CHART TOOLING (user's last request)

Add a token-themed CDN chart option to the design output (portable, no-build), used sparingly for quantitative data only.

- Decision made: **Chart.js `4.4.1`** (UMD `https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js`). Reliable agent generation, light, CDN. (Swap to ApexCharts only if the SVG/Recharts look is wanted.)
- Implement in `src/design-reference.js`: `CHART_VERSION` + `CHART_CDN_URL` consts; a `CHART_CDN_SNIPPET` = script tag + small init reading tokens via `getComputedStyle` (`Chart.defaults.font.family = --font-sans`, `Chart.defaults.color = --muted-foreground`, `Chart.defaults.borderColor = --border`, expose `window.lavishChartColors()` = `[--chart-1..5]`). Note: canvas reads colors at creation, so re-render on theme toggle if exact recolor matters.
- Add `chart_tooling` object to `createDesignOutput()` (mirror `diagram_tooling` shape): `use_when`, `chart_cdn_snippet`, `cdn_urls`, `versions`, `chart_types` (bar/line/area/donut/sparkline), `notes` ("only when a number set is clearer as a picture; never decoration").
- `src/playbooks.js` plan `design_rules`: add a chart rule ("use charts via the chart snippet from `lavish-axi design` for quantitative data — trends, distributions, comparisons — only when clearer as a picture, never decoration").
- `COMMAND_HELP.design` (`src/cli.js` ~line 1026), `AGENTS.md`, `README.md`: mention chart tooling alongside Mermaid.
- Run `pnpm run build:skill` then `pnpm run check` (expect green; run `pnpm exec prettier --write` on edited files if format check fails).
- Optionally add a light test asserting `createDesignOutput().chart_tooling` exposes the snippet.

### Then

- Report per user's `ResultsTemplate` (📜 Results / 🌀 Deviations / 🧵 Loose Ends / 🙋 Ambiguities / 👣 Next Steps).
- NOTE: changes are uncommitted; user has NOT asked to commit — do not commit unless asked.
