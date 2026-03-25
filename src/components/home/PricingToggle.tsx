"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type BillingCycle = "monthly" | "yearly";

type Plan = {
  name: string;
  monthly: number;
  yearly: number;
  description: string;
  cta: string;
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Launch",
    monthly: 1900,
    yearly: 1800,
    description: "Core strategy stack with conversion tracking and campaign execution for emerging teams.",
    cta: "Start Launch",
  },
  {
    name: "Scale",
    monthly: 3900,
    yearly: 3500,
    description: "Multi-channel growth program with CRO sprints, custom web development, and attribution analytics.",
    cta: "Choose Scale",
    popular: true,
  },
  {
    name: "Command",
    monthly: 6900,
    yearly: 6200,
    description: "Embedded growth engineering pod for enterprise organizations requiring aggressive expansion velocity.",
    cta: "Book Command",
  },
];

export function PricingToggle() {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");

  const subtitle = useMemo(
    () => (cycle === "monthly" ? "Flexible month-to-month execution" : "Two months free with annual commitment"),
    [cycle]
  );

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4c430]">Pricing</p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Performance-first plans built to compound ROI.</h2>
          <p className="mt-2 text-sm text-white/75">{subtitle}</p>
        </div>
        <div className="inline-flex rounded-full border border-[rgba(244,196,48,0.16)] bg-[#121313] p-1 text-sm shadow-[0_16px_40px_rgba(0,0,0,0.28)]">
          <button
            onClick={() => setCycle("monthly")}
            className={`rounded-full px-4 py-2 transition ${cycle === "monthly" ? "bg-[#f4c430] text-[#111111]" : "text-[#b4ae96]"}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setCycle("yearly")}
            className={`rounded-full px-4 py-2 transition ${cycle === "yearly" ? "bg-[#f4c430] text-[#111111]" : "text-[#b4ae96]"}`}
          >
            Yearly
          </button>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan, index) => {
          const price = cycle === "monthly" ? plan.monthly : plan.yearly;

          return (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.35, delay: index * 0.07 }}
              className={`relative rounded-[2rem] border p-6 shadow-[0_18px_55px_rgba(0,0,0,0.28)] ${plan.popular ? "border-[#f4c430]/40 bg-[#17140a]" : "border-[rgba(244,196,48,0.14)] bg-[#121313]"}`}
            >
              {plan.popular ? (
                <span className="absolute -top-3 right-4 rounded-full bg-[#f4c430] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#111111] animate-pulse">
                  Most Popular
                </span>
              ) : null}
              <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-4 text-4xl font-bold text-white">
                ${price}
                <span className="text-sm font-medium text-[#b4ae96]">/mo</span>
              </p>
              <p className="mt-4 text-sm leading-7 text-[#b4ae96]">{plan.description}</p>
              <button className="mt-6 rounded-full bg-[#f4c430] px-5 py-2 text-sm font-semibold text-[#111111] transition hover:opacity-95">
                {plan.cta}
              </button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
