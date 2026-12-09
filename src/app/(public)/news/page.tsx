import type { Metadata } from "next";
import { getDataProvider } from "@/lib/data";
import { NewsFilterClient } from "@/components/news/news-filter-client";
import { NEWS_CATEGORY_LABELS, type NewsCategory } from "@/types";

export const metadata: Metadata = {
  title: "News & Announcements",
  description:
    "Latest news, publications, workshops, conferences, and announcements from SPECTRA Lab.",
};

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const allNews = (await getDataProvider().news.getAll()).filter(
    (n) => n.published
  );

  const categories: Array<{ value: string; label: string }> = [
    { value: "all", label: "All News" },
    ...(Object.entries(NEWS_CATEGORY_LABELS) as [NewsCategory, string][]).map(
      ([value, label]) => ({ value, label })
    ),
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <NewsFilterClient
        items={allNews}
        categories={categories}
        initialCategory={category || "all"}
      />
    </div>
  );
}
