import { listPlaybooks, PLAYBOOK_ROUTER_INSTRUCTION } from "./playbooks.js";

export const TAILWIND_BROWSER_VERSION = "4.2.4";
export const MERMAID_VERSION = "11.15.0";

export const DESIGN_CDN_URLS = {
  tailwind: `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@${TAILWIND_BROWSER_VERSION}/dist/index.global.js`,
};

export const MERMAID_CDN_URL = `https://cdn.jsdelivr.net/npm/mermaid@${MERMAID_VERSION}/dist/mermaid.esm.min.mjs`;

// A neutral shadcn/ui token set (Tailwind v4 CSS-first), served through the Tailwind
// browser runtime. It is a re-themable starting point, not a mandated look: change the
// token values to mirror whichever product the artifact represents. `@theme inline` maps
// the tokens onto `bg-background`, `text-muted-foreground`, `bg-primary`, `rounded-lg`,
// and the rest of the shadcn utility vocabulary. Dark mode is the `.dark` class on `<html>`.
export const SHADCN_THEME_CSS = `<style type="text/tailwindcss">
  @custom-variant dark (&:is(.dark *));

  :root {
    --radius: 0.625rem;
    --background: oklch(1 0 0);
    --foreground: oklch(0.145 0 0);
    --card: oklch(1 0 0);
    --card-foreground: oklch(0.145 0 0);
    --popover: oklch(1 0 0);
    --popover-foreground: oklch(0.145 0 0);
    --primary: oklch(0.205 0 0);
    --primary-foreground: oklch(0.985 0 0);
    --secondary: oklch(0.97 0 0);
    --secondary-foreground: oklch(0.205 0 0);
    --muted: oklch(0.97 0 0);
    --muted-foreground: oklch(0.556 0 0);
    --accent: oklch(0.97 0 0);
    --accent-foreground: oklch(0.205 0 0);
    --destructive: oklch(0.577 0.245 27.325);
    --destructive-foreground: oklch(0.985 0 0);
    --border: oklch(0.922 0 0);
    --input: oklch(0.922 0 0);
    --ring: oklch(0.708 0 0);
    --chart-1: oklch(0.646 0.222 41.116);
    --chart-2: oklch(0.6 0.118 184.704);
    --chart-3: oklch(0.398 0.07 227.392);
    --chart-4: oklch(0.828 0.189 84.429);
    --chart-5: oklch(0.769 0.188 70.08);
  }

  .dark {
    --background: oklch(0.145 0 0);
    --foreground: oklch(0.985 0 0);
    --card: oklch(0.205 0 0);
    --card-foreground: oklch(0.985 0 0);
    --popover: oklch(0.205 0 0);
    --popover-foreground: oklch(0.985 0 0);
    --primary: oklch(0.922 0 0);
    --primary-foreground: oklch(0.205 0 0);
    --secondary: oklch(0.269 0 0);
    --secondary-foreground: oklch(0.985 0 0);
    --muted: oklch(0.269 0 0);
    --muted-foreground: oklch(0.708 0 0);
    --accent: oklch(0.269 0 0);
    --accent-foreground: oklch(0.985 0 0);
    --destructive: oklch(0.704 0.191 22.216);
    --destructive-foreground: oklch(0.985 0 0);
    --border: oklch(1 0 0 / 10%);
    --input: oklch(1 0 0 / 15%);
    --ring: oklch(0.556 0 0);
    --chart-1: oklch(0.488 0.243 264.376);
    --chart-2: oklch(0.696 0.17 162.48);
    --chart-3: oklch(0.769 0.188 70.08);
    --chart-4: oklch(0.627 0.265 303.9);
    --chart-5: oklch(0.645 0.246 16.439);
  }

  @theme inline {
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
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-chart-1: var(--chart-1);
    --color-chart-2: var(--chart-2);
    --color-chart-3: var(--chart-3);
    --color-chart-4: var(--chart-4);
    --color-chart-5: var(--chart-5);
    --radius-sm: calc(var(--radius) - 4px);
    --radius-md: calc(var(--radius) - 2px);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) + 4px);
  }

  @layer base {
    * {
      border-color: var(--border);
    }
    body {
      background-color: var(--background);
      color: var(--foreground);
    }
  }
</style>`;

