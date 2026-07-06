import { listPlaybooks, PLAYBOOK_ROUTER_INSTRUCTION } from "./playbooks.js";

export const TAILWIND_BROWSER_VERSION = "4.2.4";
export const MERMAID_VERSION = "11.15.0";
export const CHART_VERSION = "4.4.1";

export const DESIGN_CDN_URLS = {
  tailwind: `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@${TAILWIND_BROWSER_VERSION}/dist/index.global.js`,
};

export const MERMAID_CDN_URL = `https://cdn.jsdelivr.net/npm/mermaid@${MERMAID_VERSION}/dist/mermaid.esm.min.mjs`;

export const CHART_CDN_URL = `https://cdn.jsdelivr.net/npm/chart.js@${CHART_VERSION}/dist/chart.umd.min.js`;

// A dark-first shadcn dashboard theme (Tailwind v4 CSS-first), served through the Tailwind
// browser runtime. Near-black plum background, red primary, orange data accents, Nunito Sans
// body with JetBrains Mono for labels/units, generous pill radii, and a plum radial-glow
// backdrop in dark mode. It is a re-themable starting point: change the token values to mirror
// whichever product the artifact represents. `@theme inline` maps the tokens onto
// `bg-background`, `text-muted-foreground`, `bg-primary`, `rounded-2xl`, `font-mono`, and the
// rest of the shadcn utility vocabulary. Dark mode is the `.dark` class on `<html>`.
export const FONT_CDN_LINKS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,opsz,wght@0,6..12,200..1000;1,6..12,200..1000&family=JetBrains+Mono:wght@400..800&display=swap" rel="stylesheet">`;

export const SHADCN_THEME_CSS = `<style type="text/tailwindcss">
  @custom-variant dark (&:is(.dark *));

  :root {
    --radius: 0.625rem;
    --background: oklch(1 0 0);
    --foreground: oklch(0.145 0.008 326);
    --card: oklch(1 0 0);
    --card-foreground: oklch(0.145 0.008 326);
    --popover: oklch(1 0 0);
    --popover-foreground: oklch(0.145 0.008 326);
    --primary: oklch(0.505 0.213 27.518);
    --primary-foreground: oklch(0.971 0.013 17.38);
    --secondary: oklch(0.967 0.001 286.375);
    --secondary-foreground: oklch(0.21 0.006 285.885);
    --muted: oklch(0.96 0.003 325.6);
    --muted-foreground: oklch(0.542 0.034 322.5);
    --accent: oklch(0.96 0.003 325.6);
    --accent-foreground: oklch(0.212 0.019 322.12);
    --destructive: oklch(0.577 0.245 27.325);
    --destructive-foreground: oklch(0.971 0.013 17.38);
    --warning: oklch(0.72 0.15 78);
    --border: oklch(0.922 0.005 325.62);
    --input: oklch(0.922 0.005 325.62);
    --ring: oklch(0.711 0.019 323.02);
    --chart-1: oklch(0.837 0.128 66.29);
    --chart-2: oklch(0.705 0.213 47.604);
    --chart-3: oklch(0.646 0.222 41.116);
    --chart-4: oklch(0.553 0.195 38.402);
    --chart-5: oklch(0.47 0.157 37.304);
  }

  .dark {
    --radius: 1.25rem;
    --background: #070507;
    --foreground: oklch(0.985 0 0);
    --card: #1d161e;
    --card-foreground: oklch(0.985 0 0);
    --popover: #1d161e;
    --popover-foreground: oklch(0.985 0 0);
    --primary: #b80612;
    --primary-foreground: oklch(0.971 0.013 17.38);
    --secondary: #231c25;
    --secondary-foreground: oklch(0.985 0 0);
    --muted: #231c25;
    --muted-foreground: oklch(0.725 0.025 323.02);
    --accent: #2b232d;
    --accent-foreground: oklch(0.985 0 0);
    --destructive: oklch(0.704 0.191 22.216);
    --destructive-foreground: oklch(0.985 0 0);
    --warning: #f5b940;
    --border: oklch(1 0 0 / 8%);
    --input: oklch(0.27 0.02 323.2);
    --ring: oklch(0.54 0.18 25.7);
    --chart-1: #ff6a00;
    --chart-2: #f04a12;
    --chart-3: #b80612;
    --chart-4: oklch(0.78 0.16 65.3);
    --chart-5: oklch(0.47 0.11 35.4);
  }

  @theme inline {
    --font-sans: "Nunito Sans", ui-sans-serif, system-ui, sans-serif;
    --font-mono: "JetBrains Mono", ui-monospace, monospace;
    --tracking-eyebrow: 0.14em;
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-muted: var(--muted);
    --color-muted-foreground: var(--muted-foreground);
    --color-accent: var(--accent);
    --color-accent-foreground: var(--accent-foreground);
    --color-destructive: var(--destructive);
    --color-destructive-foreground: var(--destructive-foreground);
    --color-warning: var(--warning);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-chart-1: var(--chart-1);
    --color-chart-2: var(--chart-2);
    --color-chart-3: var(--chart-3);
    --color-chart-4: var(--chart-4);
    --color-chart-5: var(--chart-5);
    --radius-sm: calc(var(--radius) * 0.6);
    --radius-md: calc(var(--radius) * 0.8);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) * 1.4);
    --radius-2xl: calc(var(--radius) * 1.8);
    --radius-3xl: calc(var(--radius) * 2.2);
    --radius-4xl: calc(var(--radius) * 2.6);
  }

  @layer base {
    * {
      border-color: var(--border);
    }
    body {
      background-color: var(--background);
      color: var(--foreground);
      font-family: var(--font-sans);
    }
    .dark body {
      background:
        radial-gradient(circle at 72% 0%, color-mix(in oklch, var(--primary), transparent 86%), transparent 34rem),
        linear-gradient(180deg, color-mix(in oklch, var(--background), white 2%), var(--background) 18rem);
      background-attachment: fixed;
    }
  }
</style>`;

