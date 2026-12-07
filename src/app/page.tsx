import { Check, Database, MousePointerClick, Palette, Terminal } from "lucide-react";

const setupItems = [
  {
    icon: Terminal,
    title: "Next.js 14 + TypeScript",
    description:
      "App Router project installed with pnpm. Next is pinned to 14.2.35 (patched) because React 18 is required by Material Tailwind.",
  },
  {
    icon: Database,
    title: "PostgreSQL + Prisma",
    description:
      "Prisma 6.19 schema is ready for brand profiles, campaigns, creators, and audits. Run the Docker database with pnpm db:up.",
  },
  {
    icon: Palette,
    title: "Tailwind + Material Tailwind",
    description:
      "Tailwind CSS 3.4 is wrapped with withMT(). The navigation Drawer from the Material Tailwind docs is live in the header menu.",
  },
  {
    icon: MousePointerClick,
    title: "Try the Drawer",
    description:
      "Click the menu button in the top-left corner. It opens the left Material Tailwind Drawer with the product navigation.",
  },
];

const nextSteps = [
  "Build reusable Brand Profiles (niche, audience, competitors, taboo topics).",
  "Add the single-creator audit flow with manual CSV/JSON data upload.",
  "Implement authenticity and purchase-intent comment classification.",
  "Render the Hire / Caution / Skip report with the verbatim Evidence Locker.",
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 text-gray-900 sm:px-6">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          <Check className="h-4 w-4" />
          Project setup complete
        </span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
          AI Influencer Vetting &amp; Purchase-Intent Auditor
        </h1>
        <p className="mt-4 text-base leading-7 text-gray-600">
          Phase 1 foundation for an evidence-backed Instagram and Facebook
          influencer vetting platform: verify real buyer intent, detect fake
          engagement, check brand safety, and recommend a fair deal.
        </p>
      </div>

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        {setupItems.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <item.icon className="h-6 w-6 text-blue-600" />
            <h2 className="mt-3 text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              {item.description}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl bg-gray-900 p-5 text-gray-100 shadow-sm">
          <h2 className="text-lg font-semibold">Run locally</h2>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-black/40 p-4 text-sm leading-7">
{`# terminal 1: PostgreSQL via Docker
pnpm db:up
pnpm db:migrate

# terminal 2: Next.js dev server
pnpm dev`}
          </pre>
          <p className="mt-3 text-sm text-gray-300">
            Open http://localhost:3000 after the dev server starts.
          </p>
        </article>

        <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Next product steps</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-gray-600">
            {nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </section>
    </main>
  );
}
