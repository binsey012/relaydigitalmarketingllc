import Image from "next/image";
import Link from "next/link";
import type { UnsplashAsset } from "@/lib/unsplash";

type PortfolioItem = {
  image: UnsplashAsset;
  title: string;
  summary: string;
};

type PortfolioMasonryProps = {
  items: PortfolioItem[];
};

export function PortfolioMasonry({ items }: PortfolioMasonryProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Featured Work</p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Case-study visuals that feel curated, not generic.</h2>
        </div>
        <Link href="/projects" className="text-sm font-semibold uppercase tracking-[0.12em] text-[#f4c430]">
          View All Projects
        </Link>
      </header>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <article key={`${item.image.id}-${index}`} className="group overflow-hidden rounded-[2rem] border border-[rgba(244,196,48,0.14)] bg-[#121313] p-3 shadow-[0_18px_55px_rgba(0,0,0,0.28)]">
            <div className={`relative w-full overflow-hidden rounded-[1.4rem] ${index === 0 || index === 3 ? "h-96" : "h-72"}`}>
              <Image src={item.image.url} alt={item.image.alt} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(31,23,48,0.72))]" />
              <div className="absolute bottom-0 left-0 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f6dc83]">Portfolio Highlight</p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-white/85">
                  <span className="block text-base font-semibold text-white">{item.title}</span>
                  <span className="mt-2 block">{item.summary}</span>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
