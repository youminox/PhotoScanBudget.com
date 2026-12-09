import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CATALOG } from "@/lib/amazon";
import { getAllArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Photo Prep, DPI Resolution & File Organization Guides",
  description:
    "Step-by-step US family guides on sorting printed photos, choosing 300 vs 600 DPI resolution, naming files, and backing up your family archive.",
  alternates: {
    canonical: `${SITE_URL}/guides/`,
  },
};

export default function GuidesHubPage() {
  const informational = getAllArticleIndex()
    .filter((a) => a.type === "informational")
    .slice(0, 100);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#173a2c]">
          Informational Knowledge Base
        </span>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
          Photo Preparation, Resolution &amp; Organization Guides
        </h1>
        <p className="mt-3 text-base text-[#52595f]">
          Fast, lightweight, distraction-free guides covering print sorting, DPI math, album removal safety, and 3-2-1 digital backup workflows.
        </p>
      </div>

      <AmazonProductCard
        products={[
          CATALOG.ARCHIVAL_BOX_KIT,
          CATALOG.SAMSUNG_T7_SSD,
          CATALOG.EPSON_V600,
        ]}
        variant="inline"
        heading="Essential Photo Prep & Backup Gear"
      />

      {informational.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {informational.map((g) => (
            <Link
              key={g.slug}
              href={`/${g.slug}/`}
              className="rounded-2xl border border-[#e5dfd3] bg-white p-5 transition hover:border-[#173a2c]"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#173a2c]">
                {g.cluster}
              </span>
              <h2 className="mt-1 font-display text-base font-bold text-[#171a1c]">
                {g.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-xs text-[#52595f]">
                {g.metaDescription}
              </p>
              <p className="mt-3 text-xs font-semibold text-[#c85a2b]">
                Read guide ({g.readTime}) →
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-[#52595f]">
          Guides are being published in batches.
        </p>
      )}
    </div>
  );
}