export const DESIGN_CDN_SNIPPET = `<script src="${DESIGN_CDN_URLS.tailwind}"></script>
${FONT_CDN_LINKS}
${SHADCN_THEME_CSS}`;

export const MERMAID_CDN_SNIPPET = `<script type="module">
  import mermaid from "${MERMAID_CDN_URL}";

  mermaid.initialize({
    startOnLoad: true,
    theme: document.documentElement.classList.contains("dark") ? "dark" : "base",
    securityLevel: "strict",
  });
</script>`;

// Chart.js wired to the theme tokens. It reads `--font-sans`, `--muted-foreground`, `--border`,
// and the `--chart-1..5` accents off the live document so charts inherit the dashboard palette in
// both themes. `window.lavishChartColors()` returns the accent list and `window.lavishChartColor(i)`
// resolves one accent live - use it as a scriptable option (`backgroundColor: (c) =>
// lavishChartColor(c.datasetIndex)`) so series recolor themselves. A `MutationObserver` on the
// `<html>` class re-applies the token defaults and calls `chart.update()` on every live chart when
// the theme toggles, so axes, grid, legend, tooltip, and scriptable series colors all follow along.
export const CHART_CDN_SNIPPET = `<script src="${CHART_CDN_URL}"></script>
<script>
  (function () {
    var token = function (name, fallback) {
      var value = getComputedStyle(document.documentElement).getPropertyValue(name);
      return (value || fallback).trim();
    };
    window.lavishChartColors = function () {
      return [
        token("--chart-1", "#ff6a00"),
        token("--chart-2", "#f04a12"),
        token("--chart-3", "#b80612"),
        token("--chart-4", "#e8a33d"),
        token("--chart-5", "#7a2f12"),
      ];
    };
    window.lavishChartColor = function (index) {
      var colors = window.lavishChartColors();
      return colors[((index % colors.length) + colors.length) % colors.length];
    };
    function applyChartTheme() {
      Chart.defaults.font.family = token("--font-sans", "system-ui, sans-serif");
      Chart.defaults.color = token("--muted-foreground", "#71717a");
      Chart.defaults.borderColor = token("--border", "rgba(0,0,0,0.1)");
      Chart.defaults.scale.grid.color = token("--border", "rgba(0,0,0,0.1)");
      Chart.defaults.plugins.legend.labels.color = token("--muted-foreground", "#71717a");
      var tooltip = Chart.defaults.plugins.tooltip;
      tooltip.backgroundColor = token("--card", "#ffffff");
      tooltip.titleColor = token("--foreground", "#111111");
      tooltip.bodyColor = token("--muted-foreground", "#71717a");
      tooltip.borderColor = token("--border", "rgba(0,0,0,0.1)");
      tooltip.borderWidth = 1;
      tooltip.cornerRadius = 12;
      tooltip.padding = 10;
    }
    applyChartTheme();
    new MutationObserver(function () {
      applyChartTheme();
      document.querySelectorAll("canvas").forEach(function (canvas) {
        var chart = Chart.getChart(canvas);
        if (chart) chart.update();
      });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  })();
</script>`;

