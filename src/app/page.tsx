import Link from "next/link";
import PhotoScanCalculator from "@/components/PhotoScanCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { CATALOG } from "@/lib/amazon";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  const transactionalWithImages = allArticles
    .filter((a) => a.type === "transactional" && a.image)
    .slice(0, 6);
  const informationalGuides = allArticles
    .filter((a) => a.type === "informational")
    .slice(0, 6);

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} DIY vs. Service Photo Scanning Calculator`,
    url: `${SITE_URL}/`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    inLanguage: "en-US",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />

      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e5dfd3] bg-white px-3.5 py-1 text-xs font-semibold text-[#173a2c] shadow-xs">
          <span>🇺🇸 US Family Photo Preservation Guide</span>
          <span className="text-[#c85a2b]">•</span>
          <span>5,000+ Scanner Comparisons</span>
        </span>
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#171a1c] sm:text-5xl">
          Should You Buy a Photo Scanner or Hire a Digitizing Service?
        </h1>
        <p className="text-base leading-relaxed text-[#52595f] sm:text-lg">
          Run your exact photo count, scanner budget, mail-in per-photo rate, insured shipping, and hourly time value to find the exact break-even point where scanning at home saves hundreds of dollars.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#calculator"
            data-magnetic
            className="rounded-full bg-[#173a2c] px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#0f291e] transition-colors"
          >
            Calculate Break-Even Point
          </a>
          <Link
            href="/scanners/"
            className="rounded-full border border-[#d6cfc2] bg-white px-6 py-3 text-sm font-semibold text-[#171a1c] hover:border-[#c85a2b] transition-colors"
          >
            Browse Scanner Reviews
          </Link>
        </div>
      </section>

      {/* Interactive Calculator */}
      <PhotoScanCalculator />

      {/* Animated Scroll-Story Benchmarks (prunex1.com-inspired) */}
      <section
        data-reveal
        className="rounded-3xl border border-[#e5dfd3] bg-[#f2eee6] p-6 sm:p-10"
      >
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#c85a2b]">
            Real US Family Digitizing Math
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            How Photo Volume Flips the Cost Equation
          </h2>
          <p className="mt-2 text-sm text-[#52595f]">
            Mail-in boxes win below ~500 prints. Beyond 1,500–2,000 prints, owning a dedicated flatbed or auto-feed scanner almost always costs less—even before reselling the hardware.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="spot rounded-2xl border border-[#e5dfd3] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#52595f]">
              Small Batch (~400 prints)
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#173a2c]">
              Service Wins
            </p>
            <p className="mt-2 text-sm text-[#373d42]">
              A $0.35/print mail-in order plus $30 shipping totals ~$170 with zero weekend labor—cheaper than buying a $200+ fast scanner.
            </p>
          </div>

          <div className="spot rounded-2xl border border-[#e5dfd3] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#52595f]">
              Typical Family (2,500 prints)
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#c85a2b]">
              Save $350+
            </p>
            <p className="mt-2 text-sm text-[#373d42]">
              Services charge ~$980 with shipping. A Plustek Z300 ($199) or Epson FastFoto FF-680W ($599) pays for itself in one weekend.
            </p>
          </div>

          <div className="spot rounded-2xl border border-[#e5dfd3] bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#52595f]">
              Estate Archive (8,000+ prints)
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#173a2c]">
              Save $2,300+
            </p>
            <p className="mt-2 text-sm text-[#373d42]">
              Outsourcing 8,000 prints exceeds $3,000. An auto-feed scanner finishes in ~9 hours and keeps heirloom originals safely at home.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Transactional Scanner Reviews WITH Photos */}
      <section data-reveal className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#c85a2b]">
              Hands-On Hardware Comparisons
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
              Featured Scanner Reviews &amp; Buyer&apos;s Guides
            </h2>
          </div>
          <Link
            href="/scanners/"
            className="text-sm font-semibold text-[#173a2c] hover:text-[#c85a2b]"
          >
            View all scanner reviews →
          </Link>
        </div>

        {transactionalWithImages.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {transactionalWithImages.map((item) => (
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
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#c85a2b]">
                      Scanner Review
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#171a1c] group-hover:text-[#173a2c]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[#52595f]">
                      {item.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-semibold text-[#173a2c]">
                    Read comparison ({item.readTime}) →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d6cfc2] bg-white p-6 text-sm text-[#52595f]">
            Featured scanner reviews with photography appear here as batches are published.
          </div>
        )}
      </section>

      {/* Contextual Amazon Top Picks */}
      <AmazonProductCard
        products={[
          CATALOG.EPSON_FASTFOTO_FF680W,
          CATALOG.PLUSTEK_EPHOTO_Z300,
          CATALOG.EPSON_V600,
        ]}
        heading="Most Popular Family Photo Scanners on Amazon"
        subheading="Compare the #1 auto-feed scanner, best budget feeder, and top CCD flatbed for delicate prints."
      />

      {/* 10 Semantic Clusters Directory */}
      <section data-reveal className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#173a2c]">
            Complete Topic Architecture
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            Browse by Scanner Type, Print Condition &amp; Budget
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="spot rounded-2xl border border-[#e5dfd3] bg-white p-4 transition hover:border-[#173a2c]"
            >
              <h3 className="font-display text-base font-bold text-[#171a1c]">
                {c.shortName}
              </h3>
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#52595f]">
                {c.description}
              </p>
              <span className="mt-3 inline-block text-[11px] font-semibold text-[#c85a2b]">
                Explore guides →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Informational Guides (No Images) */}
      {informationalGuides.length > 0 && (
        <section data-reveal className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#173a2c]">
                Zero-Bloat Technical Guides
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c]">
                Photo Prep, DPI Resolution &amp; File Organization
              </h2>
            </div>
            <Link
              href="/guides/"
              className="text-sm font-semibold text-[#173a2c] hover:text-[#c85a2b]"
            >
              All informational guides →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {informationalGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/${g.slug}/`}
                className="rounded-2xl border border-[#e5dfd3] bg-white p-5 transition hover:border-[#173a2c]"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#173a2c]">
                  How-To Guide
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#171a1c]">
                  {g.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[#52595f]">
                  {g.metaDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
