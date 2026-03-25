import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Designing A Premium Homepage Without Slowing Down | Relay Digital Marketing LLC",
  description: "How to make a homepage feel premium while protecting performance and conversion flow.",
};

export default function BlogPerformancePage() {
  return (
    <main>
      <PageHero
        eyebrow="Blog"
        title="Designing a homepage that feels premium without slowing down."
        description="Modern service brands want strong visuals, but a premium presentation only works if load behavior, mobile responsiveness, and content hierarchy stay disciplined."
      />
      <article className="mx-auto w-full max-w-4xl px-6 pb-20 text-base leading-8 text-[#d7cfb0]">
        <p>
          The solution is not to remove visual ambition. It is to control the weight of imagery, use better section sequencing, and make the primary call to action visible before decorative layers become the focus.
        </p>
        <p className="mt-5">
          When the build is engineered properly, the site can look richer, communicate more authority, and still maintain the performance needed for real marketing outcomes.
        </p>
      </article>
    </main>
  );
}