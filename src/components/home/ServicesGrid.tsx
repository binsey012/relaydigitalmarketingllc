import Link from "next/link";
import Image from "next/image";
import type { UnsplashAsset } from "@/lib/unsplash";

const services = [
  {
    title: "Project & Product Strategy",
    description:
      "Map demand, define positioning, and launch ROI-focused digital strategy that turns scattered campaigns into a repeatable revenue model.",
    href: "/services/strategy",
  },
  {
    title: "Enterprise Web Solutions",
    description:
      "Engineer high-converting, high-performance platforms with strict SEO architecture and secure deployment patterns for modern growth teams.",
    href: "/services/web-solutions",
  },
  {
    title: "High-Impact Content Marketing",
    description:
      "Create authority content systems that combine search intent, thought leadership, and conversion sequencing to accelerate qualified pipeline.",
    href: "/services/content-marketing",
  },
];

export function ServicesGrid({ images }: { images: UnsplashAsset[] }) {
  const fallback = images[0] ?? {
    id: "service-fallback",
    url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80&fm=webp",
    alt: "Marketing analytics dashboard",
    author: "Unsplash",
  };

  return (
    <section className="section-shell mx-auto w-full max-w-7xl px-6 py-16">
      <header className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Services</p>
        <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Built like a flagship agency homepage, engineered like a performance funnel.</h2>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service, index) => (
          <article
            key={service.href}
            className="group relative overflow-hidden rounded-[2rem] border border-[rgba(244,196,48,0.14)] bg-[#121313] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.28)] transition hover:-translate-y-1 hover:border-[#f4c430]/60"
          >
            <div className="absolute inset-0">
              <Image src={images[index]?.url ?? fallback.url} alt={images[index]?.alt ?? service.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover opacity-[0.22] transition duration-300 group-hover:scale-105 group-hover:opacity-30" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,19,0.34),rgba(18,19,19,0.96))]" />
            </div>
            <div className="relative z-10">
            <h3 className="text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-4 text-sm leading-7 text-[#b4ae96]">{service.description}</p>
            <Link href={service.href} className="mt-6 inline-block text-sm font-bold uppercase tracking-[0.11em] text-[#f4c430]">
              Learn More
            </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
