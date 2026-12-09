"use client";

import { useEffect, useState } from "react";
import {
  AmazonProductRecommendation,
  AmazonStoreRegion,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

interface AmazonProductCardProps {
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
  heading?: string;
  subheading?: string;
  variant?: "inline" | "grid";
}

export default function AmazonProductCard({
  products,
  heading = "Recommended Photo Digitizing Gear",
  subheading = "Vetted scanners and archival hardware matched to this topic.",
  variant = "grid",
}: AmazonProductCardProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const storeLabel = region === "ES" ? "Amazon.es" : "Amazon.com";
  const displayProducts = variant === "inline" ? [products[0]] : products;

  return (
    <aside
      aria-label="Amazon recommended photo scanning gear"
      className="my-8 rounded-2xl border border-[#e5dfd3] bg-[#fdfaf4] p-5 sm:p-6 shadow-sm"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-[#fdf1eb] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#c85a2b]">
            Amazon Partner Pick
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-[#171a1c]">
            {heading}
          </h3>
          <p className="text-xs text-[#52595f]">{subheading}</p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-[#e5dfd3] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#52595f]">
          <span>Store:</span>
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-full px-2 py-0.5 transition cursor-pointer ${
              region === "US"
                ? "bg-[#173a2c] text-white"
                : "hover:text-[#171a1c]"
            }`}
            title="Amazon.com (photoscanbudget-20)"
          >
            US
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-full px-2 py-0.5 transition cursor-pointer ${
              region === "ES"
                ? "bg-[#173a2c] text-white"
                : "hover:text-[#171a1c]"
            }`}
            title="Amazon.es (photoscanbudget-21)"
          >
            ES
          </button>
        </div>
      </div>

      <div
        className={`grid gap-4 ${
          displayProducts.length > 1 ? "md:grid-cols-3" : "grid-cols-1"
        }`}
      >
        {displayProducts.map((p) => {
          const url = buildAmazonUrl(p, region);
          return (
            <div
              key={p.id}
              className="flex flex-col justify-between rounded-xl border border-[#e5dfd3] bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md bg-[#f2eee6] px-2 py-0.5 text-[11px] font-semibold text-[#173a2c]">
                    {p.badge}
                  </span>
                  <span className="text-xs font-bold text-[#c85a2b]">
                    {p.priceEstimate}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-base font-bold leading-snug text-[#171a1c]">
                  {p.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#52595f]">
                  {p.subtitle}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-[#171a1c]">
                  {p.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="mt-0.5 text-[#173a2c]">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-[#f2eee6]">
                <a
                  href={url}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#c85a2b] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#b04a1e]"
                >
                  <span>
                    {p.ctaLabel} ({storeLabel})
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] text-[#6d747a]">
        Affiliate disclosure: As an Amazon Associate, PhotoScanBudget.com earns
        from qualifying purchases at no extra cost to you.
      </p>
    </aside>
  );
}
