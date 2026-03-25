import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "High-Impact Content Marketing | Relay Digital Marketing LLC",
  description: "Authority-driven content systems that produce compounding search visibility and conversion growth.",
};

export default function ContentMarketingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="High-Impact Content Marketing"
        description="We build content ecosystems that blend strategic narrative, search demand, and conversion intent to capture qualified attention and transform it into sustained pipeline."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20 text-[#d4ceb7]">
        <div className="soft-card rounded-2xl p-7">
          <h2 className="text-2xl font-semibold text-white">Content Program Stack</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Topic clusters built around buying-stage intent</li>
            <li>Editorial systems for velocity without quality loss</li>
            <li>Conversion copy frameworks for product and campaign pages</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
