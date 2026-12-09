"use client";

import * as React from "react";
import Link from "next/link";
import { motion, LayoutGroup, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export interface FilterTabItem {
  value: string;
  label: string;
  href?: string;
}

interface FilterTabsProps {
  items: FilterTabItem[];
  activeValue: string;
  layoutId: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function FilterTabs({
  items,
  activeValue,
  layoutId,
  onChange,
  className,
}: FilterTabsProps) {
  const shouldReduce = useReducedMotion();

  return (
    <LayoutGroup id={layoutId}>
      <div
        role="tablist"
        className={cn("flex flex-wrap gap-1.5", className)}
      >
        {items.map((item) => {
          const active = item.value === activeValue;
          const baseClasses = cn(
            "relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600",
            active
              ? "text-white"
              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          );

          const indicator = active ? (
            <motion.span
              layoutId={layoutId}
              transition={
                shouldReduce
                  ? { duration: 0 }
                  : { duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }
              }
              className="absolute inset-0 -z-0 rounded-md bg-sky-700 dark:bg-sky-600"
              aria-hidden="true"
            />
          ) : null;

          if (item.href) {
            return (
              <Link
                key={item.value}
                href={item.href}
                role="tab"
                aria-selected={active}
                className={baseClasses}
              >
                {indicator}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          }

          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange?.(item.value)}
              className={baseClasses}
            >
              {indicator}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
