import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { getDataProvider } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RESOURCE_CATEGORY_LABELS, type ResourceCategory } from "@/types";
import { formatDate } from "@/lib/utils/cn";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Datasets, source code, pretrained models, research tools, and educational materials from SPECTRA Lab.",
};

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const resources = await getDataProvider().resources.getAll();
  const filtered =
    category && category !== "all"
      ? resources.filter((r) => r.category === category)
      : resources;

  const categories: Array<{ value: string; label: string }> = [
    { value: "all", label: "All Resources" },
    ...(
      Object.entries(RESOURCE_CATEGORY_LABELS) as [ResourceCategory, string][]
    ).map(([value, label]) => ({ value, label })),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Datasets & Research Resources
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Open-source tools, datasets, pretrained models, and benchmark resources.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = (category || "all") === c.value;
            return (
              <Link
                key={c.value}
                href={
                  c.value === "all"
                    ? "/resources"
                    : `/resources?category=${c.value}`
                }
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-sky-700 text-white dark:bg-sky-600"
                    : "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {c.label}
              </Link>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-lg border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">
          No resources available in this category yet.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => (
            <Card key={res.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="teal">
                    {RESOURCE_CATEGORY_LABELS[res.category]}
                  </Badge>
                  {res.license && (
                    <Badge variant="outline">{res.license}</Badge>
                  )}
                </div>
                <CardTitle className="mt-3 text-lg">{res.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {res.description}
                  </p>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Published: {formatDate(res.datePublished)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {res.repositoryUrl && (
                    <a
                      href={res.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                    >
                      Repository <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {res.downloadUrl && (
                    <a
                      href={res.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                    >
                      Download <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {res.documentationUrl && (
                    <a
                      href={res.documentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                    >
                      Docs <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
