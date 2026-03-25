"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type CounterItem = {
  label: string;
  value: number;
  suffix: string;
};

const counters: CounterItem[] = [
  { label: "Campaigns Accelerated", value: 500, suffix: "+" },
  { label: "Client Retention", value: 98, suffix: "%" },
  { label: "Average Funnel Load", value: 0.8, suffix: "s" },
  { label: "Revenue Channels Built", value: 120, suffix: "+" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { amount: 0.6, once: true });

  useEffect(() => {
    if (!inView) return;

    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setDisplayValue(value * progress);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, value]);

  const formatted = value < 1 ? displayValue.toFixed(2) : Math.round(displayValue).toString();

  return (
    <span ref={ref} className="text-3xl font-bold text-white sm:text-4xl">
      {formatted}
      {suffix}
    </span>
  );
}

export function StatsCounters() {
  return (
    <section className="bg-[linear-gradient(90deg,#0a0a0a,#3b2e06,#f4c430)]">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {counters.map((counter, index) => (
          <motion.article
            key={counter.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="rounded-[1.75rem] border border-white/20 bg-white/12 p-6 backdrop-blur-sm"
          >
            <AnimatedCounter value={counter.value} suffix={counter.suffix} />
            <p className="mt-2 text-sm text-white/75">{counter.label}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
