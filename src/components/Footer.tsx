import Link from "next/link";

const quickLinks = [
  { label: "Strategy Services", href: "/services/strategy" },
  { label: "Enterprise Web Solutions", href: "/services/web-solutions" },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/pages/faqs" },
];

export function Footer() {
  return (
    <footer className="border-t border-[rgba(244,196,48,0.14)] bg-[#0c0d0d] text-[#f7f0d4]">
      <div className="mx-auto w-full max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_1.25fr]">
          <section className="max-w-xl">
            <h2 className="text-6xl font-bold leading-[0.92] text-white sm:text-7xl">Let&apos;s Talk</h2>
            <p className="mt-6 text-base leading-8 text-[#b4ae96]">
              Build a sharper digital presence with stronger trust signals, cleaner messaging, and a website that supports SEO, campaigns, and conversion performance together.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { label: "Fb", href: "#" },
                { label: "In", href: "#" },
                { label: "Ig", href: "#" },
                { label: "Li", href: "#" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(244,196,48,0.2)] bg-[#121313] text-sm font-bold text-white transition hover:border-[#f4c430] hover:text-[#f4c430]"
                  aria-label={social.label}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">Explore</h2>
            <ul className="mt-6 space-y-4 text-base text-[#d5cfb6]">
              <li>
                <Link href="/services/web-solutions" className="transition hover:text-[#f4c430]">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/strategy" className="transition hover:text-[#f4c430]">
                  Digital Strategy
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition hover:text-[#f4c430]">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-[#f4c430]">
                  Blog Articles
                </Link>
              </li>
              <li>
                <Link href="/pages/faqs" className="transition hover:text-[#f4c430]">
                  FAQs
                </Link>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">Get the latest inspiration & insights</h2>
            <form className="mt-6">
              <div className="flex items-center rounded-full border border-[rgba(244,196,48,0.18)] bg-[#121313] p-2 shadow-[0_20px_55px_rgba(0,0,0,0.28)]">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-transparent px-5 py-3 text-sm text-white outline-none placeholder:text-[#8b856f]"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#f4c430] text-[#111111] transition hover:opacity-95"
                  aria-label="Subscribe"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 12L20 4L14 20L11 13L4 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </form>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xl font-bold text-white">Address</h3>
                <p className="mt-4 text-base leading-8 text-[#d5cfb6]">123 Momentum Way, Tech City</p>
                <p className="text-base leading-8 text-[#d5cfb6]">relaydigitalmarketing.com</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Support</h3>
                <p className="mt-4 text-base leading-8 text-[#d5cfb6]">contact@relaydigitalmarketing.com</p>
                <p className="text-base leading-8 text-[#d5cfb6]">Trustpilot rating: 4.8</p>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(244,196,48,0.12)] pt-7 text-sm text-[#8f886f]">
          <p>© Relay Digital Marketing LLC</p>
          <div className="flex flex-wrap gap-5">
            {quickLinks.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-[#f4c430]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
