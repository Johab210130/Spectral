"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import type { ResearchArea } from "@/types";

const AREA_IMAGES: Record<string, string> = {
  "hyperspectral-imaging": "/images/hyperspectral-cube.jpg",
  "spectroscopic-perception": "/images/spectroscopy.jpg",
  "computer-vision": "/images/computer-vision.jpg",
  "artificial-intelligence-and-machine-learning": "/images/ai-ml.jpg",
  "explainable-ai": "/images/xai-spectral.jpg",
  "remote-sensing": "/images/remote-sensing.jpg",
  "agricultural-and-environmental-applications": "/images/agri-sensing.jpg",
};

export function ResearchAreasGrid({ areas }: { areas: ResearchArea[] }) {
  const [openIds, setOpenIds] = React.useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-800">
      {areas.map((area, idx) => {
        const isOpen = Boolean(openIds[area.id]);
        const indexLabel = String(idx + 1).padStart(2, "0");
        const imgSrc =
          area.imageUrl || AREA_IMAGES[area.slug] || "/images/hyperspectral-cube.jpg";

        const spanClass =
          idx < 3
            ? "lg:col-span-4"
            : idx === 6
              ? "sm:col-span-2 lg:col-span-3"
              : "lg:col-span-3";

        return (
          <div
            key={area.id}
            className={`group flex flex-col justify-between bg-white transition-colors duration-200 hover:bg-slate-50/80 dark:bg-slate-950 dark:hover:bg-slate-900/70 ${spanClass}`}
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                <Image
                  src={imgSrc}
                  alt={area.title}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute left-3 top-3 rounded bg-slate-950/75 px-2 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                  {indexLabel}
                </span>
              </div>

              <div className="p-5 pb-3">
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggle(area.id)}
                    aria-expanded={isOpen}
                    className="text-left focus-visible:outline-none"
                  >
                    <h3 className="text-base font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                      {area.title}
                    </h3>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(area.id)}
                    aria-expanded={isOpen}
                    aria-label={isOpen ? `Collapse ${area.title}` : `Expand ${area.title}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-slate-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100"
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {area.shortDescription}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 dark:border-slate-800/80">
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {area.objectives.length} objectives
              </span>
              <Link
                href={`/research/${area.slug}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:underline dark:text-sky-400"
              >
                Explore
                <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
