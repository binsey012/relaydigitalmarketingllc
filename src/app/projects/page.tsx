import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getUnsplashImages } from "@/lib/unsplash";

export const metadata = {
  title: "Projects | Relay Digital Marketing LLC",
  description: "Explore marketing and custom web development projects optimized for conversion and growth velocity.",
};

const projectCards = [
  {
    title: "SEO Performance Dashboard",
    summary: "Analytics-led optimization built around keyword visibility, landing-page clarity, and cleaner reporting.",
    query: "seo dashboard analytics marketing laptop",
  },
  {
    title: "Campaign Landing Experience",
    summary: "A more polished service landing experience designed for authority, proof, and lower drop-off.",
    query: "digital marketing landing page design team review",
  },
  {
    title: "Paid Media Reporting System",
    summary: "Sharper reporting workflows for paid campaigns, conversion benchmarks, and channel performance reviews.",
    query: "paid media analytics dashboard agency",
  },
  {
    title: "Content Strategy Workshop",
    summary: "Editorial planning and audience intent mapping for a long-term organic visibility program.",
    query: "content strategy workshop office marketing team",
  },
  {
    title: "Website UX Refinement",
    summary: "Mobile-first interface reviews focused on trust, readability, and higher-quality lead capture.",
    query: "website ux review laptop team digital agency",
  },
  {
    title: "Social Campaign Planning",
    summary: "Campaign concepting and brand-consistent creative planning for coordinated promotion cycles.",
    query: "social media campaign planning office team",
  },
];

export default async function ProjectsPage() {
  const images = await Promise.all(projectCards.map(async (item) => (await getUnsplashImages(item.query, 1))[0]));

  return (
    <main>
      <PageHero
        eyebrow="Projects"
        title="Execution snapshots from high-velocity growth programs."
        description="A portfolio of conversion-focused builds, campaign systems, and revenue acceleration programs delivered for performance-minded teams."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectCards.map((project, index) => {
            const image = images[index];

            return (
            <article key={project.title} className="soft-card rounded-2xl p-3">
              <div className="relative h-56 overflow-hidden rounded-xl">
                {image ? <Image src={image.url} alt={image.alt} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" /> : null}
              </div>
              <h2 className="mt-3 text-lg font-semibold text-white">{project.title}</h2>
              <p className="mt-2 text-sm text-[#b4ae96]">{project.summary}</p>
            </article>
          );})}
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
