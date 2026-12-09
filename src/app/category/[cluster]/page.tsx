import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getProductsForCluster } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  return {
    title: def.name,
    description: def.description,
    alternates: {
      canonical: `${SITE_URL}/category/${def.id}/`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();

  const items = getArticlesByCluster(cluster, 60);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
      <nav className="flex items-center gap-2 text-xs text-[#52595f]">
        <Link href="/" className="hover:text-[#173a2c]">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#171a1c]">{def.name}</span>
      </nav>

      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-[#c85a2b]">
          Topic Cluster
        </span>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
          {def.name}
        </h1>
        <p className="mt-3 text-base text-[#52595f]">{def.description}</p>
      </div>

      <AmazonProductCard
        products={getProductsForCluster(cluster)}
        heading={`Top Amazon Picks for ${def.shortName}`}
      />

      {transactional.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Scanner Reviews &amp; Buying Guides
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="spot group flex flex-col overflow-hidden rounded-2xl border border-[#e5dfd3] bg-white shadow-sm hover:border-[#c85a2b]"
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
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-[#171a1c]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[#52595f]">
                    {item.metaDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {informational.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            How-To &amp; Preparation Guides
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {informational.map((g) => (
              <Link
                key={g.slug}
                href={`/${g.slug}/`}
                className="rounded-2xl border border-[#e5dfd3] bg-white p-5 hover:border-[#173a2c]"
              >
                <h3 className="font-display text-base font-bold text-[#171a1c]">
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

      <div className="border-t border-[#e5dfd3] pt-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#52595f]">
          Other Categories
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {CLUSTERS.filter((c) => c.id !== cluster).map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="rounded-full border border-[#e5dfd3] bg-white px-3 py-1 text-xs font-medium text-[#171a1c] hover:border-[#173a2c]"
            >
              {c.shortName}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
