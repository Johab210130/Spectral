"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FilterTabs, type FilterTabItem } from "@/components/ui/filter-tabs";
import { formatDate } from "@/lib/utils/cn";
import { NEWS_CATEGORY_LABELS, type NewsItem } from "@/types";

interface NewsFilterClientProps {
  items: NewsItem[];
  categories: FilterTabItem[];
  initialCategory: string;
}

export function NewsFilterClient({
  items,
  categories,
  initialCategory,
}: NewsFilterClientProps) {
  const [activeCategory, setActiveCategory] = React.useState(initialCategory);
  const [query, setQuery] = React.useState("");
  const [yearFilter, setYearFilter] = React.useState("all");
  const [sortOrder, setSortOrder] = React.useState<"newest" | "oldest">("newest");
  const shouldReduce = useReducedMotion();

  const years = React.useMemo(() => {
    const set = new Set(
      items.map((n) => new Date(n.publicationDate).getFullYear()).filter((y) => !Number.isNaN(y))
    );
    return Array.from(set).sort((a, b) => b - a);
  }, [items]);

  const handleSelect = (val: string) => {
    setActiveCategory(val);
    const nextUrl = val === "all" ? "/news" : `/news?category=${val}`;
    window.history.replaceState(null, "", nextUrl);
  };

  const featured = items[0];

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((n) => {
        if (activeCategory && activeCategory !== "all" && n.category !== activeCategory) {
          return false;
        }
        if (yearFilter !== "all") {
          const yr = new Date(n.publicationDate).getFullYear();
          if (yr !== Number(yearFilter)) return false;
        }
        if (!q) return true;
        return (
          n.title.toLowerCase().includes(q) ||
          n.excerpt.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const da = new Date(a.publicationDate).getTime();
        const db = new Date(b.publicationDate).getTime();
        return sortOrder === "newest" ? db - da : da - db;
      });
  }, [items, activeCategory, query, yearFilter, sortOrder]);

  return (
    <>
      {/* Featured News */}
      {featured && (
        <div className="mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            Featured Story
          </p>
          <Link
            href={`/news/${featured.slug}`}
            className="group mt-3 block rounded-xl border border-slate-200/90 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-sky-500/50 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="sky">
                {NEWS_CATEGORY_LABELS[featured.category]}
              </Badge>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {formatDate(featured.publicationDate)}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
              {featured.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {featured.excerpt}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-400">
              Read More
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      )}

      {/* Search, Category & Year Filters */}
      <div className="space-y-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <FilterTabs
          layoutId="news-category-tabs"
          activeValue={activeCategory}
          onChange={handleSelect}
          items={categories}
        />
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            placeholder="Search news by title..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search news"
          />
          <Select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            aria-label="Filter by year"
          >
            <option value="all">All Years</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </Select>
          <Select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
            aria-label="Sort news"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </Select>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${activeCategory}-${query}-${yearFilter}-${sortOrder}`}
          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {filtered.length === 0 ? (
            <div className="mt-10 rounded-lg border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">
              No news items in this category yet.
            </div>
          ) : (
            <div className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200/90 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/70">
              {filtered.map((item) => (
                <Link
                  key={item.id}
                  href={`/news/${item.slug}`}
                  className="group flex flex-col gap-3 p-5 transition-colors duration-200 hover:bg-slate-50 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 dark:hover:bg-slate-900"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {formatDate(item.publicationDate)}
                      </span>
                      <Badge variant="outline">
                        {NEWS_CATEGORY_LABELS[item.category]}
                      </Badge>
                    </div>
                    <h2 className="mt-2 text-base font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-sky-700 dark:text-sky-400">
                    Read More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