export const LAYOUT_SAFETY_CSS_SNIPPET = `<style>
  *, *::before, *::after { box-sizing: border-box; }
  :where(.grid, .flex, .layout-grid, .layout-flex) > *,
  :where([style*="display: grid"], [style*="display:grid"], [style*="display: flex"], [style*="display:flex"]) > * {
    min-width: 0;
  }
  :where(p, h1, h2, h3, h4, h5, h6, li, dd, blockquote, figcaption, td, th, .badge, .label) {
    overflow-wrap: anywhere;
  }
  :where(img, svg, video, canvas, iframe) {
    max-width: 100%;
    height: auto;
  }
</style>`;

// Dependency-free dark/light switch. `<html class="dark">` makes dark the default; the button
// flips the `dark` class and swaps its sun/moon glyph via the `dark:` variant. Native `<button>`
// is ignored by Lavish annotation handlers, so it toggles instead of annotating with no extra JS.
export const THEME_TOGGLE_SNIPPET = `<button
  type="button"
  onclick="document.documentElement.classList.toggle('dark')"
  aria-label="Toggle dark and light mode"
  class="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-card-foreground transition-colors hover:bg-accent"
>
  <span class="hidden text-sm dark:inline">&#9788;</span>
  <span class="text-sm dark:hidden">&#9790;</span>
</button>`;

export const DESIGN_SYSTEM_HINT =
  "Lavish does not auto-inject any design system - artifacts stay portable so they render identically when opened directly without lavish-axi running. There is no default look for a design artifact: pick the design direction in this strict priority order, and only move to the next step when the current one truly yields nothing. (1) If the user asked for a specific look or named design system, use that. (2) Otherwise you must first inspect the project the artifact is about - the subject or product whose content or UI it represents, which may differ from your current working directory - and match that project's design system: Tailwind or theme config, shared CSS variables or design tokens, component library, brand assets, or existing styled pages. If the artifact previews, proposes, or mocks a specific app's UI, render it in that app's own design system so it faithfully shows the product, even when you are running in a different repo. (3) Only when both steps come up empty, start from the Lavish-recommended Tailwind CSS browser runtime v4 + dark-first shadcn dashboard theme, available via CDN - run `lavish-axi design` for a content-to-playbook router, a copy-pasteable CDN snippet, a Mermaid CDN snippet/init for diagrams, a token-themed Chart.js snippet for quantitative data, and shadcn component class recipes. The starter ships a dark shadcn dashboard look (plum background, red primary, orange data accents, Nunito Sans + JetBrains Mono) and is re-themable: change the token values to fit the content. When you deliver the artifact, state which of the three design sources you used and why.";

