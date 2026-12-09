"use client";

import { CrudManager } from "@/components/admin/crud-manager";
import type { ResearchArea } from "@/types";

export default function AdminResearchPage() {
  return (
    <CrudManager<ResearchArea>
      title="Research Areas"
      description="Manage the laboratory's interdisciplinary research areas."
      endpoint="/api/research"
      columns={[
        { key: "title", label: "Title" },
        { key: "displayOrder", label: "Order" },
        {
          key: "featured",
          label: "Featured",
          render: (r) => (r.featured ? "Yes" : "No"),
        },
      ]}
      fields={[
        { key: "title", label: "Title", type: "text", required: true },
        { key: "shortDescription", label: "Short Description", type: "textarea", required: true },
        { key: "description", label: "Full Description", type: "textarea", required: true },
        { key: "objectives", label: "Objectives (comma-separated)", type: "tags" },
        { key: "displayOrder", label: "Display Order", type: "number" },
        { key: "featured", label: "Featured", type: "checkbox" },
      ]}
      defaultValues={{
        title: "",
        shortDescription: "",
        description: "",
        objectives: [],
        displayOrder: 1,
        featured: true,
      }}
    />
  );
}
