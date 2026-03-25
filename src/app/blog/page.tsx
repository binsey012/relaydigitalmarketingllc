import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { blogPosts } from "@/lib/content";

export const metadata = {
  title: "Blog | Relay Digital Marketing LLC",
  description: "Read blog articles about digital marketing websites, SEO, performance, and buyer trust strategy.",
};

export default function BlogPage() {
  return (
    <main>
      <PageHero
        eyebrow="Blog"
        title="Digital marketing articles built for buyers, operators, and service brands planning their next growth move."
        description="This blog expands the site beyond static service copy with useful editorial content around brand trust, SEO foundations, website performance, and conversion structure."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.href} className="soft-card rounded-[2rem] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f4c430]">{post.category}</p>
              <h2 className="mt-4 text-2xl font-bold text-white">{post.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[#c7c0a6]">{post.excerpt}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#8f886f]">{post.readTime}</p>
              <Link href={post.href} className="mt-5 inline-flex rounded-full border border-[rgba(244,196,48,0.24)] px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#f4c430]">
                Read Article
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}