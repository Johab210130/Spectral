"use client";

import * as React from "react";
import {
  BookOpen,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  Wrench,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FilterTabs, type FilterTabItem } from "@/components/ui/filter-tabs";
import { formatDate } from "@/lib/utils/cn";
import {
  RESOURCE_CATEGORY_LABELS,
  type Resource,
  type ResourceCategory,
} from "@/types";

interface ResourcesFilterClientProps {
  resources: Resource[];
  categories: FilterTabItem[];
  initialCategory: string;
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  datasets: Database,
  source_code: Code2,
  pretrained_models: Cpu,
  tools: Wrench,
  educational: BookOpen,
};

export function ResourcesFilterClient({
  resources,
  categories,
  initialCategory,
}: ResourcesFilterClientProps) {
  const [activeCategory, setActiveCategory] = React.useState(initialCategory);
  const [query, setQuery] = React.useState("");
  const shouldReduce = useReducedMotion();

  const handleSelect = (val: string) => {
    setActiveCategory(val);
    const nextUrl = val === "all" ? "/resources" : `/resources?category=${val}`;
    window.history.replaceState(null, "", nextUrl);
  };

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      if (activeCategory && activeCategory !== "all" && r.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
      );
    });
  }, [resources, activeCategory, query]);

  return (
    <>
      {/* Search & Category Filters */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <FilterTabs
          layoutId="resources-category-tabs"
          activeValue={activeCategory}
          onChange={handleSelect}
          items={categories}
        />
        <div className="w-full sm:w-72">
          <Input
            placeholder="Search resources..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search resources"
          />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${activeCategory}-${query}`}
          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {filtered.length === 0 ? (
            <div className="mt-10 rounded-lg border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">
              No resources available matching your filter.
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((res) => {
                const Icon = CATEGORY_ICONS[res.category] || FileText;
                return (
                  <article
                    key={res.id}
                    className="group flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-sky-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-sky-700 transition-transform duration-200 group-hover:scale-105 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-400">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge variant="teal">
                            {RESOURCE_CATEGORY_LABELS[res.category]}
                          </Badge>
                          {res.license && (
                            <Badge variant="outline">{res.license}</Badge>
                          )}
                        </div>
                      </div>
                      <h2 className="mt-4 text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                        {res.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {res.description}
                      </p>
                      <p className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                        Published: {formatDate(res.datePublished)}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      {res.repositoryUrl && (
                        <a
                          href={res.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          Repository <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {res.downloadUrl && (
                        <a
                          href={res.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                        >
                          Download <Download className="h-3 w-3" />
                        </a>
                      )}
                      {res.documentationUrl && (
                        <a
                          href={res.documentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          Docs <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
