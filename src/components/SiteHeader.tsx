import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { navItems } from "@/lib/navigation";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-[rgba(8,9,9,0.92)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3 text-[11px] uppercase tracking-[0.14em] text-[#b4ae96]">
        <div className="flex flex-wrap items-center gap-4">
          <span>End Of Quarter Growth Sprint</span>
          <span className="font-semibold text-[#f4c430]">Save up to 35% on launch retainers</span>
        </div>
        <div className="flex items-center gap-4">
          <span>relaydigitalmarketing.com</span>
          <span className="hidden sm:inline">contact@relaydigitalmarketing.com</span>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pb-5">
        <div className="flex items-center justify-between gap-4 rounded-full border border-[rgba(244,196,48,0.14)] bg-[#121313] px-3 py-3 shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
          <BrandLogo />

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => (
                <li key={item.label} className="group relative py-2">
                  {item.href ? (
                    <Link href={item.href} className="text-[15px] font-semibold text-[#f7f0d4] transition hover:text-[#f4c430]">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="cursor-default text-sm font-medium text-[#f7f0d4]">{item.label}</span>
                  )}

                  {item.children ? (
                    <div className="pointer-events-none absolute left-0 top-full z-20 min-w-84 pt-3 opacity-0 transition duration-150 group-hover:pointer-events-auto group-hover:opacity-100">
                      <div className="rounded-[1.4rem] border border-[rgba(244,196,48,0.16)] bg-[#111212] p-4 shadow-[0_26px_60px_rgba(0,0,0,0.34)]">
                      <ul className="space-y-2">
                        {item.children.map((child) => (
                          <li key={child.label} className="rounded-2xl hover:bg-[rgba(244,196,48,0.08)]">
                            {child.href ? (
                              <Link href={child.href} className="block rounded-2xl px-3 py-2 text-sm font-semibold text-[#f7f0d4] hover:text-[#f4c430]">
                                {child.label}
                              </Link>
                            ) : (
                              <div className="rounded-2xl px-3 py-2 text-sm font-semibold text-[#f7f0d4]">{child.label}</div>
                            )}
                            {child.children ? (
                              <ul className="mt-2 space-y-1 border-l border-[rgba(244,196,48,0.18)] pl-3">
                                {child.children.map((nested) => (
                                  <li key={nested.href}>
                                    <Link href={nested.href ?? "/"} className="block px-1 py-1 text-xs font-medium text-[#b4ae96] hover:text-[#f4c430]">
                                      {nested.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                      </div>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden xl:flex items-center gap-3 pr-2">
            <Link
              href="/pages/contact"
              className="rounded-full bg-[#f4c430] px-6 py-3 text-sm font-bold text-[#111111] transition hover:scale-[1.02]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <nav aria-label="Mobile navigation" className="px-6 pb-4 lg:hidden">
        <details className="rounded-[1.6rem] border border-[rgba(244,196,48,0.14)] bg-[#121313] p-4 text-[#f7f0d4] shadow-[0_24px_60px_rgba(0,0,0,0.34)]">
          <summary className="cursor-pointer text-sm font-semibold">Menu</summary>
          <ul className="mt-3 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
                {item.children ? (
                  <ul className="mt-1 border-l border-[rgba(244,196,48,0.16)] pl-3 text-[#b4ae96]">
                    {item.children.map((child) => (
                      <li key={`${item.label}-${child.label}`} className="py-1">
                        {child.href ? <Link href={child.href}>{child.label}</Link> : <span>{child.label}</span>}
                        {child.children ? (
                          <ul className="mt-1 space-y-1 pl-3 text-xs">
                            {child.children.map((nested) => (
                              <li key={`${child.label}-${nested.label}`}>
                                <Link href={nested.href ?? "/"}>{nested.label}</Link>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <Link href="/pages/contact" className="mt-4 inline-flex rounded-full bg-[#f4c430] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#111111]">
            Contact Us
          </Link>
        </details>
      </nav>
    </header>
  );
}
