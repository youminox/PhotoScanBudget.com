import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  getAllArticleIndex,
  getArticleBySlug,
} from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = true;

export async function generateStaticParams() {
  return getAllArticleIndex()
    .slice(0, 20)
    .map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const canonical = `${SITE_URL}/${article.slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: canonical,
      title: article.title,
      description: article.metaDescription,
      ...(article.type === "transactional" && article.image
        ? { images: [`${SITE_URL}${article.image}`] }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const index = getAllArticleIndex();
  const relatedArticles = index
    .filter((a) => a.cluster === article.cluster && a.slug !== article.slug)
    .slice(0, 3);

  const parentTransactional =
    article.type === "informational" && article.targetTransactionalSlug
      ? index.find((a) => a.slug === article.targetTransactionalSlug) || null
      : null;

  return (
    <ArticleLayout
      article={article}
      relatedArticles={relatedArticles}
      parentTransactional={parentTransactional}
    />
  );
}
