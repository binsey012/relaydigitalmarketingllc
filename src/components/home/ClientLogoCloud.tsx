const companies = [
  "Apex Commerce",
  "Northstar Health",
  "CloudHarbor",
  "VectorPay",
  "Helix Systems",
  "BrightForge",
];

export function ClientLogoCloud() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-14">
      <div className="soft-card rounded-[2rem] px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Companies Served</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Trusted by ambitious teams that value speed and accountability.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[#b4ae96]">
            We support growth-stage and established brands with conversion architecture, campaign execution, and custom website systems.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => (
            <div
              key={company}
              className="flex min-h-24 items-center justify-center rounded-2xl border border-[rgba(244,196,48,0.14)] bg-[#0f1010] px-5 text-center text-lg font-semibold uppercase tracking-[0.14em] text-[#f6efcf]"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
