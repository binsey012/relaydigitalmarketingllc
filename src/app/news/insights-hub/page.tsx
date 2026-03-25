import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Insights Hub | Relay Digital Marketing LLC",
  description: "A curated hub of strategy, SEO, performance, and conversion insights from Relay Digital Marketing.",
};

const featured = [
  { title: "AI Attribution in 2026", href: "/news/ai-attribution-2026" },
  { title: "Engineering Fast Funnels", href: "/news/engineering-fast-funnels" },
];

export default function InsightsHubPage() {
  return (
    <main>
      <PageHero
        eyebrow="News / Insights Hub"
        title="The editorial hub for growth operators and modern service brands."
        description="Use this section to surface strategic content that supports SEO visibility, nurtures trust, and helps buyers understand Relay's technical depth."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((post) => (
            <article key={post.href} className="soft-card rounded-[2rem] p-7">
              <h2 className="text-2xl font-bold text-white">{post.title}</h2>
              <Link href={post.href} className="mt-5 inline-flex rounded-full border border-[rgba(244,196,48,0.3)] px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#f4c430]">
                Read Article
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
