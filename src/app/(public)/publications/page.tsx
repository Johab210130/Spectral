import type { Metadata } from "next";
import { getDataProvider } from "@/lib/data";
import { PublicationListClient } from "@/components/publications/publication-list-client";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Peer-reviewed journal articles, conference papers, preprints, and book chapters from SPECTRA Lab.",
};

export default async function PublicationsPage() {
  const db = getDataProvider();
  const [publications, researchAreas] = await Promise.all([
    db.publications.getAll(),
    db.research.getAll(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Publications
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Search and filter academic publications, copy BibTeX citations, and explore research outputs.
        </p>
      </div>

      <div className="mt-8">
        <PublicationListClient
          publications={publications}
          researchAreas={researchAreas}
        />
      </div>
    </div>
  );
}
