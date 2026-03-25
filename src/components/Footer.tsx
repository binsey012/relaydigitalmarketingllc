import Link from "next/link";

const quickLinks = [
  { label: "Strategy Services", href: "/services/strategy" },
  { label: "Enterprise Web Solutions", href: "/services/web-solutions" },
  { label: "Case Studies", href: "/projects" },
  { label: "Contact", href: "/pages/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[rgba(244,196,48,0.14)] bg-[#0c0d0d] text-[#f7f0d4]">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-14 md:grid-cols-4">
        <section>
          <h2 className="text-lg font-semibold">Relay Digital Marketing LLC</h2>
          <p className="mt-3 text-sm leading-7 text-[#b4ae96]">
            ROI-focused digital strategy and custom web development engineered for high-velocity revenue growth.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#f4c430]">relaydigitalmarketing.com</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">Quick Links</h2>
          <ul className="mt-3 space-y-2 text-sm text-[#b4ae96]">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#f4c430] transition">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-semibold">Core Focus</h2>
          <ul className="mt-3 space-y-2 text-sm text-[#b4ae96]">
            <li>Namecheap VPS deployment readiness</li>
            <li>Conversion-first landing architecture</li>
            <li>Technical SEO and schema markup</li>
            <li>Analytics and campaign optimization</li>
          </ul>
        </section>
        <address className="not-italic text-sm text-[#b4ae96]">
          <h2 className="text-lg font-semibold text-[#f7f0d4]">Contact</h2>
          <p className="mt-3">contact@relaydigitalmarketing.com</p>
          <p>123 Momentum Way, Tech City</p>
          <p className="mt-3 text-[#928b76]">Every major section now routes to its own dedicated page and proposal path.</p>
        </address>
      </div>
    </footer>
  );
}
