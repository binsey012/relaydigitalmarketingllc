import Image from "next/image";
import { AwardsTrustSection } from "@/components/home/AwardsTrustSection";
import { BlogPreview } from "@/components/home/BlogPreview";
import { Hero } from "@/components/home/Hero";
import { ClientLogoCloud } from "@/components/home/ClientLogoCloud";
import { NewsPreview } from "@/components/home/NewsPreview";
import { PortfolioMasonry } from "@/components/home/PortfolioMasonry";
import { PricingToggle } from "@/components/home/PricingToggle";
import { ProcessOverview } from "@/components/home/ProcessOverview";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { StatsCounters } from "@/components/home/StatsCounters";
import { TextAdsCarousel } from "@/components/home/TextAdsCarousel";
import { getUnsplashImages } from "@/lib/unsplash";

export const metadata = {
  title: "Relay Digital Marketing LLC | Momentum Growth Engine",
  description:
    "Premium full-page digital marketing experience for relaydigitalmarketing.com with curated visuals, conversion architecture, and custom web development.",
};

export default async function Home() {
  const [heroImages, serviceImages, storyImages, portfolioImages] = await Promise.all([
    Promise.all([
      getUnsplashImages("digital marketing team analytics strategy meeting", 1),
      getUnsplashImages("marketing analytics dashboard laptop office", 1),
      getUnsplashImages("digital campaign planning creative office", 1),
    ]).then((items) => items.map((item) => item[0]).filter(Boolean)),
    Promise.all([
      getUnsplashImages("digital strategy workshop business team", 1),
      getUnsplashImages("web development code agency laptop", 1),
      getUnsplashImages("content marketing planning editorial desk", 1),
    ]).then((items) => items.map((item) => item[0]).filter(Boolean)),
    getUnsplashImages("digital marketing team presentation boardroom", 1),
    Promise.all([
      getUnsplashImages("seo analytics report laptop office", 1),
      getUnsplashImages("marketing team meeting campaign planning", 1),
      getUnsplashImages("website design review laptop mobile ui", 1),
      getUnsplashImages("social media strategy planning agency office", 1),
    ]).then((items) => items.map((item) => item[0]).filter(Boolean)),
  ]);

  const storyImage = storyImages[0] ?? heroImages[0] ?? portfolioImages[0] ?? {
    id: "story-fallback",
    url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80&fm=webp",
    alt: "Creative strategy meeting",
    author: "Unsplash",
  };

  const portfolioItems = [
    {
      image: portfolioImages[0] ?? storyImage,
      title: "SEO Visibility Rebuild",
      summary: "Search-focused restructuring for service pages that need cleaner relevance and better lead quality.",
    },
    {
      image: portfolioImages[1] ?? storyImage,
      title: "Campaign Planning Sprint",
      summary: "A collaborative planning cycle that aligns offers, landing pages, and campaign launch sequencing.",
    },
    {
      image: portfolioImages[2] ?? storyImage,
      title: "UX Conversion Review",
      summary: "Interface improvements designed to reduce friction and raise confidence before contact form submission.",
    },
    {
      image: portfolioImages[3] ?? storyImage,
      title: "Social Growth Playbook",
      summary: "Brand-consistent content and campaign planning for more coordinated visibility across channels.",
    },
  ];

  return (
    <main>
      <TextAdsCarousel />
      <Hero images={heroImages} />
      <AwardsTrustSection />
      <ClientLogoCloud />
      <ServicesGrid images={serviceImages} />
      <ProcessOverview />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <article className="soft-card overflow-hidden rounded-[2rem] p-3">
          <div className="blob-frame relative h-[460px] overflow-hidden">
            <Image src={storyImage.url} alt={storyImage.alt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </article>
        <article>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Why Relay Works</p>
          <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">A digital marketing partner that can think strategically and execute visually.</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
            The strongest service websites do not separate design from performance. They combine better positioning, more relevant visuals, stronger trust signals, and a build quality that supports campaigns, SEO, and lead generation together.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="soft-card rounded-[1.8rem] p-5">
              <h3 className="text-lg font-semibold text-white">Relevant Brand Presentation</h3>
              <p className="mt-3 text-sm leading-7 text-[#c7c0a6]">Stock imagery is now focused on real digital marketing contexts such as analytics, campaign strategy, workshops, dashboards, and web execution.</p>
            </div>
            <div className="soft-card rounded-[1.8rem] p-5">
              <h3 className="text-lg font-semibold text-white">Performance-First Execution</h3>
              <p className="mt-3 text-sm leading-7 text-[#c7c0a6]">Curated image selection, static generation, optimized formats, and better content hierarchy help the site feel polished without becoming heavy.</p>
            </div>
            <div className="soft-card rounded-[1.8rem] p-5 sm:col-span-2">
              <h3 className="text-lg font-semibold text-white">Conversion-Focused Messaging</h3>
              <p className="mt-3 text-sm leading-7 text-[#c7c0a6]">Awards, review rating, process clarity, FAQs, and blog content all reduce friction for buyers who need more confidence before they make contact.</p>
            </div>
          </div>
        </article>
      </section>

      <StatsCounters />
      <PortfolioMasonry items={portfolioItems} />
      <PricingToggle />
      <BlogPreview />
      <NewsPreview />

      <section className="mx-auto w-full max-w-7xl px-6 pb-24 pt-8">
        <div className="rounded-[2.2rem] border border-[rgba(244,196,48,0.16)] bg-[linear-gradient(135deg,rgba(20,20,20,0.96),rgba(52,41,8,0.98),rgba(244,196,48,0.18))] px-7 py-10 sm:px-10 sm:py-12 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Ready To Launch</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">Let’s turn relaydigitalmarketing.com into a flagship revenue asset.</h2>
              <p className="mt-4 text-base leading-8 text-[#d7cfb0]">
                This updated full-page layout delivers the darker technology-forward identity your client is pointing toward while staying compatible with your current Next.js and Namecheap VPS stack.
              </p>
            </div>
            <a
              href="/pages/contact"
              className="rounded-full bg-[#f4c430] px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] text-[#111111] transition hover:opacity-95"
            >
              Request Final Review
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
