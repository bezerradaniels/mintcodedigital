import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { getBlogPosts, getBlogPostBySlug } from "@/content/blog";
import { LOCALES, LOCALE_META, isLocale, blogPath } from "@/lib/i18n";
import { getLocalizedAlternates } from "@/lib/components";
import { PageShell } from "@/lib/pageShell";
import { postPageContent } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    getBlogPosts(lang).map((p) => ({ lang, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const post = getBlogPostBySlug(lang, slug);
  if (!post) return {};
  const path = blogPath(lang, post.slug);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: getLocalizedAlternates(path),
    openGraph: {
      type: "article",
      locale: LOCALE_META[lang].ogLocale,
      url: `${site.url}${path}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function LocalizedBlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const post = getBlogPostBySlug(lang, slug);
  if (!post) notFound();

  const page = postPageContent(lang, post);
  return <PageShell lang={lang} currentPath={blogPath(lang, post.slug)} {...page} />;
}
