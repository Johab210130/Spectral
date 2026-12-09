"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink, FileText, ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import {
  PUBLICATION_TYPE_LABELS,
  type Publication,
  type ResearchArea,
} from "@/types";

function buildBibtex(pub: Publication): string {
  if (pub.bibtex && pub.bibtex.trim()) return pub.bibtex;
  const entryType =
    pub.type === "journal"
      ? "article"
      : pub.type === "conference"
        ? "inproceedings"
        : pub.type === "book_chapter"
          ? "incollection"
          : "misc";
  const key = `${pub.slug.replace(/-/g, "_")}_${pub.year}`;
  const authors = pub.authors.map((a) => a.name).join(" and ");
  const lines = [
    `@${entryType}{${key},`,
    `  title = {${pub.title}},`,
    `  author = {${authors}},`,
    `  year = {${pub.year}},`,
    pub.type === "journal"
      ? `  journal = {${pub.venue}},`
      : `  booktitle = {${pub.venue}},`,
  ];
  if (pub.volume) lines.push(`  volume = {${pub.volume}},`);
  if (pub.issue) lines.push(`  number = {${pub.issue}},`);
  if (pub.pages) lines.push(`  pages = {${pub.pages}},`);
  if (pub.doi) lines.push(`  doi = {${pub.doi}},`);
  lines.push("}");
  return lines.join("\n");
}

export function PublicationListClient({
  publications,
  researchAreas,
}: {
  publications: Publication[];
  researchAreas: ResearchArea[];
}) {
  const [query, setQuery] = React.useState("");
  const [yearFilter, setYearFilter] = React.useState("all");
  const [typeFilter, setTypeFilter] = React.useState("all");
  const [areaFilter, setAreaFilter] = React.useState("all");
  const [sortOrder, setSortOrder] = React.useState<"newest" | "oldest">("newest");
  const [page, setPage] = React.useState(1);
  const [expandedIds, setExpandedIds] = React.useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const pageSize = 8;

  const years = React.useMemo(() => {
    const set = new Set(publications.map((p) => p.year));
    return Array.from(set).sort((a, b) => b - a);
  }, [publications]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications
      .filter((pub) => {
        if (yearFilter !== "all" && pub.year !== Number(yearFilter)) return false;
        if (typeFilter !== "all" && pub.type !== typeFilter) return false;
        if (areaFilter !== "all" && pub.researchAreaId !== areaFilter) return false;
        if (!q) return true;
        const inTitle = pub.title.toLowerCase().includes(q);
        const inAuthors = pub.authors.some((a) =>
          a.name.toLowerCase().includes(q)
        );
        const inVenue = pub.venue.toLowerCase().includes(q);
        return inTitle || inAuthors || inVenue;
      })
      .sort((a, b) =>
        sortOrder === "newest" ? b.year - a.year : a.year - b.year
      );
  }, [publications, query, yearFilter, typeFilter, areaFilter, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  React.useEffect(() => {
    setPage(1);
  }, [query, yearFilter, typeFilter, areaFilter, sortOrder]);

  const handleCopyBibtex = async (pub: Publication) => {
    const bib = buildBibtex(pub);
    await navigator.clipboard.writeText(bib);
    setCopiedId(pub.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div>
      {/* Filters */}
      <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2 lg:grid-cols-5 dark:border-slate-800 dark:bg-slate-900/50">
        <Input
          placeholder="Search title, author, or venue..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search publications"
          className="lg:col-span-2"
        />

        <Select
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          aria-label="Filter by year"
        >
          <option value="all">All Years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </Select>

        <Select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          aria-label="Filter by publication type"
        >
          <option value="all">All Types</option>
          {Object.entries(PUBLICATION_TYPE_LABELS).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </Select>

        <div className="flex gap-2">
          <Select
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            aria-label="Filter by research area"
          >
            <option value="all">All Areas</option>
            {researchAreas.map((ra) => (
              <option key={ra.id} value={ra.id}>
                {ra.title}
              </option>
            ))}
          </Select>

          <Select
            value={sortOrder}
            onChange={(e) =>
              setSortOrder(e.target.value as "newest" | "oldest")
            }
            aria-label="Sort order"
            className="w-32 shrink-0"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </Select>
        </div>
      </div>

      {/* Results */}
      {paginated.length === 0 ? (
        <div className="mt-10 rounded-lg border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          No publications match your current filters.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {paginated.map((pub) => {
            const isExpanded = Boolean(expandedIds[pub.id]);
            return (
              <article
                key={pub.id}
                className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Badge variant="teal">{pub.year}</Badge>
                  <Badge variant="outline">
                    {PUBLICATION_TYPE_LABELS[pub.type]}
                  </Badge>
                  {pub.researchAreaTitle && (
                    <Badge variant="slate">{pub.researchAreaTitle}</Badge>
                  )}
                </div>

                <h2 className="mt-2.5 text-lg font-semibold text-slate-900 dark:text-slate-100">
                  <Link
                    href={`/publications/${pub.slug}`}
                    className="hover:text-sky-700 dark:hover:text-sky-400"
                  >
                    {pub.title}
                  </Link>
                </h2>

                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {pub.authors.map((author, idx) => (
                    <React.Fragment key={`${author.name}-${idx}`}>
                      {idx > 0 && ", "}
                      {author.personSlug ? (
                        <Link
                          href={`/people/${author.personSlug}`}
                          className="font-medium text-sky-700 underline decoration-sky-500/40 underline-offset-2 hover:text-sky-800 dark:text-sky-400"
                        >
                          {author.name}
                        </Link>
                      ) : (
                        <span>{author.name}</span>
                      )}
                    </React.Fragment>
                  ))}
                </p>

                <p className="mt-1 text-xs italic text-slate-500 dark:text-slate-400">
                  {pub.venue}
                  {pub.volume ? `, Vol. ${pub.volume}` : ""}
                  {pub.issue ? `(${pub.issue})` : ""}
                  {pub.pages ? `, pp. ${pub.pages}` : ""}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setExpandedIds((prev) => ({
                        ...prev,
                        [pub.id]: !prev[pub.id],
                      }))
                    }
                  >
                    {isExpanded ? (
                      <>
                        Hide Abstract <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Abstract <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyBibtex(pub)}
                  >
                    {copiedId === pub.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-sky-600" />
                        Copied BibTeX
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy BibTeX
                      </>
                    )}
                  </Button>

                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      DOI <ExternalLink className="h-3 w-3" />
                    </a>
                  )}

                  {pub.pdfUrl && (
                    <a
                      href={pub.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      PDF
                    </a>
                  )}
                </div>

                {isExpanded && (
                  <div className="mt-4 rounded-md bg-slate-50 p-4 text-sm leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                    {pub.abstract}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
