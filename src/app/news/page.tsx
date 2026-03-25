import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "News | Relay Digital Marketing LLC",
  description: "Growth intelligence, technical SEO notes, and custom web development insights.",
};

const posts = [
  {
    title: "AI Attribution in 2026: What High-Growth Teams Must Measure",
    excerpt: "A practical framework for signal quality, incrementality, and channel confidence scoring.",
    href: "/news/ai-attribution-2026",
  },
  {
    title: "Engineering Fast Funnels: How Load Time Shapes Revenue",
    excerpt: "Why the first 800ms of user experience determines campaign ROI and lead quality.",
    href: "/news/engineering-fast-funnels",
  },
];

export default function NewsPage() {
  return (
    <main>
      <PageHero
        eyebrow="News"
        title="Signal-rich insights for growth-focused operators."
        description="Read the latest Relay perspective on data strategy, conversion engineering, and practical execution for modern marketing teams."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.href} className="soft-card rounded-2xl p-6">
              <h2 className="text-2xl font-semibold text-white">{post.title}</h2>
              <p className="mt-3 text-[#b4ae96]">{post.excerpt}</p>
              <Link href={post.href} className="mt-4 inline-block text-sm font-semibold uppercase tracking-[0.12em] text-[#f4c430]">
                Read Article
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
