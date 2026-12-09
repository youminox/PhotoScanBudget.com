import type { Metadata } from "next";
import PhotoScanCalculator from "@/components/PhotoScanCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "DIY Photo Scanner vs. Service Break-Even Calculator",
  description:
    "Calculate whether buying an auto-feed or flatbed photo scanner or mailing your prints to a scanning service costs less for your family photo archive.",
  alternates: {
    canonical: `${SITE_URL}/calculator/`,
  },
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-12">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#c85a2b]">
          {SITE_DOMAIN} Tool
        </span>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
          Photo Digitizing Break-Even Calculator
        </h1>
        <p className="mt-3 text-base text-[#52595f]">
          Compare your total DIY cost (scanner purchase minus optional resale plus your time value) against mail-in per-photo pricing and insured shipping.
        </p>
      </div>

      <PhotoScanCalculator />

      <AmazonProductCard
        products={[
          CATALOG.EPSON_FASTFOTO_FF680W,
          CATALOG.PLUSTEK_EPHOTO_Z300,
          CATALOG.EPSON_V600,
        ]}
        heading="Scanners Featured in This Calculator"
        subheading="Compare current Amazon US and Spain pricing for the models benchmarked above."
      />
    </div>
  );
}
