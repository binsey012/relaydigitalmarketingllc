import { PageHero } from "@/components/PageHero";
import { processSteps } from "@/lib/content";

export const metadata = {
  title: "Process | Relay Digital Marketing LLC",
  description: "See the high-velocity delivery process for strategy, build, and optimization.",
};

export default function ProcessPage() {
  return (
    <main>
      <PageHero
        eyebrow="Pages / Process"
        title="A repeatable framework for compounding digital growth."
        description="Every engagement follows a momentum sequence built to reduce launch friction, eliminate reporting blind spots, and accelerate conversion performance."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <ol className="grid gap-5 md:grid-cols-2">
          {processSteps.map((phase, index) => (
            <li key={phase.title} className="soft-card rounded-[1.8rem] p-6 text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f4c430] text-sm font-bold text-[#111111]">
                {index + 1}
              </span>
              <h2 className="mt-5 text-2xl font-bold">{phase.title}</h2>
              <p className="mt-4 text-sm leading-8 text-[#c7c0a6]">{phase.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
