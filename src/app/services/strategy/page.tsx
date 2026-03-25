import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Project & Product Strategy | Relay Digital Marketing LLC",
  description: "Align product positioning, channel strategy, and conversion architecture for measurable ROI.",
};

export default function StrategyServicePage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Project & Product Strategy"
        description="We design ROI-focused digital strategy rooted in audience economics, offer architecture, and channel prioritization so every campaign action serves revenue outcomes."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20 text-[#d4ceb7]">
        <div className="soft-card rounded-2xl p-7">
          <h2 className="text-2xl font-semibold text-white">Deliverables</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>ICP and high-intent segment framework</li>
            <li>Offer ladder and conversion pathway planning</li>
            <li>Quarterly performance experimentation roadmap</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
