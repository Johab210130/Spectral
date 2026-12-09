"use client";

import { CrudManager } from "@/components/admin/crud-manager";
import { PROJECT_STATUS_LABELS, type Project } from "@/types";

export default function AdminProjectsPage() {
  return (
    <CrudManager<Project>
      title="Projects"
      description="Manage ongoing, completed, proposed, and collaborative research projects."
      endpoint="/api/projects"
      columns={[
        { key: "title", label: "Title" },
        {
          key: "status",
          label: "Status",
          render: (p) => PROJECT_STATUS_LABELS[p.status],
        },
        {
          key: "featured",
          label: "Featured",
          render: (p) => (p.featured ? "Yes" : "No"),
        },
      ]}
      fields={[
        { key: "title", label: "Title", type: "text", required: true },
        { key: "description", label: "Description", type: "textarea", required: true },
        {
          key: "status",
          label: "Status",
          type: "select",
          required: true,
          options: Object.entries(PROJECT_STATUS_LABELS).map(([value, label]) => ({
            value,
            label,
          })),
        },
        { key: "objectives", label: "Objectives (comma-separated)", type: "tags" },
        { key: "principalInvestigator", label: "Principal Investigator", type: "text" },
        { key: "fundingOrganization", label: "Funding Organization", type: "text" },
        { key: "projectWebsite", label: "Project Website", type: "text" },
        { key: "featured", label: "Featured on Homepage", type: "checkbox" },
      ]}
      defaultValues={{
        title: "",
        description: "",
        status: "ongoing",
        objectives: [],
        featured: false,
      }}
    />
  );
}
