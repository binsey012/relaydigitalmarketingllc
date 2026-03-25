"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const companies = [
  "Apex Commerce",
  "Northstar Health",
  "CloudHarbor",
  "VectorPay",
  "Helix Systems",
  "BrightForge",
];

export function TextAdsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % companies.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="border-y border-[rgba(244,196,48,0.12)] bg-[#0b0c0c]">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-6 py-3 text-[#b4ae96]">
        <span className="shrink-0 rounded-full bg-[#f4c430] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#111111]">
          Companies Served
        </span>
        <div className="relative h-6 min-w-0 flex-1 overflow-hidden text-sm">
          <AnimatePresence mode="wait">
            <motion.p
              key={companies[activeIndex]}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="absolute left-0 top-0 whitespace-nowrap font-medium text-[#f6efcf]"
            >
              Relay has supported <span className="text-[#f4c430]">{companies[activeIndex]}</span> with digital strategy, design systems, and conversion-focused execution.
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
