import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Technical SEO Foundations Before Scaling Ads | Relay Digital Marketing LLC",
  description: "The SEO and performance work service brands should finish before increasing paid media budgets.",
};

export default function BlogSeoPage() {
  return (
    <main>
      <PageHero
        eyebrow="Blog"
        title="Technical SEO foundations every service brand needs before scaling ads."
        description="Media spend exposes site weaknesses fast. Before increasing campaign budgets, the site should be technically stable, easy to crawl, and structured around clear service intent."
      />
      <article className="mx-auto w-full max-w-4xl px-6 pb-20 text-base leading-8 text-[#d7cfb0]">
        <p>
          Good technical SEO is not just about rankings. It affects landing-page consistency, page speed, metadata integrity, image handling, and how confidently teams can launch new campaign-specific content.
        </p>
        <p className="mt-5">
          Service brands that handle those fundamentals first usually get stronger paid traffic efficiency because the visitor arrives on a page that is easier to trust and easier to navigate.
        </p>
      </article>
    </main>
  );
}