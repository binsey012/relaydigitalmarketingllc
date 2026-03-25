import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "How Digital Marketing Sites Win Trust | Relay Digital Marketing LLC",
  description: "A practical look at how digital marketing homepages build trust before the first contact form submission.",
};

export default function BlogTrustPage() {
  return (
    <main>
      <PageHero
        eyebrow="Blog"
        title="How digital marketing sites win trust in the first five seconds."
        description="Strong buyer confidence usually comes from layout clarity, positioning, proof, and the absence of friction. This article breaks down the first impression layer that shapes every later conversion step."
      />
      <article className="mx-auto w-full max-w-4xl px-6 pb-20 text-base leading-8 text-[#d7cfb0]">
        <p>
          The best agency-style websites make three things obvious immediately: what the company does, who it helps, and why the visitor should believe the claims. That means the hero section cannot rely on visual style alone.
        </p>
        <p className="mt-5">
          Clear service framing, selective social proof, stronger section pacing, and low-friction calls to action all shape whether a visitor stays long enough to evaluate the rest of the site.
        </p>
      </article>
    </main>
  );
}