"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { FilterTabs, type FilterTabItem } from "@/components/ui/filter-tabs";
import { PROJECT_STATUS_LABELS, type Project } from "@/types";

interface ProjectsFilterClientProps {
  projects: Project[];
  statuses: FilterTabItem[];
  initialStatus: string;
}

export function ProjectsFilterClient({
  projects,
  statuses,
  initialStatus,
}: ProjectsFilterClientProps) {
  const [activeStatus, setActiveStatus] = React.useState(initialStatus);
  const shouldReduce = useReducedMotion();

  const handleSelect = (val: string) => {
    setActiveStatus(val);
    const nextUrl = val === "all" ? "/projects" : `/projects?status=${val}`;
    window.history.replaceState(null, "", nextUrl);
  };

  const filtered =
    activeStatus && activeStatus !== "all"
      ? projects.filter((p) => p.status === activeStatus)
      : projects;

  return (
    <>
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Research Projects
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Explore ongoing, completed, proposed, and collaborative projects.
        </p>

        <FilterTabs
          className="mt-6"
          layoutId="projects-status-tabs"
          activeValue={activeStatus}
          onChange={handleSelect}
          items={statuses}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeStatus}
          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {filtered.length === 0 ? (
            <div className="mt-10 rounded-lg border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">
              No projects found for this filter.
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-6 transition-colors duration-200 hover:border-slate-400 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-600"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="teal">
                        {PROJECT_STATUS_LABELS[project.status]}
                      </Badge>
                      {project.researchAreaTitle && (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {project.researchAreaTitle}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-sky-700 dark:text-sky-400">
                    View project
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
