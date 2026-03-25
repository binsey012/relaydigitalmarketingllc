import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Velocity Commerce Case Study | Relay Digital Marketing LLC",
  description: "How Relay engineered a custom commerce growth stack with conversion gains.",
};

export default function VelocityCommerceCaseStudyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Projects / Case Study"
        title="Velocity Commerce"
        description="Replatformed a legacy funnel into a custom Next.js commerce experience, reducing above-the-fold load to under 0.8 seconds and lifting conversion rate by 34%."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20 text-[#d4ceb7]">
        <article className="soft-card rounded-2xl p-7">
          <h2 className="text-2xl font-semibold text-white">Highlights</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Technical SEO migration with zero ranking loss</li>
            <li>Conversion-focused checkout sequence redesign</li>
            <li>Cross-channel attribution model for campaign spend optimization</li>
          </ul>
        </article>
      </section>
    </main>
  );
}
