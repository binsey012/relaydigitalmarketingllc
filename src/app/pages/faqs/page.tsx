import { PageHero } from "@/components/PageHero";
import { faqItems } from "@/lib/content";

export const metadata = {
  title: "FAQs | Relay Digital Marketing LLC",
  description: "Frequently asked questions about Relay's digital marketing, website, SEO, and optimization approach.",
};

export default function FaqsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Pages / FAQs"
        title="Common questions buyers ask before choosing a digital marketing partner."
        description="This page helps reduce decision friction by answering the operational, technical, and strategic questions that usually surface during evaluation."
      />
      <section className="mx-auto w-full max-w-5xl px-6 pb-20">
        <div className="space-y-4">
          {faqItems.map((item) => (
            <article key={item.question} className="soft-card rounded-[1.8rem] p-6">
              <h2 className="text-2xl font-bold text-white">{item.question}</h2>
              <p className="mt-4 text-sm leading-8 text-[#c7c0a6]">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}