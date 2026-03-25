import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Process | Relay Digital Marketing LLC",
  description: "See the high-velocity delivery process for strategy, build, and optimization.",
};

const phases = [
  "Discovery and ROI modeling",
  "Growth architecture and channel mapping",
  "Custom web development and performance hardening",
  "Launch orchestration and analytics validation",
  "Continuous optimization and revenue scaling",
];

export default function ProcessPage() {
  return (
    <main>
      <PageHero
        eyebrow="Pages / Process"
        title="A repeatable framework for compounding digital growth."
        description="Every engagement follows a momentum sequence built to reduce launch friction, eliminate reporting blind spots, and accelerate conversion performance."
      />
      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <ol className="space-y-4">
          {phases.map((phase, index) => (
            <li key={phase} className="soft-card rounded-xl p-5 text-white">
              <span className="mr-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f4c430] text-sm font-bold text-[#111111]">
                {index + 1}
              </span>
              {phase}
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
