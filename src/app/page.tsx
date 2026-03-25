import Image from "next/image";
import { Hero } from "@/components/home/Hero";
import { ClientLogoCloud } from "@/components/home/ClientLogoCloud";
import { NewsPreview } from "@/components/home/NewsPreview";
import { PortfolioMasonry } from "@/components/home/PortfolioMasonry";
import { PricingToggle } from "@/components/home/PricingToggle";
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
  const [heroImages, serviceImages, galleryImages, storyImages] = await Promise.all([
    getUnsplashImages("virtual reality business technology professional innovation", 3),
    getUnsplashImages("website design team dashboard analytics office", 3),
    getUnsplashImages("seo analytics ecommerce marketing office", 4),
    getUnsplashImages("creative director presentation modern boardroom marketing", 1),
  ]);

  const storyImage = storyImages[0] ?? heroImages[0] ?? galleryImages[0] ?? {
    id: "story-fallback",
    url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80&fm=webp",
    alt: "Creative strategy meeting",
    author: "Unsplash",
  };

  return (
    <main>
      <TextAdsCarousel />
      <Hero images={heroImages} />
      <ClientLogoCloud />
      <ServicesGrid images={serviceImages} />

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <article className="soft-card overflow-hidden rounded-[2rem] p-3">
          <div className="blob-frame relative h-[460px] overflow-hidden">
            <Image src={storyImage.url} alt={storyImage.alt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </article>
        <article>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Why This Design Direction Works</p>
          <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">A stronger homepage narrative, built for trust before the pitch.</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
            The homepage now leans into the uploaded inspiration: darker stage design, technology-forward energy, and a clearer split between headline message and visual focal point. That makes the brand feel more modern and more decisive.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="soft-card rounded-[1.8rem] p-5">
              <h3 className="text-lg font-semibold text-white">Reference-Led Direction</h3>
              <p className="mt-3 text-sm leading-7 text-[#c7c0a6]">The hero now echoes the uploaded layout with a dark grid field, bold left copy block, and a dominant technology-themed right visual.</p>
            </div>
            <div className="soft-card rounded-[1.8rem] p-5">
              <h3 className="text-lg font-semibold text-white">Performance-First Execution</h3>
              <p className="mt-3 text-sm leading-7 text-[#c7c0a6]">Curated remote imagery, static generation, optimized media formats, and clean semantic structure keep the page visually rich without dragging performance.</p>
            </div>
            <div className="soft-card rounded-[1.8rem] p-5 sm:col-span-2">
              <h3 className="text-lg font-semibold text-white">Conversion-Focused Messaging</h3>
              <p className="mt-3 text-sm leading-7 text-[#c7c0a6]">Every block is still built around business outcomes: stronger perception, better qualified leads, and lower friction for contact and proposal requests.</p>
            </div>
          </div>
        </article>
      </section>

      <StatsCounters />
      <PortfolioMasonry images={galleryImages} />
      <PricingToggle />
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
