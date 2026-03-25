import { PageHero } from "@/components/PageHero";
import { StructuredData } from "@/components/StructuredData";

export const metadata = {
  title: "About | Relay Digital Marketing LLC",
  description: "Meet the momentum-focused team behind ROI-driven strategy and custom web development.",
};

export default function AboutPage() {
  return (
    <main>
      <StructuredData pageName="About Relay Digital Marketing" />
      <PageHero
        eyebrow="Pages / About"
        title="Built to turn digital complexity into revenue momentum."
        description="Relay Digital Marketing LLC combines strategist discipline with engineering precision so your campaigns, site architecture, and demand systems move as one high-velocity engine."
      />
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-6 pb-20 md:grid-cols-3">
        <article className="soft-card rounded-2xl p-6 text-[#c7c0a6]">
          <h2 className="text-xl font-semibold text-white">Mission</h2>
          <p className="mt-3">Drive measurable growth through ROI-focused digital strategy and conversion-centered engineering.</p>
        </article>
        <article className="soft-card rounded-2xl p-6 text-[#c7c0a6]">
          <h2 className="text-xl font-semibold text-white">Approach</h2>
          <p className="mt-3">Blend channel intelligence, technical SEO, and product-grade web execution into unified growth programs.</p>
        </article>
        <article className="soft-card rounded-2xl p-6 text-[#c7c0a6]">
          <h2 className="text-xl font-semibold text-white">Outcome</h2>
          <p className="mt-3">Faster launch cycles, stronger retention, and conversion lift you can defend in board-level reporting.</p>
        </article>
      </section>
    </main>
  );
}
