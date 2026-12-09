import type { Metadata } from "next";
import { getDataProvider } from "@/lib/data";
import { ProjectsFilterClient } from "@/components/projects/projects-filter-client";
import { PROJECT_STATUS_LABELS, type ProjectStatus } from "@/types";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Ongoing, completed, proposed, and collaborative research projects at SPECTRA Lab.",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const projects = await getDataProvider().projects.getAll();

  const statuses: Array<{ value: string; label: string }> = [
    { value: "all", label: "All Projects" },
    ...(Object.entries(PROJECT_STATUS_LABELS) as [ProjectStatus, string][]).map(
      ([value, label]) => ({ value, label })
    ),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <ProjectsFilterClient
        projects={projects}
        statuses={statuses}
        initialStatus={status || "all"}
      />
    </div>
  );
}
