import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta?: ReactNode;
};

export function PageHero({ eyebrow, title, description, cta }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_right_top,rgba(244,196,48,0.12),transparent_28%)]" aria-hidden="true" />
      <div className="mx-auto w-full max-w-7xl px-6 py-18">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">{eyebrow}</p>
      <h1 className="mt-3 max-w-4xl text-5xl font-bold text-white sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-[#c7c0a6] sm:text-lg">{description}</p>
      {cta ? <div className="mt-8">{cta}</div> : null}
      </div>
    </section>
  );
}
