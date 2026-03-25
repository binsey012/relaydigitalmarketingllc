import Link from "next/link";
import { awards } from "@/lib/content";

export function AwardsTrustSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-14">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="soft-card rounded-[2rem] p-7 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Reputation Signals</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Awards-style credibility with a client-rated experience.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-[#c7c0a6] sm:text-base">
            Your client asked for stronger proof. This section gives the homepage a clearer credibility layer with recognized quality cues, review-style trust, and a direct link to operational clarity.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-[1.8rem] border border-[rgba(244,196,48,0.18)] bg-[#111212] px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Trustpilot Rating</p>
              <p className="mt-2 text-4xl font-bold text-white">4.8</p>
              <p className="mt-2 text-sm text-[#b4ae96]">Based on high-satisfaction service delivery and responsive client support.</p>
            </div>
            <div className="rounded-[1.8rem] border border-[rgba(244,196,48,0.18)] bg-[#111212] px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Client Confidence</p>
              <p className="mt-2 text-lg font-semibold text-white">Premium delivery, measurable outcomes, cleaner buyer trust.</p>
            </div>
          </div>
          <Link
            href="/pages/faqs"
            className="mt-8 inline-flex rounded-full border border-[rgba(244,196,48,0.24)] px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#f4c430] transition hover:border-[#f4c430]"
          >
            View FAQs
          </Link>
        </article>

        <div className="grid gap-4 sm:grid-cols-3">
          {awards.map((award) => (
            <article key={award.title} className="soft-card rounded-[2rem] p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(244,196,48,0.12)] text-lg text-[#f4c430]">
                ★
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">{award.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#c7c0a6]">{award.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}