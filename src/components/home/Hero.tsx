import Image from "next/image";
import Link from "next/link";
import type { UnsplashAsset } from "@/lib/unsplash";

type HeroProps = {
  images: UnsplashAsset[];
};

export function Hero({ images }: HeroProps) {
  const fallback: UnsplashAsset = {
    id: "relay-fallback",
    url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80&fm=webp",
    alt: "Modern digital marketing office",
    author: "Unsplash",
  };
  const primary = images[0] ?? fallback;
  const secondary = images[1] ?? primary;
  const tertiary = images[2] ?? secondary;

  return (
    <section className="critical-hero relative overflow-hidden pb-18 pt-4">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,9,0.88),rgba(8,9,9,0.96))]" aria-hidden="true" />
      <div className="absolute inset-0 opacity-80" aria-hidden="true" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      <div className="absolute left-0 right-0 bottom-0 h-36 bg-[radial-gradient(70%_140%_at_20%_100%,#050505_38%,transparent_39%),radial-gradient(60%_120%_at_58%_100%,#050505_33%,transparent_34%),radial-gradient(70%_140%_at_100%_100%,#050505_36%,transparent_37%)]" aria-hidden="true" />
      <div className="hero-cloud hero-cloud-left" aria-hidden="true" />
      <div className="hero-cloud hero-cloud-center" aria-hidden="true" />
      <div className="hero-cloud hero-cloud-right" aria-hidden="true" />
      <div className="absolute right-[11%] top-[22%] h-24 w-24 rounded-full bg-[radial-gradient(circle,#ffe89a_0%,#f4c430_44%,#b18300_100%)] blur-[1px]" aria-hidden="true" />
      <div className="absolute right-[16%] top-[48%] h-7 w-7 rounded-full bg-[#17b3ff] shadow-[0_0_18px_rgba(23,179,255,0.55)]" aria-hidden="true" />
      <div className="absolute right-[8%] top-[38%] h-16 w-16 rounded-full bg-[radial-gradient(circle,#ff9af6_0%,#d34bd1_65%,#8d1f9a_100%)]" aria-hidden="true" />
      <div className="hero-planet-ring" aria-hidden="true" />
      <div className="hero-tech-orbit" aria-hidden="true" />
      <div className="hero-trajectory" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 pb-10 pt-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <article className="relative z-10">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[rgba(244,196,48,0.18)] bg-[rgba(244,196,48,0.08)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f4c430]">
            Smart Digital Growth Solutions
          </p>
          <h1 className="critical-title max-w-3xl text-5xl font-bold leading-[0.94] text-white sm:text-6xl xl:text-[5.4rem]">
            We Build Digital Marketing Websites That Look Premium And Convert With Clarity.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#c7c0a6] sm:text-lg">
            Relay Digital Marketing combines strategy, SEO structure, premium UI direction, and performance-ready implementation to help service brands look more credible and close more qualified leads.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services/strategy"
              className="rounded-full bg-[#f4c430] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#111111] transition hover:scale-[1.02]"
            >
              Get Started Now
            </Link>
            <Link
              href="/pages/contact"
              className="rounded-full border border-[rgba(244,196,48,0.2)] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#f7f0d4] transition hover:border-[#f4c430] hover:text-[#f4c430]"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="soft-card rounded-[1.75rem] p-5">
              <p className="text-sm uppercase tracking-[0.15em] text-[#f4c430]">Performance</p>
              <p className="mt-2 text-3xl font-bold text-white">0.8s Target</p>
              <p className="mt-2 text-sm text-[#b4ae96]">Above-the-fold speed for premium marketing experiences.</p>
            </div>
            <div className="soft-card rounded-[1.75rem] p-5">
              <p className="text-sm uppercase tracking-[0.15em] text-[#f4c430]">Retention</p>
              <p className="mt-2 text-3xl font-bold text-white">98%</p>
              <p className="mt-2 text-sm text-[#b4ae96]">Trusted by clients who need strategy, design, and execution together.</p>
            </div>
          </div>
        </article>

        <article className="relative z-10 min-h-[640px]">
          <div className="absolute left-[12%] top-[8%] hidden h-20 w-28 rounded-[999px] bg-white/6 blur-sm lg:block" aria-hidden="true" />
          <div className="absolute left-[8%] top-[18%] hidden h-12 w-16 rounded-[999px] bg-white/6 blur-sm lg:block" aria-hidden="true" />
          <div className="absolute left-[36%] top-[56%] hidden h-14 w-20 rounded-[999px] bg-white/6 blur-sm lg:block" aria-hidden="true" />
          <div className="absolute left-[30%] top-[24%] hidden rounded-[1.2rem] border border-[rgba(244,196,48,0.16)] bg-[#111111]/84 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-[#f4c430] backdrop-blur-md lg:block">
            SEO Ready
          </div>
          <div className="absolute left-[41%] top-[31%] hidden rounded-[1.2rem] border border-[rgba(23,179,255,0.22)] bg-[#111111]/84 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-[#7fdcff] backdrop-blur-md lg:block">
            CRO Focused
          </div>

          <div className="absolute right-[14%] top-[6%] h-[540px] w-[420px] overflow-hidden rounded-[2rem] border border-[rgba(244,196,48,0.14)] bg-[#111111] lg:w-[470px]">
            <Image src={primary.url} alt={primary.alt} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-center opacity-92 drop-shadow-[0_24px_60px_rgba(0,0,0,0.45)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.08),rgba(10,10,10,0.34))]" />
          </div>

          <div className="absolute left-[10%] top-[16%] rounded-2xl border border-[rgba(244,196,48,0.12)] bg-[#101111]/82 p-4 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f4c430]">Digital Marketing</p>
            <p className="mt-2 text-sm text-[#d7d0b6]">SEO, campaigns, analytics, content, and premium website execution.</p>
          </div>

          <div className="absolute left-[18%] bottom-[14%] max-w-xs rounded-[1.6rem] border border-[rgba(244,196,48,0.14)] bg-[#101111]/86 p-5 shadow-[0_20px_55px_rgba(0,0,0,0.28)] backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f4c430]">Creative Direction</p>
            <p className="mt-3 text-sm leading-7 text-[#c7c0a6]">
              Relevant marketing visuals, sharper proof hierarchy, and higher-trust presentation built for service businesses competing on expertise.
            </p>
          </div>

          <div className="absolute right-[4%] top-[54%] hidden h-36 w-36 overflow-hidden rounded-full border border-[rgba(244,196,48,0.2)] bg-[#111111] p-2 lg:block">
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image src={secondary.url} alt={secondary.alt} fill sizes="180px" className="object-cover" />
            </div>
          </div>

          <div className="absolute right-[26%] top-[14%] hidden h-4 w-4 rounded-full bg-[#17b3ff] shadow-[0_0_16px_rgba(23,179,255,0.55)] lg:block" aria-hidden="true" />
          <div className="absolute right-[24%] top-[70%] hidden h-10 w-10 rounded-full bg-[radial-gradient(circle,#ff97f4_0%,#d94dd4_65%,#862493_100%)] lg:block" aria-hidden="true" />
          <div className="absolute right-[18%] top-[22%] hidden h-8 w-8 rounded-full bg-[radial-gradient(circle,#8fe6ff_0%,#19b4ff_70%,#0a5f8f_100%)] lg:block" aria-hidden="true" />
          <div className="absolute right-[34%] top-[18%] hidden h-3 w-3 rounded-full bg-[#f4c430] shadow-[0_0_16px_rgba(244,196,48,0.4)] lg:block" aria-hidden="true" />
          <div className="absolute right-[38%] top-[44%] hidden h-24 w-24 overflow-hidden rounded-full border border-[rgba(244,196,48,0.16)] bg-[#111111] p-2 lg:block">
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image src={tertiary.url} alt={tertiary.alt} fill sizes="120px" className="object-cover" />
            </div>
          </div>

          <svg className="absolute left-[48%] top-[20%] hidden h-[220px] w-[220px] lg:block" viewBox="0 0 220 220" fill="none" aria-hidden="true">
            <circle cx="110" cy="110" r="76" stroke="rgba(244,196,48,0.22)" strokeWidth="1.5" strokeDasharray="7 9" />
            <circle cx="110" cy="110" r="104" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <circle cx="184" cy="90" r="7" fill="#f4c430" />
            <circle cx="72" cy="182" r="5" fill="#17b3ff" />
          </svg>

          <svg className="absolute left-[54%] top-[38%] hidden h-36 w-36 lg:block" viewBox="0 0 160 160" fill="none" aria-hidden="true">
            <ellipse cx="80" cy="80" rx="42" ry="22" stroke="rgba(244,196,48,0.56)" strokeWidth="2.5" />
            <circle cx="80" cy="80" r="26" fill="url(#planetGradient)" />
            <defs>
              <radialGradient id="planetGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(68 68) rotate(45) scale(42)">
                <stop stopColor="#ffd98d" />
                <stop offset="0.6" stopColor="#f4c430" />
                <stop offset="1" stopColor="#7d5d05" />
              </radialGradient>
            </defs>
          </svg>
        </article>
      </div>
    </section>
  );
}
