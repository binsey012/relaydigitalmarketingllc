import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Enterprise Web Solutions | Relay Digital Marketing LLC",
  description: "Custom Web Development with high-performance architecture and technical SEO precision.",
};

export default function WebSolutionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Enterprise Web Solutions"
        description="From conversion-focused UX systems to robust Next.js deployments, our custom web development practice is engineered for speed, scalability, and high-intent lead capture."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20 text-[#d4ceb7]">
        <div className="soft-card rounded-2xl p-7">
          <h2 className="text-2xl font-semibold text-white">Core Capabilities</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>High-performance Next.js architecture and SSG</li>
            <li>Technical SEO and schema-first implementation</li>
            <li>Analytics instrumentation and event-driven attribution</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
