// Generates examples/plan-demo.html from the shared design constants so the reference plan
// artifact never drifts from the CDN snippets and recipes that `lavish-axi design` ships. The
// demo doubles as a manual-verification target: open it in a browser to confirm the Tailwind
// runtime compiles clean and the layout audit stays quiet after a recipe change.
//
//   node scripts/build-demo.js          # write the file
//   node scripts/build-demo.js --check  # fail (exit 1) if the committed file is stale
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import prettier from "prettier";

import { DESIGN_CDN_SNIPPET, CHART_CDN_SNIPPET } from "../src/design-reference.js";

const target = new URL("../examples/plan-demo.html", import.meta.url);

const body = `  <div class="mx-auto max-w-5xl px-4 py-8">
    <header class="sticky top-0 z-40 -mx-4 mb-8 flex items-center justify-between gap-4 border-b border-border bg-background/80 px-4 py-3 backdrop-blur">
      <div class="flex items-center gap-3">
        <h1 class="text-lg font-semibold">Cookie auth plan</h1>
        <span class="inline-flex w-fit shrink-0 items-center gap-1 rounded-2xl border border-transparent bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">Proposal</span>
        <span class="inline-flex w-fit shrink-0 items-center gap-1 rounded-2xl border border-transparent bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive">2 open questions</span>
      </div>
      <button
        type="button"
        onclick="document.documentElement.classList.toggle('dark')"
        aria-label="Toggle dark and light mode"
        class="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-card-foreground transition-colors hover:bg-accent"
      >
        <span class="hidden text-sm dark:inline">&#9788;</span>
        <span class="text-sm dark:hidden">&#9790;</span>
      </button>
    </header>

    <p class="mb-8 text-base text-muted-foreground">
      <span class="font-medium text-foreground">TLDR:</span> Move the login token into an httpOnly cookie so
      sessions survive reloads and resist XSS, then protect routes with one middleware check. No user-facing
      screens change.
    </p>

    <section class="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
      <div class="flex flex-col gap-2 rounded-[min(var(--radius-4xl),24px)] bg-card p-5 text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10">
        <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Endpoints</p>
        <p class="text-3xl font-semibold tabular-nums leading-none">3</p>
        <span class="inline-flex w-fit items-center gap-1 rounded-2xl bg-chart-1/15 px-2 py-0.5 text-xs font-medium text-chart-1">2 done</span>
      </div>
      <div class="flex flex-col gap-2 rounded-[min(var(--radius-4xl),24px)] bg-card p-5 text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10">
        <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Risks</p>
        <p class="text-3xl font-semibold tabular-nums leading-none">2</p>
        <span class="inline-flex w-fit items-center gap-1 rounded-2xl bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive">1 high</span>
      </div>
      <div class="col-span-2 flex flex-col gap-2 rounded-[min(var(--radius-4xl),24px)] bg-card p-5 text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10">
        <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Test pass rate</p>
        <p class="text-3xl font-semibold tabular-nums leading-none">92%</p>
        <div class="h-12"><canvas id="spark" aria-label="Test pass rate trend"></canvas></div>
      </div>
    </section>

    <h2 class="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Decision</h2>
    <section class="mb-8 grid gap-4 md:grid-cols-2">
      <div class="flex flex-col gap-5 overflow-hidden rounded-[min(var(--radius-4xl),24px)] bg-card py-5 text-sm text-card-foreground shadow-sm ring-2 ring-primary/60 dark:ring-primary/50">
        <div class="grid auto-rows-min items-start gap-1.5 px-5">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-medium">httpOnly cookie</h3>
            <span class="inline-flex w-fit shrink-0 items-center gap-1 rounded-2xl border border-transparent bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">Chosen</span>
          </div>
          <p class="text-sm text-muted-foreground">Token unreadable to JS, survives SSR, works with our Prisma setup.</p>
        </div>
      </div>
      <div class="flex flex-col gap-5 overflow-hidden rounded-[min(var(--radius-4xl),24px)] bg-card py-5 text-sm text-card-foreground opacity-60 shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10">
        <div class="grid auto-rows-min items-start gap-1.5 px-5">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-medium">localStorage token</h3>
            <span class="inline-flex w-fit shrink-0 items-center gap-1 rounded-2xl border border-border px-2 py-0.5 text-xs font-medium text-foreground">Rejected</span>
          </div>
          <p class="text-sm text-muted-foreground">XSS-readable and breaks SSR hydration in Next.js.</p>
        </div>
      </div>
    </section>

    <div data-tabs class="mb-8">
      <div role="tablist" class="inline-flex h-9 items-center justify-center rounded-full bg-secondary p-1 text-muted-foreground">
        <button role="tab" data-tab="detail" data-state="active" class="inline-flex items-center justify-center rounded-full px-3 py-1 text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm">Detail</button>
        <button role="tab" data-tab="risks" class="inline-flex items-center justify-center rounded-full px-3 py-1 text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm">Risks</button>
      </div>

      <div data-panel="detail" class="mt-4 grid gap-2">
        <details class="group rounded-md bg-secondary">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
            <span>Sets the JWT as an httpOnly cookie on login</span>
            <span class="text-muted-foreground transition-transform group-open:rotate-90">&#8250;</span>
          </summary>
          <div class="px-4 pb-3 text-sm text-muted-foreground">
            <code class="font-mono text-xs">cookies().set("token", jwt, { httpOnly: true, secure: true, sameSite: "strict" })</code>
            in the login route response.
          </div>
        </details>
        <details class="group rounded-md bg-secondary">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
            <span>Protects routes by checking the cookie</span>
            <span class="text-muted-foreground transition-transform group-open:rotate-90">&#8250;</span>
          </summary>
          <div class="px-4 pb-3 text-sm text-muted-foreground">
            <code class="font-mono text-xs">middleware.ts</code> reads the cookie and redirects when it is missing.
          </div>
        </details>
      </div>

      <div data-panel="risks" class="mt-4 hidden">
        <div class="relative w-full overflow-x-auto rounded-md bg-card ring-1 ring-foreground/10">
          <table class="w-full caption-bottom text-sm">
            <thead>
              <tr class="border-b border-border">
                <th class="h-10 px-3 text-left align-middle text-xs font-medium uppercase tracking-wide text-muted-foreground">Risk</th>
                <th class="h-10 px-3 text-left align-middle text-xs font-medium uppercase tracking-wide text-muted-foreground">Severity</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-border hover:bg-secondary/60">
                <td class="px-3 py-2.5 align-middle">cookies().set() may be Server-Action only</td>
                <td class="px-3 py-2.5 align-middle tabular-nums">High</td>
              </tr>
              <tr class="border-b border-border hover:bg-secondary/60">
                <td class="px-3 py-2.5 align-middle">CSRF surface on state-changing routes</td>
                <td class="px-3 py-2.5 align-middle tabular-nums">Medium</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <h2 class="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Load by route</h2>
    <div class="mb-8 rounded-[min(var(--radius-4xl),24px)] bg-card p-5 shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10">
      <canvas id="bars" height="120" aria-label="Requests by route"></canvas>
    </div>

    <h2 class="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Next actions</h2>
    <div class="mb-8 grid gap-1">
      <label class="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-secondary/60">
        <input type="checkbox" class="peer size-4 shrink-0 accent-primary" checked>
        <span class="peer-checked:text-muted-foreground peer-checked:line-through">Generate and hash tokens</span>
      </label>
      <label class="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-secondary/60">
        <input type="checkbox" class="peer size-4 shrink-0 accent-primary">
        <span class="peer-checked:text-muted-foreground peer-checked:line-through">Set the cookie in the login route</span>
      </label>
      <label class="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-secondary/60">
        <input type="checkbox" class="peer size-4 shrink-0 accent-primary">
        <span class="peer-checked:text-muted-foreground peer-checked:line-through">Write the route-protection middleware</span>
      </label>
    </div>

    <h2 class="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Roadmap</h2>
    <ol class="mb-8 flex flex-col gap-4 sm:flex-row sm:gap-3">
      <li class="flex-1 rounded-md bg-secondary p-4">
        <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Phase 1</p>
        <p class="mt-1 text-sm font-medium">Ship cookie auth</p>
      </li>
      <li class="flex-1 rounded-md bg-secondary p-4">
        <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Phase 2</p>
        <p class="mt-1 text-sm font-medium">Protect routes</p>
      </li>
      <li class="flex-1 rounded-md bg-secondary p-4">
        <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">Phase 3</p>
        <p class="mt-1 text-sm font-medium">Add CSRF tokens</p>
      </li>
    </ol>

    <div role="alert" class="rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive ring-1 ring-destructive/25">
      <h5 class="mb-1 font-medium leading-none tracking-tight">Open question</h5>
      <div class="text-sm">Does cookies().set() work inside a Route Handler, or only a Server Action?</div>
    </div>
  </div>

  <script>
    document.querySelectorAll("[data-tabs]").forEach(function (root) {
      root.querySelectorAll("[data-tab]").forEach(function (tab) {
        tab.addEventListener("click", function () {
          root.querySelectorAll("[data-tab]").forEach(function (t) {
            t.dataset.state = t === tab ? "active" : "inactive";
          });
          root.querySelectorAll("[data-panel]").forEach(function (p) {
            p.classList.toggle("hidden", p.dataset.panel !== tab.dataset.tab);
          });
        });
      });
    });

    new Chart(document.getElementById("spark"), {
      type: "line",
      data: {
        labels: ["", "", "", "", "", ""],
        datasets: [
          {
            data: [70, 74, 80, 78, 88, 92],
            borderColor: function (c) {
              return lavishChartColor(0);
            },
            borderWidth: 2,
            fill: false,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        elements: { point: { radius: 0 } },
        scales: { x: { display: false }, y: { display: false } },
      },
    });

    new Chart(document.getElementById("bars"), {
      type: "bar",
      data: {
        labels: ["/login", "/register", "/me", "/logout"],
        datasets: [
          {
            label: "Requests / min",
            data: [420, 130, 610, 90],
            backgroundColor: function (c) {
              return lavishChartColor(c.dataIndex);
            },
            borderRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
      },
    });
  </script>`;

const raw = `<!doctype html>
<html lang="en" class="dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Cookie auth plan · Lavish demo</title>
    ${DESIGN_CDN_SNIPPET}
    ${CHART_CDN_SNIPPET}
  </head>
  <body>
${body}
  </body>
</html>
`;

const config = (await prettier.resolveConfig(fileURLToPath(target))) || {};
const expected = await prettier.format(raw, { ...config, parser: "html" });
const check = process.argv.includes("--check");

if (check) {
  let actual = null;
  try {
    actual = await readFile(target, "utf8");
  } catch {
    // missing file falls through to the mismatch branch below
  }
  if (actual !== expected) {
    console.error("examples/plan-demo.html is out of date. Run `node scripts/build-demo.js` and commit the result.");
    process.exit(1);
  }
  console.log("examples/plan-demo.html is up to date.");
} else {
  await mkdir(new URL("../examples/", import.meta.url), { recursive: true });
  await writeFile(target, expected);
  console.log(`Wrote ${fileURLToPath(target)}`);
}
