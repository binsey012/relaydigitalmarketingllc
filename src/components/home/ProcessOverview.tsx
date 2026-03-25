import Link from "next/link";
import { processSteps } from "@/lib/content";

export function ProcessOverview() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
      <header className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Our Process</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">A structured delivery model that turns ideas into a conversion-ready website.</h2>
        </div>
        <Link href="/pages/process" className="text-sm font-bold uppercase tracking-[0.12em] text-[#f4c430]">
          Full Process Page
        </Link>
      </header>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {processSteps.map((step, index) => (
          <article key={step.title} className="soft-card rounded-[2rem] p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f4c430] text-sm font-bold text-[#111111]">
              {index + 1}
            </span>
            <h3 className="mt-5 text-xl font-bold text-white">{step.title}</h3>
            <p className="mt-3 text-sm leading-7 text-[#c7c0a6]">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}