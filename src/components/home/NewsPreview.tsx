import Link from "next/link";

const posts = [
  {
    title: "AI Attribution in 2026: What High-Growth Teams Must Measure",
    href: "/news/ai-attribution-2026",
  },
  {
    title: "Engineering Fast Funnels: How Load Time Shapes Revenue",
    href: "/news/engineering-fast-funnels",
  },
];

export function NewsPreview() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 pb-20 pt-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">News</p>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Fresh strategy and engineering insights.</h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-white/70">Editorial content designed to reinforce authority, improve search visibility, and support service-page conversions.</p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.href} className="rounded-[2rem] border border-[rgba(244,196,48,0.14)] bg-[#121313] p-7 shadow-[0_18px_55px_rgba(0,0,0,0.28)]">
            <h3 className="text-xl font-semibold text-white">{post.title}</h3>
            <p className="mt-4 text-sm leading-7 text-[#b4ae96]">High-trust commentary for operators who care about performance marketing, conversion architecture, and digital execution quality.</p>
            <Link href={post.href} className="mt-4 inline-block text-sm font-bold uppercase tracking-[0.12em] text-[#f4c430]">
              Read Insight
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
