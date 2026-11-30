import type { Metadata } from "next";
import { CtaBand, PageHeader, Pricing, Process } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Website, online store, AI assistant and web app prices: one list for Qatar and the Gulf in QAR, one for clients worldwide in USD.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        title="Simple prices,"
        accent="no surprises."
        sub="Gulf clients see riyal prices, everyone else sees dollars. Pick your region, pick what you need, and you get one fixed quote before work starts."
      />
      <Pricing />
      <Process />
      <div className="pt-24 sm:pt-32">
        <CtaBand />
      </div>
    </>
  );
}