export const DESIGN_CDN_SNIPPET = `<script src="${DESIGN_CDN_URLS.tailwind}"></script>
${SHADCN_THEME_CSS}`;

export const MERMAID_CDN_SNIPPET = `<script type="module">
  import mermaid from "${MERMAID_CDN_URL}";

  mermaid.initialize({
    startOnLoad: true,
    theme: "base",
    securityLevel: "strict",
  });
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

export const DESIGN_SYSTEM_HINT =
  "Lavish does not auto-inject any design system - artifacts stay portable so they render identically when opened directly without lavish-axi running. There is no default look for a design artifact: pick the design direction in this strict priority order, and only move to the next step when the current one truly yields nothing. (1) If the user asked for a specific look or named design system, use that. (2) Otherwise you must first inspect the project the artifact is about - the subject or product whose content or UI it represents, which may differ from your current working directory - and match that project's design system: Tailwind or theme config, shared CSS variables or design tokens, component library, brand assets, or existing styled pages. If the artifact previews, proposes, or mocks a specific app's UI, render it in that app's own design system so it faithfully shows the product, even when you are running in a different repo. (3) Only when both steps come up empty, start from the Lavish-recommended Tailwind CSS browser runtime v4 + shadcn/ui token set, available via CDN - run `lavish-axi design` for a content-to-playbook router, a copy-pasteable CDN snippet, a Mermaid CDN snippet/init for diagrams, and shadcn component class recipes. The shadcn token set is a neutral, re-themable starting point, not a house theme: change the token values to fit the content. When you deliver the artifact, state which of the three design sources you used and why.";

export function createDesignOutput() {
  return {
    playbook_router: {
      instruction: PLAYBOOK_ROUTER_INSTRUCTION,
      playbooks: listPlaybooks(),
    },
    design: {
      summary:
        "Use this Lavish CDN starter only if (1) the user gave no design direction and (2) you already inspected the project the artifact is about - the subject or product whose content or UI it represents, which may differ from your current working directory - and found no design system or style conventions to match. If you have not checked the subject project yet, check first. Lavish does not auto-inject any design system; artifacts stay portable HTML. There is no default look. The strict priority order is: (1) a look or named design system the user asked for; (2) the subject project's design system or style conventions - look for a Tailwind or theme config, shared CSS variables or design tokens, a component library, brand assets, or existing styled pages. If the artifact previews, proposes, or mocks a specific app's UI, render it in that app's own design system so it faithfully shows the product, even when you are running in a different repo; (3) this Tailwind CSS browser runtime v4 + shadcn/ui token starter - paste the CDN snippet below into your `<head>`, then re-theme the token values to fit the content rather than treating the neutral defaults as a fixed house look.",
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
    theme_usage: [
      "There is no default theme. The neutral shadcn/ui token set below is a re-themable starting point: edit the `--background`, `--primary`, `--radius`, and related token values to mirror the subject product, or keep the neutral defaults only when nothing else applies.",
      'Toggle dark mode with the `dark` class on `<html>` (`<html class="dark">`); the `.dark` token block overrides the light values.',
      "Style through the semantic token utilities the tokens expose - `bg-background`, `bg-card`, `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`, `bg-destructive` - so light and dark stay readable and re-theming is one edit.",
      "Avoid hardcoded Tailwind color names (`bg-zinc-900`, `text-red-500`) for surfaces and text unless the user asked for exact colors; they will not follow the tokens or dark mode.",
      "Use Tailwind responsive prefixes such as `sm:`, `md:`, `lg:`, and `xl:` for layout changes.",
      'Every custom token you reference in a utility (for example `bg-brand`) must be declared in the `@theme` block of `<style type="text/tailwindcss">`. The Tailwind browser runtime compiles at load, and one unknown utility aborts the entire compile, leaving the page with no Tailwind styles at all - so define tokens before you use them, or write plain CSS with `var(--token)`.',
    ],
    variants: {
      button: ["default", "secondary", "destructive", "outline", "ghost", "link"],
      button_sizes: ["sm", "default", "lg", "icon"],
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
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2",
        variants: {
          default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
          secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
          destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
          outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
          ghost: "hover:bg-accent hover:text-accent-foreground",
          link: "text-primary underline-offset-4 hover:underline",
        },
        sizes: {
          sm: "h-8 rounded-md px-3 text-xs",
          default: "h-9 px-4 py-2",
          lg: "h-10 rounded-md px-8",
          icon: "h-9 w-9",
        },
        syntax:
          '<button class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2 bg-primary text-primary-foreground shadow hover:bg-primary/90">Save</button>',
        notes: [
          "Compose the base recipe with one variant and one size string.",
          "For icon-only buttons use the `icon` size and add an `aria-label`.",
          "Native `<button>`/`<a>` stay keyboard- and focus-accessible without extra JS.",
        ],
      },
      card: {
        recipe: "rounded-xl border bg-card text-card-foreground shadow",
        parts: {
          header: "flex flex-col space-y-1.5 p-6",
          title: "font-semibold leading-none tracking-tight",
          description: "text-sm text-muted-foreground",
          content: "p-6 pt-0",
          footer: "flex items-center p-6 pt-0",
        },
        syntax:
          '<div class="rounded-xl border bg-card text-card-foreground shadow"><div class="flex flex-col space-y-1.5 p-6"><h3 class="font-semibold leading-none tracking-tight">Title</h3><p class="text-sm text-muted-foreground">Description</p></div><div class="p-6 pt-0"><p class="text-sm">Body</p></div></div>',
        notes: ["Use header/content/footer parts for consistent internal spacing."],
      },
      badge: {
        recipe:
          "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring",
        variants: {
          default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
          secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
          destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
          outline: "text-foreground",
        },
        syntax:
          '<span class="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-secondary text-secondary-foreground">Risk</span>',
        notes: ["Use badges for short statuses and labels, not long prose."],
      },
      alert: {
        recipe:
          "relative w-full rounded-lg border px-4 py-3 text-sm [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7",
        variants: {
          default: "bg-background text-foreground",
          destructive: "border-destructive/50 text-destructive [&>svg]:text-destructive",
        },
        parts: {
          title: "mb-1 font-medium leading-none tracking-tight",
          description: "text-sm [&_p]:leading-relaxed",
        },
        syntax:
          '<div role="alert" class="relative w-full rounded-lg border px-4 py-3 text-sm border-destructive/50 text-destructive"><h5 class="mb-1 font-medium leading-none tracking-tight">Heads up</h5><div class="text-sm">Check this before shipping.</div></div>',
        notes: ['Use `role="alert"` for important status messages.'],
      },
      table: {
        recipe: "w-full caption-bottom text-sm",
        parts: {
          header_row: "border-b transition-colors",
          head: "h-10 px-2 text-left align-middle font-medium text-muted-foreground",
          row: "border-b transition-colors hover:bg-muted/50",
          cell: "p-2 align-middle",
        },
        syntax:
          '<div class="relative w-full overflow-x-auto rounded-md border"><table class="w-full caption-bottom text-sm"><thead><tr class="border-b"><th class="h-10 px-2 text-left align-middle font-medium text-muted-foreground">Name</th></tr></thead><tbody><tr class="border-b hover:bg-muted/50"><td class="p-2 align-middle">Value</td></tr></tbody></table></div>',
        notes: ["Wrap tables in `overflow-x-auto` for mobile.", "Use semantic table markup for tabular data."],
      },
      dialog: {
        recipe: {
          overlay: "fixed inset-0 z-50 bg-black/80",
          content:
            "fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border bg-background p-6 shadow-lg sm:rounded-lg",
        },
        syntax:
          '<button onclick="details_modal.showModal()" class="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm shadow-sm hover:bg-accent">Open</button><dialog id="details_modal" class="w-full max-w-lg gap-4 rounded-lg border bg-background p-6 text-foreground shadow-lg backdrop:bg-black/80"><h2 class="text-lg font-semibold">Title</h2><p class="text-sm text-muted-foreground">Content</p><form method="dialog" class="mt-4 flex justify-end"><button class="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm text-primary-foreground">Close</button></form></dialog>',
        notes: [
          "Prefer the native `<dialog>` element with `showModal()` so it works with no framework or JS library.",
          "Style the backdrop with the `backdrop:` variant instead of a separate overlay node.",
          "Use unique IDs for every dialog.",
        ],
      },
      tabs: {
        recipe: {
          list: "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
          trigger:
            "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow",
          content: "mt-2",
        },
        syntax:
          '<div role="tablist" class="inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground"><button role="tab" data-state="active" class="inline-flex items-center justify-center rounded-md px-3 py-1 text-sm font-medium data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow">One</button><button role="tab" class="inline-flex items-center justify-center rounded-md px-3 py-1 text-sm font-medium">Two</button></div>',
        notes: [
          "Toggle `data-[state=active]` with a few lines of vanilla JS on click; no framework needed.",
          "Use `role` attributes so tabs stay accessible.",
        ],
      },
      dropdown_menu: {
        recipe: {
          content:
            "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
          item: "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground",
        },
        syntax:
          '<details class="relative inline-block"><summary class="inline-flex h-9 cursor-pointer items-center rounded-md border border-input bg-background px-4 text-sm shadow-sm hover:bg-accent">Menu</summary><div class="absolute z-50 mt-1 min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md"><a class="flex rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">Item</a></div></details>',
        notes: [
          "Use native `<details>`/`<summary>` for a dependency-free menu, or drive `data-state` with vanilla JS.",
        ],
      },
      tooltip: {
        recipe: "z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground shadow",
        syntax:
          '<span class="group relative inline-block"><button class="inline-flex h-9 items-center rounded-md border border-input bg-background px-4 text-sm shadow-sm hover:bg-accent">Hover</button><span role="tooltip" class="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground opacity-0 shadow transition-opacity group-hover:opacity-100">More context</span></span>',
        notes: ["Reveal with the `group-hover:` variant so no JS is required for hover tooltips."],
      },
      form: {
        recipe: {
          input:
            "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          textarea:
            "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50",
          select:
            "flex h-9 w-full items-center rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50",
          label: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        },
        syntax:
          '<div class="grid gap-2"><label for="email" class="text-sm font-medium leading-none">Email</label><input id="email" type="email" placeholder="name@example.com" class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"><p class="text-sm text-muted-foreground">Helper text</p></div>',
        notes: [
          "Associate every control with a `<label for>`.",
          "Native `<input>`, `<textarea>`, and `<select>` keep the form working without JS.",
        ],
      },
      progress: {
        recipe: {
          track: "relative h-2 w-full overflow-hidden rounded-full bg-primary/20",
          indicator: "h-full bg-primary transition-all",
        },
        syntax:
          '<div role="progressbar" aria-valuenow="70" aria-valuemin="0" aria-valuemax="100" class="relative h-2 w-full overflow-hidden rounded-full bg-primary/20"><div class="h-full bg-primary" style="width:70%"></div></div>',
        notes: ["Set width via inline style and mirror it on `aria-valuenow` for accessibility."],
      },
      misc: {
        recipe: {
          separator: "shrink-0 bg-border h-[1px] w-full",
          skeleton: "animate-pulse rounded-md bg-primary/10",
          avatar: "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
          muted_surface: "rounded-lg bg-muted p-4",
        },
        syntax:
          '<div class="rounded-lg bg-muted p-4"><div class="h-4 w-32 animate-pulse rounded-md bg-primary/10"></div></div>',
        notes: [
          "Use `bg-muted` blocks for secondary surfaces and `bg-primary/10` skeletons for loading states.",
          "Compose these primitives with Tailwind utilities for spacing, grid, flex, width, and typography.",
        ],
      },
    },
  };
}
