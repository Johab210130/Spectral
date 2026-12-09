"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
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
  const shouldReduce = useReducedMotion();

  const handleSelect = (val: string) => {
    setActiveCategory(val);
    const nextUrl = val === "all" ? "/news" : `/news?category=${val}`;
    window.history.replaceState(null, "", nextUrl);
  };

  const filtered =
    activeCategory && activeCategory !== "all"
      ? items.filter((n) => n.category === activeCategory)
      : items;

  return (
    <>
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          News & Achievements
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Laboratory announcements, research activities, workshops, and events.
        </p>

        <FilterTabs
          className="mt-6"
          layoutId="news-category-tabs"
          activeValue={activeCategory}
          onChange={handleSelect}
          items={categories}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeCategory}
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
                    Read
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
