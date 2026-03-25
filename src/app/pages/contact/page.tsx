import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Contact | Relay Digital Marketing LLC",
  description: "Start your next high-velocity growth sprint with Relay Digital Marketing LLC.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Pages / Contact"
        title="Let us architect your next growth leap."
        description="Tell us your revenue goals, current constraints, and timeline. We will map the shortest path from digital activity to measurable business impact."
      />
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-6 pb-20 md:grid-cols-2">
        <article className="soft-card rounded-2xl p-7">
          <h2 className="text-2xl font-semibold text-white">Contact Details</h2>
          <p className="mt-4 text-[#d4ceb7]">contact@relaydigitalmarketing.com</p>
          <p className="text-[#d4ceb7]">123 Momentum Way, Tech City</p>
          <p className="mt-4 text-sm text-[#b4ae96]">Response target: under 2 business hours.</p>
        </article>
        <form className="soft-card rounded-2xl p-7" aria-label="Contact form">
          <label className="mb-2 block text-sm font-medium text-white">Name</label>
          <input className="mb-4 w-full rounded-lg border border-[rgba(244,196,48,0.16)] bg-[#0d0e0e] px-3 py-2 text-white" />
          <label className="mb-2 block text-sm font-medium text-white">Email</label>
          <input type="email" className="mb-4 w-full rounded-lg border border-[rgba(244,196,48,0.16)] bg-[#0d0e0e] px-3 py-2 text-white" />
          <label className="mb-2 block text-sm font-medium text-white">Goals</label>
          <textarea rows={4} className="w-full rounded-lg border border-[rgba(244,196,48,0.16)] bg-[#0d0e0e] px-3 py-2 text-white" />
          <button type="submit" className="mt-4 rounded-full bg-[#f4c430] px-5 py-2 font-semibold text-[#111111]">
            Send Request
          </button>
        </form>
      </section>
    </main>
  );
}
