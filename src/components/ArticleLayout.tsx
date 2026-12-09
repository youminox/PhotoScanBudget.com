import Link from "next/link";
import AmazonButton from "./AmazonButton";
import AmazonProductCard from "./AmazonProductCard";
import { ArticleData, ArticleIndexEntry } from "@/lib/articles";
import { getProductsForCluster } from "@/lib/amazon";
import { getClusterById, SITE_NAME, SITE_URL } from "@/lib/site";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
  parentTransactional?: ArticleIndexEntry | null;
}

export default function ArticleLayout({
  article,
  relatedArticles,
  parentTransactional,
}: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const clusterProducts = getProductsForCluster(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const isTransactional = article.type === "transactional";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster?.name || article.cluster,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "en-US",
    ...(isTransactional && article.image
      ? { image: [`${SITE_URL}${article.image}`] }
      : {}),
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  const faqSchema =
    article.faqs?.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListSchema =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "Product",
              name: p.name,
              description: p.bestFor,
            },
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {itemListSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
      )}

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#52595f]"
      >
        <Link href="/" className="hover:text-[#173a2c]">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/category/${article.cluster}/`}
          className="hover:text-[#173a2c]"
        >
          {cluster?.shortName || article.cluster}
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-[#171a1c]">
          {article.title}
        </span>
      </nav>

      {/* Header */}
      <header className="mb-8 border-b border-[#e5dfd3] pb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
          <span
            className={`rounded-full px-3 py-1 ${
              isTransactional
                ? "bg-[#fdf1eb] text-[#c85a2b]"
                : "bg-[#e7efe9] text-[#173a2c]"
            }`}
          >
            {isTransactional
              ? "Scanner Comparison & Buyer's Guide"
              : "Photo Digitizing Guide"}
          </span>
          <span className="text-[#52595f]">{article.readTime}</span>
          <span className="text-[#52595f]">•</span>
          <span className="text-[#52595f]">Updated {article.updatedAt}</span>
        </div>

        <h1 className="font-display text-3xl font-bold leading-tight text-[#171a1c] sm:text-4xl">
          {article.title}
        </h1>

        {/* Direct Answer Box (50-60 words optimized for Featured Snippets / AI Overviews) */}
        <div className="mt-5 rounded-2xl border-l-4 border-[#173a2c] bg-[#f2eee6] p-4 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#173a2c]">
            Quick Answer
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#171a1c] sm:text-base">
            {article.directAnswer}
          </p>
        </div>
      </header>

      {/* TRANSACTIONAL TEMPLATE: Above-the-fold Comparison Table + Realistic WebP Image */}
      {isTransactional && article.comparisonTable && (
        <section className="mb-8 overflow-x-auto rounded-2xl border border-[#e5dfd3] bg-white p-4 shadow-sm">
          {article.comparisonTable.caption && (
            <h2 className="mb-3 font-display text-lg font-bold text-[#171a1c]">
              {article.comparisonTable.caption}
            </h2>
          )}
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[#e5dfd3] bg-[#faf8f4]">
                {article.comparisonTable.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2.5 font-semibold text-[#171a1c]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {article.comparisonTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-[#f2eee6]">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2.5 text-[#373d42]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* STRICT IMAGE RULE: ONLY render <img> on transactional articles with valid image */}
      {isTransactional && article.image && (
        <figure className="mb-9 overflow-hidden rounded-2xl border border-[#e5dfd3] bg-white shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.image}
            alt={article.imageAlt || article.title}
            width={article.imageWidth || 1024}
            height={article.imageHeight || 680}
            className="h-auto w-full object-cover"
          />
          {article.imageAlt && (
            <figcaption className="border-t border-[#f2eee6] bg-[#faf8f4] px-4 py-2 text-xs text-[#52595f]">
              {article.imageAlt}
            </figcaption>
          )}
        </figure>
      )}

      {/* INFORMATIONAL TEMPLATE: Optional Data Table */}
      {!isTransactional && article.comparisonTable && (
        <section className="mb-8 overflow-x-auto rounded-2xl border border-[#e5dfd3] bg-white p-4 shadow-sm">
          {article.comparisonTable.caption && (
            <h2 className="mb-3 font-display text-lg font-bold text-[#171a1c]">
              {article.comparisonTable.caption}
            </h2>
          )}
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[#e5dfd3] bg-[#faf8f4]">
                {article.comparisonTable.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2.5 font-semibold text-[#171a1c]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {article.comparisonTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-[#f2eee6]">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2.5 text-[#373d42]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* TRANSACTIONAL TEMPLATE: 4-6 Concrete Product Reviews */}
      {isTransactional && article.products && article.products.length > 0 && (
        <section className="mb-10 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Top Scanner &amp; Digitizing Picks Reviewed
          </h2>
          {article.products.map((p, idx) => (
            <div
              key={idx}
              className="spot rounded-2xl border border-[#e5dfd3] bg-white p-5 sm:p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  {p.badge && (
                    <span className="inline-block rounded-full bg-[#fdf1eb] px-2.5 py-0.5 text-xs font-bold text-[#c85a2b]">
                      {p.badge}
                    </span>
                  )}
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#171a1c]">
                    {idx + 1}. {p.name}
                  </h3>
                  <p className="text-xs font-medium text-[#52595f]">
                    Best for: {p.bestFor}
                    {p.priceRange ? ` · Est. ${p.priceRange}` : ""}
                  </p>
                </div>
                <AmazonButton
                  queryUS={p.queryUS}
                  queryES={p.queryES}
                  asinUS={p.asinUS}
                  asinES={p.asinES}
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#2b3034] sm:text-base">
                {p.analysis}
              </p>

              <div className="mt-4 grid gap-4 rounded-xl bg-[#faf8f4] p-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#171a1c]">
                    Key Specs
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#373d42]">
                    {p.keySpecs.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Pros
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#373d42]">
                    {p.pros.map((pr, i) => (
                      <li key={i}>+ {pr}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#c85a2b]">
                    Cons
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#373d42]">
                    {p.cons.map((c, i) => (
                      <li key={i}>− {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Main Editorial Sections */}
      <div className="prose prose-stone max-w-none space-y-8">
        {article.sections.map((sec, idx) => (
          <section key={idx}>
            <h2 className="font-display text-2xl font-bold text-[#171a1c]">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className="mt-3 text-base leading-relaxed text-[#2b3034]"
              >
                {para}
              </p>
            ))}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#2b3034] sm:text-base">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}

            {/* Contextual Amazon Box mid-article on ALL pages */}
            {idx === 1 && (
              <AmazonProductCard
                products={clusterProducts}
                variant={isTransactional ? "grid" : "inline"}
                heading={`Recommended Gear for ${cluster?.shortName || "Photo Scanning"}`}
                subheading="Compare current Amazon US and Spain pricing with automatic store routing."
              />
            )}
          </section>
        ))}

        {/* Transactional Buyer's Guide */}
        {isTransactional && article.buyersGuide && (
          <section className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-6">
            <h2 className="font-display text-2xl font-bold text-[#171a1c]">
              {article.buyersGuide.heading}
            </h2>
            {article.buyersGuide.paragraphs.map((p, i) => (
              <p key={i} className="mt-3 text-base leading-relaxed text-[#2b3034]">
                {p}
              </p>
            ))}
          </section>
        )}
      </div>

      {/* Contextual Amazon Card at bottom if article had <2 sections */}
      {article.sections.length < 2 && (
        <AmazonProductCard
          products={clusterProducts}
          variant="inline"
          heading="Recommended Photo Scanning Gear"
        />
      )}

      {/* Internal Link Silo: Link back to parent Transactional Pillar & Related Guides */}
      <section className="mt-10 rounded-2xl border border-[#e5dfd3] bg-[#f2eee6] p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold text-[#171a1c]">
          Continue Planning Your Photo Digitizing Project
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link
            href="/calculator/"
            className="rounded-xl bg-[#173a2c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0f291e]"
          >
            Run Break-Even Calculator →
          </Link>
          {!isTransactional && parentTransactional && (
            <Link
              href={`/${parentTransactional.slug}/`}
              className="rounded-xl border border-[#173a2c] bg-white px-4 py-2 text-xs font-semibold text-[#173a2c] hover:bg-[#e7efe9]"
            >
              Recommended Buying Guide: {parentTransactional.title} →
            </Link>
          )}
        </div>

        {relatedArticles.length > 0 && (
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}/`}
                className="rounded-xl border border-[#e5dfd3] bg-white p-3.5 text-xs font-semibold text-[#171a1c] transition hover:border-[#c85a2b]"
              >
                <span className="block text-[10px] uppercase tracking-wider text-[#c85a2b]">
                  {rel.type === "transactional" ? "Buying Guide" : "How-To Guide"}
                </span>
                <span className="mt-1 block leading-snug">{rel.title}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* FAQs */}
      {article.faqs && article.faqs.length > 0 && (
        <section className="mt-10 border-t border-[#e5dfd3] pt-8">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            {article.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#e5dfd3] bg-white p-5"
              >
                <h3 className="font-display text-base font-bold text-[#171a1c]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#373d42]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
