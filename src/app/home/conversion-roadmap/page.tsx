import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Conversion Roadmap | Relay Digital Marketing LLC",
  description: "The step-by-step roadmap Relay uses to turn marketing websites into measurable revenue channels.",
};

const roadmap = [
  "Position the offer and clarify trust signals above the fold",
  "Design content flow for authority, proof, and CTA momentum",
  "Build fast pages with structured SEO and analytics readiness",
  "Launch with CRO checkpoints and lead capture instrumentation",
];

export default function ConversionRoadmapPage() {
  return (
    <main>
      <PageHero
        eyebrow="Home / Conversion Roadmap"
        title="The conversion roadmap behind every Relay build."
        description="A better-looking design only matters if it supports lead quality, buyer trust, and technical performance. This roadmap defines how we sequence those layers."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          {roadmap.map((item, index) => (
            <article key={item} className="soft-card rounded-[2rem] p-6">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#f4c430]">Step {index + 1}</p>
              <p className="mt-3 text-lg font-semibold text-white">{item}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
