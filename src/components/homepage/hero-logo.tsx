"use client";

import * as React from "react";
import Image from "next/image";

const SLICES = 8;

export function HeroLogo() {
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative inline-block dark:rounded-xl dark:bg-white/95 dark:px-5 dark:py-3">
      {/* Base invisible image to preserve exact intrinsic dimensions */}
      <Image
        src="/logo/spectra-logo.png"
        alt="SPECTRAL Lab Scientific Logo"
        width={720}
        height={300}
        unoptimized
        className="invisible h-44 w-auto object-contain sm:h-56 md:h-64"
        priority
      />

      {/* Top SPECTRAL Lab arc (steady) */}
      <div
        aria-hidden="true"
        style={{ clipPath: "inset(0 0 72% 0)" }}
        className="pointer-events-none absolute inset-0 dark:inset-x-5 dark:inset-y-3"
      >
        <Image
          src="/logo/spectra-logo.png"
          alt=""
          width={720}
          height={300}
          unoptimized
          className="h-44 w-auto object-contain sm:h-56 md:h-64"
          priority
        />
      </div>

      {/* Bottom subtitle (steady) */}
      <div
        aria-hidden="true"
        style={{ clipPath: "inset(72% 0 0 0)" }}
        className="pointer-events-none absolute inset-0 dark:inset-x-5 dark:inset-y-3"
      >
        <Image
          src="/logo/spectra-logo.png"
          alt=""
          width={720}
          height={300}
          unoptimized
          className="h-44 w-auto object-contain sm:h-56 md:h-64"
          priority
        />
      </div>

      {/* Only the SPECTRAL Lab letters separated & transitioned one by one */}
      {Array.from({ length: SLICES }).map((_, idx) => {
        const leftPct = (idx / SLICES) * 100;
        const rightPct = 100 - ((idx + 1) / SLICES) * 100;
        return (
          <div
            key={idx}
            aria-hidden="true"
            style={{
              clipPath: `inset(28% ${rightPct}% 28% ${leftPct}%)`,
              transitionDelay: `${idx * 220}ms`,
            }}
            className={`pointer-events-none absolute inset-0 transition-all duration-700 ease-out dark:inset-x-5 dark:inset-y-3 ${
              loaded
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-4 scale-95 opacity-0"
            }`}
          >
            <Image
              src="/logo/spectra-logo.png"
              alt=""
              width={720}
              height={300}
              unoptimized
              className="h-44 w-auto object-contain sm:h-56 md:h-64"
              priority
            />
          </div>
        );
      })}
    </div>
  );
}
