import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Cpu,
  Eye,
  GraduationCap,
  Layers,
  Microscope,
} from "lucide-react";
import { getDataProvider } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/ui/motion";
import { ApplicationForm } from "@/components/forms/application-form";
import { HyperspectralCubeDomainVisual } from "@/components/homepage/domain-visuals";
import { OPPORTUNITY_TYPE_LABELS } from "@/types";

export const metadata: Metadata = {
  title: "Join Us",
  description:
    "Undergraduate, thesis, research assistant, and graduate research opportunities at SPECTRAL Lab, PUST.",
};

const WHY_JOIN = [
  {
    title: "AI & Machine Learning",
    desc: "Hands-on research in deep learning, computer vision, and representation learning.",
    Icon: Brain,
  },
  {
    title: "Hyperspectral & Spectroscopy",
    desc: "Work with SPECTRAL Lab imaging cubes, optical sensing, and calibration workflows.",
    Icon: Microscope,
  },
  {
    title: "Explainable AI (XAI)",
    desc: "Build interpretable models grounded in physical and SPECTRAL Lab attribution.",
    Icon: Eye,
  },
  {
    title: "Scientific Computing",
    desc: "Develop reproducible Python, PyTorch, and data-analysis pipelines.",
    Icon: Cpu,
  },
  {
    title: "Interdisciplinary Research",
    desc: "Collaborate across agriculture, environmental monitoring, and biomedical sensing.",
    Icon: Layers,
  },
  {
    title: "Academic Mentorship",
    desc: "Close supervision, thesis guidance, and peer-reviewed publication mentoring.",
    Icon: GraduationCap,
  },
];

const RESEARCH_DOMAINS = [
  "Hyperspectral Imaging",
  "Spectroscopic Analysis",
  "Explainable AI",
  "Deep Learning",
  "Computer Vision",
  "Agricultural AI",
  "Remote Sensing",
  "Scientific Data Analysis",
];

const APPLICATION_STEPS = [
  { step: "01", title: "Explore Research Areas", desc: "Review our core themes and ongoing projects." },
  { step: "02", title: "Review Opportunities", desc: "Check open roles and required skills." },
  { step: "03", title: "Prepare Academic CV", desc: "Highlight coursework, projects, and skills." },
  { step: "04", title: "Submit Application", desc: "Complete the online form with your statement." },
  { step: "05", title: "Await Lab Feedback", desc: "Submission does not guarantee selection." },
];

export default async function JoinUsPage() {
  const db = getDataProvider();
  const [opportunities, settings] = await Promise.all([
    db.opportunities.getAll(),
    db.settings.getSiteSettings(),
  ]);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="border-b border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-xl border border-slate-800 bg-[#0B1220] px-6 py-12 text-white sm:px-10 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
                SPECTRAL Lab · {settings.department}
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Join SPECTRAL Lab
              </h1>
              <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-sky-100/90 sm:text-lg">
                Explore Research. Build Intelligence. Advance Scientific Discovery.
              </p>
              <div className="mt-6">
                <a
                  href="#opportunities"
                  className="group inline-flex h-11 items-center gap-2 rounded-md bg-sky-600 px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-sky-500"
                >
                  Explore Opportunities
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#060d1a] shadow-lg">
                <div className="aspect-[16/10] w-full">
                  <HyperspectralCubeDomainVisual />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Join SPECTRAL Lab? */}
      <section className="border-b border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              Benefits
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Why Join SPECTRAL Lab?
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_JOIN.map(({ title, desc, Icon }) => (
                <div
                  key={title}
                  className="rounded-lg border border-slate-200/90 bg-slate-50/60 p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-sky-500/50 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <Icon className="h-5 w-5 text-sky-700 dark:text-sky-400" />
                  <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-slate-100">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 3. Research Opportunities & Application Form */}
      <section
        id="opportunities"
        className="border-b border-slate-200 bg-slate-50/70 py-14 dark:border-slate-800 dark:bg-slate-900/30"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Open &amp; Recurring Opportunities
              </h2>
              {opportunities.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No opportunities listed at this time.
                </p>
              ) : (
                opportunities.map((opp) => (
                  <div
                    key={opp.id}
                    className="rounded-lg border border-slate-200/90 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-sky-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="teal">
                        {OPPORTUNITY_TYPE_LABELS[opp.type]}
                      </Badge>
                      <Badge
                        variant={opp.status === "open" ? "outline" : "slate"}
                      >
                        {opp.status === "open" ? "Open" : "Closed"}
                      </Badge>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
                      {opp.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {opp.description}
                    </p>
                    {opp.requirements.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          Required Skills &amp; Background:
                        </p>
                        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-400">
                          {opp.requirements.map((req, idx) => (
                            <li key={idx}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                      {opp.applicationInstructions}
                    </p>
                  </div>
                ))
              )}
            </div>

            {settings.enableApplicationForm && (
              <div className="lg:col-span-5">
                <div className="rounded-lg border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    Apply Online
                  </h2>
                  <div className="mt-4">
                    <ApplicationForm opportunities={opportunities} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Research Domains & Application Process */}
      <section className="border-b border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Research Domains
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {RESEARCH_DOMAINS.map((domain) => (
                <div
                  key={domain}
                  className="rounded-lg border border-slate-200/90 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
                >
                  {domain}
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Application Process
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {APPLICATION_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-lg border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-400">
                    {s.step}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. Closing CTA */}
      <section className="bg-[#0B1220] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Your Research Journey Starts Here.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Join a collaborative research environment exploring the intersection of artificial intelligence, spectroscopy, and scientific discovery.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-md bg-sky-600 px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-sky-500"
          >
            Contact Us
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
