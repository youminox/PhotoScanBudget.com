import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CATALOG } from "@/lib/amazon";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Photo Scanner Reviews, Comparisons & Buyer's Guides",
  description:
    "Compare auto-feed, flatbed, overhead album, and 35mm slide scanners by photo volume, print condition, speed, and total household budget.",
  alternates: {
    canonical: `${SITE_URL}/scanners/`,
  },
};

export default function ScannersHubPage() {
  const transactional = getAllArticleIndex()
    .filter((a) => a.type === "transactional")
    .slice(0, 60);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#c85a2b]">
          Commercial Hardware Hub
        </span>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
          Photo Scanner Reviews &amp; Head-to-Head Comparisons
        </h1>
        <p className="mt-3 text-base text-[#52595f]">
          Explore detailed scanner buyer&apos;s guides organized by photo volume, budget tier, print condition, and scanning speed.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CLUSTERS.map((c) => (
          <Link
            key={c.id}
            href={`/category/${c.id}/`}
            className="rounded-full border border-[#e5dfd3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171a1c] hover:border-[#c85a2b] hover:text-[#c85a2b]"
          >
            {c.shortName}
          </Link>
        ))}
      </div>

      <AmazonProductCard
        products={[
          CATALOG.EPSON_FASTFOTO_FF680W,
          CATALOG.PLUSTEK_EPHOTO_Z300,
          CATALOG.EPSON_V600,
        ]}
        heading="Top-Rated Family Photo Scanners"
      />

      {transactional.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {transactional.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="spot group flex flex-col overflow-hidden rounded-2xl border border-[#e5dfd3] bg-white shadow-sm transition hover:border-[#c85a2b]"
            >
              {item.image && (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#f2eee6]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#c85a2b]">
                  {item.cluster}
                </span>
                <h2 className="mt-1 font-display text-lg font-bold text-[#171a1c]">
                  {item.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs text-[#52595f]">
                  {item.metaDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-[#52595f]">
          Scanner reviews are being published in batches. Check back shortly or browse categories above.
        </p>
      )}
    </div>
  );
}
