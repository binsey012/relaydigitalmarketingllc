import Link from "next/link";
import { blogPosts } from "@/lib/content";

export function BlogPreview() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Blog</p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Fresh articles for clients evaluating digital marketing, web performance, and trust-building design.</h2>
        </div>
        <Link href="/blog" className="text-sm font-bold uppercase tracking-[0.12em] text-[#f4c430]">
          Explore Blog
        </Link>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.href} className="soft-card rounded-[2rem] p-7">
            <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#f4c430]">
              <span>{post.category}</span>
              <span className="text-[#b4ae96]">{post.readTime}</span>
            </div>
            <h3 className="mt-5 text-2xl font-bold text-white">{post.title}</h3>
            <p className="mt-4 text-sm leading-7 text-[#c7c0a6]">{post.excerpt}</p>
            <Link href={post.href} className="mt-5 inline-flex text-sm font-bold uppercase tracking-[0.12em] text-[#f4c430]">
              Read Blog Post
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}