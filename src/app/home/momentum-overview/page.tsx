import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Momentum Overview | Relay Digital Marketing LLC",
  description: "A high-level view of Relay Digital Marketing's premium growth website and campaign approach.",
};

export default function MomentumOverviewPage() {
  return (
    <main>
      <PageHero
        eyebrow="Home / Momentum Overview"
        title="A premium digital marketing presence designed to convert first impressions into pipeline."
        description="This page outlines the Relay approach to building polished, trustworthy, high-converting marketing websites for service-driven brands that need more than a generic template."
        cta={
          <Link href="/pages/contact" className="rounded-full bg-[#f4c430] px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#111111]">
            Request Proposal
          </Link>
        }
      />
    </main>
  );
}
