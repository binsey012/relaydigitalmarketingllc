import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "SaaS Funnel Sprint Case Study | Relay Digital Marketing LLC",
  description: "A high-velocity demand pipeline build for subscription software growth.",
};

export default function SaasFunnelSprintCaseStudyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Projects / Case Study"
        title="SaaS Funnel Sprint"
        description="Built a full-funnel acquisition system across search, landing pages, and lifecycle content, increasing qualified demos by 61% in one quarter."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20 text-[#d4ceb7]">
        <article className="soft-card rounded-2xl p-7">
          <h2 className="text-2xl font-semibold text-white">Execution Summary</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Offer-led landing architecture and CRO testing cadence</li>
            <li>Intent-segmented paid media strategy with budget controls</li>
            <li>Sales handoff instrumentation for cleaner pipeline attribution</li>
          </ul>
        </article>
      </section>
    </main>
  );
}
