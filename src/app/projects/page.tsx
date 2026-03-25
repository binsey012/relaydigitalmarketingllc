import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getUnsplashImages } from "@/lib/unsplash";

export const metadata = {
  title: "Projects | Relay Digital Marketing LLC",
  description: "Explore marketing and custom web development projects optimized for conversion and growth velocity.",
};

export default async function ProjectsPage() {
  const images = await getUnsplashImages("modern office cyberpunk data", 6);

  return (
    <main>
      <PageHero
        eyebrow="Projects"
        title="Execution snapshots from high-velocity growth programs."
        description="A portfolio of conversion-focused builds, campaign systems, and revenue acceleration programs delivered for performance-minded teams."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => (
            <article key={`${image.id}-${index}`} className="soft-card rounded-2xl p-3">
              <div className="relative h-56 overflow-hidden rounded-xl">
                <Image src={image.url} alt={image.alt} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
              </div>
              <h2 className="mt-3 text-lg font-semibold text-white">Momentum Project {index + 1}</h2>
              <p className="mt-2 text-sm text-[#b4ae96]">Cross-channel optimization with measurable conversion lift.</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/projects/case-study/velocity-commerce" className="rounded-full border border-[rgba(244,196,48,0.3)] px-5 py-2 text-sm font-semibold text-[#f4c430]">
            Velocity Commerce
          </Link>
          <Link href="/projects/case-study/saas-funnel-sprint" className="rounded-full border border-[rgba(244,196,48,0.3)] px-5 py-2 text-sm font-semibold text-[#f4c430]">
            SaaS Funnel Sprint
          </Link>
        </div>
      </section>
    </main>
  );
}
