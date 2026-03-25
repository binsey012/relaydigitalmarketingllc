import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Engineering Fast Funnels | Relay Digital Marketing LLC",
  description: "How performance engineering and conversion UX combine to accelerate marketing ROI.",
};

export default function EngineeringFastFunnelsArticlePage() {
  return (
    <main>
      <PageHero
        eyebrow="News"
        title="Engineering Fast Funnels: How Load Time Shapes Revenue"
        description="In modern demand systems, performance is no longer a nice-to-have. The first render sequence determines bounce probability, trust perception, and conversion depth."
      />
      <article className="mx-auto w-full max-w-4xl px-6 pb-20 text-base leading-8 text-white/85">
        <p>
          Designing for sub-second above-the-fold speed requires strict asset budgets, smart image strategy, and server rendering discipline.
          Teams that execute this consistently reduce paid media waste and improve funnel efficiency.
        </p>
      </article>
    </main>
  );
}