export function createDesignOutput() {
  return {
    playbook_router: {
      instruction: PLAYBOOK_ROUTER_INSTRUCTION,
      playbooks: listPlaybooks(),
    },
    design: {
      summary:
        "Use this Lavish CDN starter only if (1) the user gave no design direction and (2) you already inspected the project the artifact is about - the subject or product whose content or UI it represents, which may differ from your current working directory - and found no design system or style conventions to match. If you have not checked the subject project yet, check first. Lavish does not auto-inject any design system; artifacts stay portable HTML. There is no default look. The strict priority order is: (1) a look or named design system the user asked for; (2) the subject project's design system or style conventions - look for a Tailwind or theme config, shared CSS variables or design tokens, a component library, brand assets, or existing styled pages. If the artifact previews, proposes, or mocks a specific app's UI, render it in that app's own design system so it faithfully shows the product, even when you are running in a different repo; (3) this Tailwind CSS browser runtime v4 + dark-first shadcn dashboard starter - paste the CDN snippet below into your `<head>`, then re-theme the token values to fit the content rather than treating the dark dashboard defaults as a fixed house look.",
      cdn_snippet: DESIGN_CDN_SNIPPET,
      cdn_urls: DESIGN_CDN_URLS,
      theme_css: SHADCN_THEME_CSS,
      versions: { tailwind: TAILWIND_BROWSER_VERSION },
      latest_docs: "https://ui.shadcn.com/docs/components",
      docs_note:
        "Use this command for common component recipes. Read the latest shadcn/ui docs for full details when using advanced or unfamiliar components.",
      layout_safety_snippet: LAYOUT_SAFETY_CSS_SNIPPET,
      layout_safety_note:
        "Optional copy-paste CSS for artifacts with dense nested grid/flex layouts, badges, wide monospace or pixel fonts, or local media. Paste it into the artifact yourself when useful. Lavish never auto-injects it, so direct-open portability stays intact.",
      theme_toggle_snippet: THEME_TOGGLE_SNIPPET,
      theme_toggle_note:
        'Default to dark mode: put `class="dark"` on `<html>` and drop this dependency-free dark/light switch in a top corner so the user can flip themes. Both modes must stay readable because every surface uses the semantic token utilities.',
      build_with_components:
        "Compose the UI from the shadcn component recipes below (card, badge, button, table, tabs, alert, dialog, progress, form) instead of hand-rolling bespoke HTML and CSS. Reach for custom markup only when no recipe fits, and even then style it through the semantic token utilities so it matches the system in both themes.",
      other_design_systems:
        "If the user asks for a different design system (Bootstrap, custom CSS, plain HTML, etc.), use that instead - Lavish does not require shadcn/ui.",
    },
    diagram_tooling: {
      use_when:
        "Use this for flows / architecture / state / sequence diagrams after opening the diagram playbook; Mermaid handles layout and edge routing better than hand-built div/flexbox boxes.",
      mermaid_cdn_snippet: MERMAID_CDN_SNIPPET,
      cdn_urls: { mermaid: MERMAID_CDN_URL },
      versions: { mermaid: MERMAID_VERSION },
    },
    chart_tooling: {
      use_when:
        "Use this only when a set of numbers reads more clearly as a picture - trends over time, distributions, or comparisons across categories. Charts are for quantitative data, never decoration; a single value or a short list belongs in a stat card, badge, or table instead.",
      chart_cdn_snippet: CHART_CDN_SNIPPET,
      cdn_urls: { chart: CHART_CDN_URL },
      versions: { chart: CHART_VERSION },
      chart_types: ["bar", "line", "area", "donut", "sparkline"],
      notes: [
        "Paste the snippet into your `<head>` after the design CDN snippet, then draw into a `<canvas>` with `new Chart(...)`.",
        "Color series with the scriptable helper - `backgroundColor: (c) => lavishChartColor(c.datasetIndex)`, `borderColor` likewise - so the snippet's theme observer recolors them automatically on toggle. `window.lavishChartColors()` returns the full accent list when you need it directly.",
        "The snippet already themes fonts, axes, grid, legend, and tooltip from the tokens and calls `chart.update()` on every live chart when the theme flips, so you do not need per-chart theme code.",
        "Sparkline: a tiny inline trend inside a card or stat tile - a `line` chart in a ~40px-tall canvas with `plugins.legend.display:false`, both axes `display:false`, `elements.point.radius:0`, and `borderWidth:2`. Use it for the shape of a trend, not exact values.",
      ],
    },
    theme_usage: [
      "This is a dark-first shadcn dashboard theme (near-black plum background, red `--primary`, orange `--chart-*` data accents, plum radial-glow backdrop). It is a re-themable starting point: edit the `--background`, `--primary`, `--radius`, and related token values to mirror the subject product when it has its own palette.",
      'Default to dark mode: put the `dark` class on `<html>` (`<html class="dark">`) so the plum-glow backdrop and dashboard palette apply; drop it for the light token block.',
      "Body text is `Nunito Sans` (`font-sans`, applied by default); use `font-mono` (`JetBrains Mono`) only for small uppercase eyebrows, unit/category chips, and numeric labels, not body prose. Include the font `<link>` tags from the CDN snippet.",
      "Style through the semantic token utilities the tokens expose - `bg-background`, `bg-card`, `bg-secondary` (nested surface), `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`, `bg-destructive`, `text-chart-1` - so light and dark stay readable and re-theming is one edit.",
      "Avoid hardcoded Tailwind color names (`bg-zinc-900`, `text-red-500`) for surfaces and text unless the user asked for exact colors; they will not follow the tokens or dark mode.",
      "Use Tailwind responsive prefixes such as `sm:`, `md:`, `lg:`, and `xl:` for layout changes.",
      'Every custom token you reference in a utility (for example `bg-brand`) must be declared in the `@theme` block of `<style type="text/tailwindcss">`. The Tailwind browser runtime compiles at load, and one unknown utility aborts the entire compile, leaving the page with no Tailwind styles at all - so define tokens before you use them, or write plain CSS with `var(--token)`.',
    ],
    variants: {
      button: ["default", "secondary", "destructive", "outline", "ghost", "link"],
      button_sizes: ["xs", "sm", "default", "lg", "icon"],
      badge: ["default", "secondary", "destructive", "outline"],
      alert: ["default", "destructive"],
    },
    components: {
      actions: ["button", "dropdown-menu", "dialog", "sheet", "toggle"],
      data_display: ["avatar", "badge", "card", "separator", "skeleton", "table", "tooltip"],
      navigation: ["breadcrumb", "menubar", "navigation-menu", "pagination", "tabs"],
      feedback: ["alert", "progress", "sonner", "spinner"],
      data_input: ["checkbox", "input", "label", "radio-group", "select", "switch", "textarea"],
      layout: ["accordion", "aspect-ratio", "collapsible", "scroll-area", "sidebar"],
    },
    reference: {
      button: {
        recipe:
          "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 h-8 px-3",
        variants: {
          default:
            "bg-primary text-primary-foreground shadow-sm hover:bg-primary/85 dark:shadow-lg dark:shadow-primary/20 dark:hover:shadow-primary/30",
          secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20",
          outline: "border-border bg-transparent hover:border-primary/50 hover:bg-primary/10 hover:text-foreground",
          ghost: "hover:bg-muted hover:text-foreground dark:hover:bg-muted/50",
          link: "text-primary underline-offset-4 hover:underline",
        },
        sizes: {
          xs: "h-6 px-2.5 text-xs",
          sm: "h-7 px-3",
          default: "h-8 px-3",
          lg: "h-9 px-4",
          icon: "size-8",
        },
        syntax:
          '<button class="inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/30 h-8 px-3 bg-primary text-primary-foreground shadow-sm hover:bg-primary/85 dark:shadow-lg dark:shadow-primary/20">Save</button>',
        notes: [
          "Compose the base recipe with one variant and one size string.",
          "Buttons are full pills (`rounded-full`); the primary variant carries a soft red glow shadow in dark mode.",
          "For icon-only buttons use the `icon` size and add an `aria-label`.",
          "Native `<button>`/`<a>` stay keyboard- and focus-accessible without extra JS.",
        ],
      },
      card: {
        recipe:
          "flex flex-col gap-5 overflow-hidden rounded-[min(var(--radius-4xl),24px)] bg-card py-5 text-sm text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10",
        parts: {
          header: "grid auto-rows-min items-start gap-1.5 px-5",
          title: "text-base font-medium",
          description: "text-sm text-muted-foreground",
          content: "px-5",
          footer: "flex items-center px-5",
          nested: "rounded-md bg-secondary p-4",
        },
        variants: {
          chosen: "ring-2 ring-primary/60 dark:ring-primary/50",
          rejected: "opacity-60 ring-1 ring-foreground/5 dark:ring-foreground/10",
        },
        syntax:
          '<div class="flex flex-col gap-5 overflow-hidden rounded-[min(var(--radius-4xl),24px)] bg-card py-5 text-sm text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10"><div class="grid auto-rows-min items-start gap-1.5 px-5"><h3 class="text-base font-medium">Title</h3><p class="text-sm text-muted-foreground">Description</p></div><div class="px-5"><p class="text-sm">Body</p></div></div>',
        notes: [
          "Outer cards use a rounded ring and no hard border; nest a `bg-secondary` block (the `nested` part) for inner surfaces instead of another ringed card.",
          "Use header/content/footer parts for consistent internal spacing.",
          "For a decision with options, swap the base ring for the `chosen` variant (`ring-2 ring-primary`) on the selected approach and the `rejected` variant (dimmed) on the alternatives, and add a `default`/`Rejected` badge so the proposal reads at a glance.",
        ],
      },
      badge: {
        recipe:
          "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap rounded-2xl border border-transparent px-2 py-0.5 text-xs font-medium transition-all",
        variants: {
          default: "bg-primary text-primary-foreground",
          secondary: "bg-secondary text-secondary-foreground",
          destructive: "bg-destructive/15 text-destructive",
          outline: "border-border text-foreground",
        },
        syntax:
          '<span class="inline-flex w-fit shrink-0 items-center gap-1 rounded-2xl border border-transparent px-2 py-0.5 text-xs font-medium bg-secondary text-secondary-foreground">Risk</span>',
        notes: [
          "Use badges for short statuses and labels, not long prose.",
          "Prefix a small mono eyebrow (`font-mono text-[0.65rem] uppercase tracking-[0.14em]`) for category or unit tags.",
        ],
      },
      alert: {
        recipe:
          "relative w-full rounded-2xl px-4 py-3 text-sm ring-1 ring-foreground/10 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7",
        variants: {
          default: "bg-card text-card-foreground",
          destructive: "bg-destructive/10 text-destructive ring-destructive/25 [&>svg]:text-destructive",
        },
        parts: {
          title: "mb-1 font-medium leading-none tracking-tight",
          description: "text-sm text-muted-foreground [&_p]:leading-relaxed",
        },
        syntax:
          '<div role="alert" class="relative w-full rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive ring-1 ring-destructive/25"><h5 class="mb-1 font-medium leading-none tracking-tight">Heads up</h5><div class="text-sm">Check this before shipping.</div></div>',
        notes: [
          'Use `role="alert"` for important status messages.',
          "Alerts are ring surfaces, not hard-bordered boxes.",
        ],
      },
      table: {
        recipe: "w-full caption-bottom text-sm",
        parts: {
          header_row: "border-b border-border transition-colors",
          head: "h-10 px-3 text-left align-middle text-xs font-medium uppercase tracking-wide text-muted-foreground",
          row: "border-b border-border transition-colors hover:bg-secondary/60",
          cell: "px-3 py-2.5 align-middle tabular-nums",
        },
        syntax:
          '<div class="relative w-full overflow-x-auto rounded-md bg-card ring-1 ring-foreground/10"><table class="w-full caption-bottom text-sm"><thead><tr class="border-b border-border"><th class="h-10 px-3 text-left align-middle text-xs font-medium uppercase tracking-wide text-muted-foreground">Name</th></tr></thead><tbody><tr class="border-b border-border hover:bg-secondary/60"><td class="px-3 py-2.5 align-middle tabular-nums">Value</td></tr></tbody></table></div>',
        notes: [
          "Wrap tables in `overflow-x-auto` inside a ringed `bg-card` surface for mobile.",
          "Use `tabular-nums` on numeric cells and an uppercase muted header row.",
        ],
      },
      dialog: {
        recipe: {
          overlay: "fixed inset-0 z-50 bg-black/60",
          content:
            "fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-[min(var(--radius-4xl),24px)] bg-card p-6 text-card-foreground shadow-xl ring-1 ring-foreground/10",
        },
        syntax:
          '<button onclick="details_modal.showModal()" class="inline-flex h-8 cursor-pointer items-center justify-center rounded-full border border-border bg-transparent px-3 text-sm font-semibold hover:bg-primary/10">Open</button><dialog id="details_modal" class="w-full max-w-lg gap-4 rounded-[min(var(--radius-4xl),24px)] bg-card p-6 text-card-foreground shadow-xl ring-1 ring-foreground/10 backdrop:bg-black/60"><h2 class="text-lg font-medium">Title</h2><p class="text-sm text-muted-foreground">Content</p><form method="dialog" class="mt-4 flex justify-end"><button class="inline-flex h-8 items-center rounded-full bg-primary px-3 text-sm font-semibold text-primary-foreground">Close</button></form></dialog>',
        notes: [
          "Prefer the native `<dialog>` element with `showModal()` so it works with no framework or JS library.",
          "Style the backdrop with the `backdrop:` variant instead of a separate overlay node.",
          "Use unique IDs for every dialog.",
        ],
      },
      tabs: {
        recipe: {
          list: "inline-flex h-9 items-center justify-center rounded-full bg-secondary p-1 text-muted-foreground",
          trigger:
            "inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium transition-all data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm",
          content: "mt-2",
        },
        syntax:
          '<div data-tabs><div role="tablist" class="inline-flex h-9 items-center justify-center rounded-full bg-secondary p-1 text-muted-foreground"><button role="tab" data-tab="a" data-state="active" class="inline-flex items-center justify-center rounded-full px-3 py-1 text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm">One</button><button role="tab" data-tab="b" class="inline-flex items-center justify-center rounded-full px-3 py-1 text-sm font-medium">Two</button></div><div data-panel="a" class="mt-2">First panel</div><div data-panel="b" class="mt-2 hidden">Second panel</div></div><script>document.querySelectorAll("[data-tabs]").forEach(function(root){root.querySelectorAll("[data-tab]").forEach(function(tab){tab.addEventListener("click",function(){root.querySelectorAll("[data-tab]").forEach(function(t){t.dataset.state=t===tab?"active":"inactive"});root.querySelectorAll("[data-panel]").forEach(function(p){p.classList.toggle("hidden",p.dataset.panel!==tab.dataset.tab)})})})});</script>',
        notes: [
          "Copy the recipe whole: the trailing script wires every `[data-tabs]` block, flipping `data-state` on triggers and `hidden` on the matching `[data-panel]` - no framework needed.",
          "Match each trigger's `data-tab` to one panel's `data-panel`; mark the initial trigger `data-state=\"active\"` and hide the other panels with `hidden`.",
          "Tabs are pills: `rounded-full` on the list and every trigger. Keep the `role` attributes so tabs stay accessible.",
        ],
      },
      dropdown_menu: {
        recipe: {
          content:
            "z-50 min-w-[8rem] overflow-hidden rounded-2xl bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10",
          item: "relative flex cursor-default select-none items-center rounded-xl px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground",
        },
        syntax:
          '<details class="relative inline-block"><summary class="inline-flex h-8 cursor-pointer items-center rounded-full border border-border bg-transparent px-3 text-sm font-semibold hover:bg-primary/10">Menu</summary><div class="absolute z-50 mt-1 min-w-[8rem] rounded-2xl bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10"><a class="flex rounded-xl px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">Item</a></div></details>',
        notes: [
          "Use native `<details>`/`<summary>` for a dependency-free menu, or drive `data-state` with vanilla JS.",
        ],
      },
      tooltip: {
        recipe:
          "z-50 overflow-hidden rounded-full bg-card px-3 py-1.5 text-xs text-card-foreground shadow ring-1 ring-foreground/10",
        syntax:
          '<span class="group relative inline-block"><button class="inline-flex h-8 items-center rounded-full border border-border bg-transparent px-3 text-sm font-semibold hover:bg-primary/10">Hover</button><span role="tooltip" class="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full bg-card px-3 py-1.5 text-xs text-card-foreground opacity-0 shadow ring-1 ring-foreground/10 transition-opacity group-hover:opacity-100">More context</span></span>',
        notes: ["Reveal with the `group-hover:` variant so no JS is required for hover tooltips."],
      },
      form: {
        recipe: {
          input:
            "flex h-10 w-full min-w-0 rounded-[14px] border border-transparent bg-input px-4 py-2 text-base outline-none transition-[color,box-shadow,background-color] duration-200 placeholder:text-muted-foreground focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-foreground/10 disabled:pointer-events-none disabled:opacity-50 md:text-sm",
          textarea:
            "flex min-h-[80px] w-full rounded-[14px] border border-transparent bg-input px-4 py-2 text-base outline-none transition-[color,box-shadow,background-color] duration-200 placeholder:text-muted-foreground focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-foreground/10 disabled:opacity-50 md:text-sm",
          select:
            "flex h-10 w-full items-center rounded-[14px] border border-transparent bg-input px-4 py-2 text-base outline-none transition-[color,box-shadow,background-color] duration-200 focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-foreground/10 disabled:opacity-50 md:text-sm",
          label: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        },
        syntax:
          '<div class="grid gap-2"><label for="email" class="text-sm font-medium leading-none">Email</label><input id="email" type="email" placeholder="name@example.com" class="flex h-10 w-full min-w-0 rounded-[14px] border border-transparent bg-input px-4 py-2 text-base outline-none placeholder:text-muted-foreground focus-visible:border-foreground/20 focus-visible:ring-2 focus-visible:ring-foreground/10 md:text-sm"><p class="text-sm text-muted-foreground">Helper text</p></div>',
        notes: [
          "Associate every control with a `<label for>`.",
          "Native `<input>`, `<textarea>`, and `<select>` keep the form working without JS.",
        ],
      },
      progress: {
        recipe: {
          track: "relative h-2 w-full overflow-hidden rounded-full bg-secondary",
          indicator: "h-full rounded-full bg-primary transition-all",
        },
        syntax:
          '<div role="progressbar" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" class="relative h-2 w-full overflow-hidden rounded-full bg-secondary"><div class="h-full rounded-full bg-primary" style="width:70%"></div></div>',
        notes: [
          "Set width via inline style and mirror it on `aria-valuenow` for accessibility.",
          "Use `bg-chart-1` on the indicator for a data/metric bar instead of an action bar.",
        ],
      },
      stat_tile: {
        recipe: {
          tile: "flex flex-col gap-2 rounded-[min(var(--radius-4xl),24px)] bg-card p-5 text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10",
          eyebrow: "font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground",
          value: "text-3xl font-semibold tabular-nums leading-none",
          delta_up:
            "inline-flex w-fit items-center gap-1 rounded-2xl bg-chart-1/15 px-2 py-0.5 text-xs font-medium text-chart-1",
          delta_down:
            "inline-flex w-fit items-center gap-1 rounded-2xl bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive",
        },
        syntax:
          '<div class="flex flex-col gap-2 rounded-[min(var(--radius-4xl),24px)] bg-card p-5 text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10"><p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Revenue</p><p class="text-3xl font-semibold tabular-nums leading-none">$48.2k</p><span class="inline-flex w-fit items-center gap-1 rounded-2xl bg-chart-1/15 px-2 py-0.5 text-xs font-medium text-chart-1">&#9650; 12%</span></div>',
        notes: [
          "Use a stat tile for a single headline metric: mono eyebrow label, big `tabular-nums` value, and a delta badge. Lay several out in a `grid grid-cols-2 gap-4 md:grid-cols-4` KPI row.",
          "Use the `delta_up` (chart accent) or `delta_down` (destructive) badge for direction; drop a sparkline canvas under the value for a trend.",
          "A stat tile beats a chart for one number - reach for the chart tooling only when several numbers need a trend, distribution, or comparison.",
        ],
      },
      collapsible: {
        recipe: {
          wrap: "rounded-md bg-secondary",
          summary:
            "flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden",
          marker: "text-muted-foreground transition-transform group-open:rotate-90",
          content: "px-4 pb-3 text-sm text-muted-foreground",
        },
        syntax:
          '<details class="group rounded-md bg-secondary"><summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden"><span>Ships the JWT as an httpOnly cookie</span><span class="text-muted-foreground transition-transform group-open:rotate-90">&#8250;</span></summary><div class="px-4 pb-3 text-sm text-muted-foreground"><code class="font-mono text-xs">cookies().set(&quot;token&quot;, jwt, ...)</code> - the technical detail, one click away.</div></details>',
        notes: [
          "This is the core TLDR pattern: put the plain-language behaviour in the always-visible `<summary>` and the technical detail in the body, so readers skim meaning and drill into proof only when they want it.",
          "Native `<details>` needs no JS and is annotation-safe; the `group-open:` variant rotates the chevron when expanded.",
        ],
      },
      checklist: {
        recipe: {
          item: "flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-secondary/60",
          box: "peer size-4 shrink-0 accent-primary",
          label: "peer-checked:text-muted-foreground peer-checked:line-through",
        },
        syntax:
          '<label class="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-secondary/60"><input type="checkbox" class="peer size-4 shrink-0 accent-primary"><span class="peer-checked:text-muted-foreground peer-checked:line-through">Wire the login route to set the cookie</span></label>',
        notes: [
          "Use for a next-actions list the reviewer can tick off while reading; `accent-primary` themes the native checkbox and `peer-checked:line-through` strikes done items with no JS.",
          "Wrap the `<input>` and text in one `<label>` so the whole row toggles.",
        ],
      },
      segmented: {
        recipe: {
          group: "inline-flex items-center gap-1 rounded-full bg-secondary p-1 text-sm text-muted-foreground",
          option:
            "cursor-pointer rounded-full px-3 py-1 font-medium transition-colors has-[:checked]:bg-card has-[:checked]:text-foreground has-[:checked]:shadow-sm",
          input: "sr-only",
        },
        syntax:
          '<div class="inline-flex items-center gap-1 rounded-full bg-secondary p-1 text-sm text-muted-foreground"><label class="cursor-pointer rounded-full px-3 py-1 font-medium has-[:checked]:bg-card has-[:checked]:text-foreground has-[:checked]:shadow-sm"><input type="radio" name="filter" class="sr-only" checked>All</label><label class="cursor-pointer rounded-full px-3 py-1 font-medium has-[:checked]:bg-card has-[:checked]:text-foreground has-[:checked]:shadow-sm"><input type="radio" name="filter" class="sr-only">Risks</label></div>',
        notes: [
          "A native radio segmented control for filtering or switching views; `has-[:checked]:` styles the selected pill with no JS, and a shared `name` makes the options exclusive.",
          "Drive optional show/hide with a few lines of vanilla JS on `change`, or keep it purely visual when a single view is enough.",
        ],
      },
      timeline: {
        recipe: {
          strip: "flex flex-col gap-4 sm:flex-row sm:gap-3",
          phase: "flex-1 rounded-md bg-secondary p-4",
          marker: "font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground",
          title: "mt-1 text-sm font-medium",
        },
        syntax:
          '<ol class="flex flex-col gap-4 sm:flex-row sm:gap-3"><li class="flex-1 rounded-md bg-secondary p-4"><p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Phase 1</p><p class="mt-1 text-sm font-medium">Ship cookie auth</p></li><li class="flex-1 rounded-md bg-secondary p-4"><p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Phase 2</p><p class="mt-1 text-sm font-medium">Protect routes</p></li></ol>',
        notes: [
          "Use a horizontal phase strip for a short sequenced roadmap; each phase is a `bg-secondary` block with a mono marker and a one-line outcome, stacking on mobile.",
          "For a dated schedule or dependencies between phases, reach for a Mermaid `gantt` diagram from the diagram tooling instead.",
        ],
      },
      misc: {
        recipe: {
          separator: "shrink-0 bg-border h-px w-full",
          skeleton: "animate-pulse rounded-2xl bg-secondary",
          avatar: "relative flex size-10 shrink-0 overflow-hidden rounded-full",
          nested_surface: "rounded-md bg-secondary p-4",
          eyebrow: "font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground",
        },
        syntax:
          '<div class="rounded-md bg-secondary p-4"><p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Category</p><div class="mt-2 h-4 w-32 animate-pulse rounded-2xl bg-secondary"></div></div>',
        notes: [
          "Use `bg-secondary` blocks for nested surfaces inside a ringed card and skeletons for loading states.",
          "Use the mono `eyebrow` for small uppercase category, unit, or section labels.",
          "Compose these primitives with Tailwind utilities for spacing, grid, flex, width, and typography.",
        ],
      },
    },
  };
}
