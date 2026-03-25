import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Case Studies | Relay Digital Marketing LLC",
  description: "Browse Relay Digital Marketing case studies focused on web performance, SEO, and conversion growth.",
};

const cases = [
  {
    title: "Velocity Commerce",
    href: "/projects/case-study/velocity-commerce",
    summary: "A premium ecommerce replatform that improved speed, SEO resilience, and checkout conversion.",
  },
  {
    title: "SaaS Funnel Sprint",
    href: "/projects/case-study/saas-funnel-sprint",
    summary: "A high-velocity demand generation program with stronger funnel continuity and demo growth.",
  },
];

export default function CaseStudiesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Projects / Case Studies"
        title="Detailed proof for buyers who want outcomes, not just aesthetics."
        description="Each case study shows how Relay combines visual presentation, conversion logic, and technical execution into measurable business lift."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {cases.map((item) => (
            <article key={item.href} className="soft-card rounded-[2rem] p-7">
              <h2 className="text-2xl font-bold text-white">{item.title}</h2>
              <p className="mt-3 text-[#b4ae96]">{item.summary}</p>
              <Link href={item.href} className="mt-5 inline-flex rounded-full bg-[#f4c430] px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#111111]">
                View Case Study
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
