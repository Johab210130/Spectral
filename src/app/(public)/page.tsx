import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FlaskConical, Newspaper } from "lucide-react";
import { getDataProvider } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils/cn";
import { PROJECT_STATUS_LABELS } from "@/types";
import { HeroLogo } from "@/components/homepage/hero-logo";
import { RotatingCube } from "@/components/homepage/rotating-cube";
import { ResearchAreasGrid } from "@/components/homepage/research-areas-grid";
import { SpectralWaveDivider } from "@/components/homepage/spectral-wave-divider";
import { AnimatedCounter, FadeIn } from "@/components/ui/motion";

export default async function HomePage() {
  const db = getDataProvider();
  const [settings, researchAreas, projects, publications, people, news] =
    await Promise.all([
      db.settings.getSiteSettings(),
      db.research.getAll(),
      db.projects.getAll(),
      db.publications.getAll(),
      db.people.getAll(),
      db.news.getAll(),
    ]);

  const sortedAreas = [...researchAreas].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const latestPublications = [...publications]
    .sort((a, b) => b.year - a.year)
    .slice(0, 4);
  const visiblePeople = people.filter((p) => p.visible);
  const latestNews = news.filter((n) => n.published).slice(0, 3);

  const currentResearchersCount = visiblePeople.filter(
    (p) => !["previous_ra", "alumni"].includes(p.category)
  ).length;

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col items-start text-left lg:col-span-7">
            <HeroLogo />

            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
              Seeing Beyond the Visible.
            </p>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl dark:text-slate-50">
              {settings.labFullName}
            </h1>

            <p className="mt-3 text-sm font-medium text-sky-700 sm:text-base dark:text-sky-400">
              {settings.department} · {settings.university}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {settings.heroHeadline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/research"
                className="group inline-flex h-11 items-center gap-2 rounded-md bg-sky-600 px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-sky-500"
              >
                Explore Our Research
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/members"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-slate-300 bg-white px-6 text-sm font-medium text-slate-800 transition-colors duration-200 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Meet Our Team
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <RotatingCube />
          </div>
        </div>
      </section>

      {/* 2. Animated Statistics */}
      {settings.showStatistics && (
        <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 sm:grid-cols-4 dark:divide-slate-800">
            <div className="px-6 py-6 text-center">
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                <AnimatedCounter value={sortedAreas.length} />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Research Domains
              </p>
            </div>
            <div className="px-6 py-6 text-center">
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                <AnimatedCounter value={projects.length} />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Research Projects
              </p>
            </div>
            <div className="px-6 py-6 text-center">
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                <AnimatedCounter value={publications.length} />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Publications
              </p>
            </div>
            <div className="px-6 py-6 text-center">
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                <AnimatedCounter value={currentResearchersCount} />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Team Members
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 3. Visual Research Showcase (Image-First, Minimal Text) */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Badge variant="sky">Visual Research</Badge>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
                  Where Spectral Science Meets AI.
                </h2>
              </div>
              <Link
                href="/about"
                className="text-sm font-medium text-sky-700 hover:underline dark:text-sky-400"
              >
                About the lab →
              </Link>
            </div>

            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  href: "/research/hyperspectral-imaging",
                  src: "/images/hsi-reconstruction.jpg",
                  alt: "RGB to Hyperspectral Image Reconstruction",
                  tag: "01 · SPECTRAL RECONSTRUCTION",
                  title: "RGB to HSI Reconstruction",
                  desc: "Deep spectral reconstruction from standard RGB imagery.",
                },
                {
                  href: "/research/explainable-ai",
                  src: "/images/xai-spectral.jpg",
                  alt: "Explainable AI for Spectral Data",
                  tag: "02 · EXPLAINABLE AI",
                  title: "Explainable Spectral AI",
                  desc: "Interpretable saliency and wavelength attribution.",
                },
                {
                  href: "/research/agricultural-and-environmental-applications",
                  src: "/images/agri-sensing.jpg",
                  alt: "Precision Agriculture and Remote Sensing",
                  tag: "03 · REMOTE SENSING",
                  title: "Precision Agriculture",
                  desc: "UAV & spectral sensing for crop health monitoring.",
                },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="group block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200/90 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mt-3.5 font-mono text-[11px] font-medium tracking-wider text-sky-700 dark:text-sky-400">
                    {item.tag}
                  </p>
                  <h3 className="mt-1 text-base font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <SpectralWaveDivider />

      {/* 4. Research Areas (Editorial Bento Grid) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Research Areas
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Core interdisciplinary themes investigated at {settings.labShortName}.
              </p>
            </div>
            <Link
              href="/research"
              className="text-sm font-medium text-sky-700 hover:text-sky-800 dark:text-sky-400"
            >
              All areas →
            </Link>
          </div>

          <ResearchAreasGrid areas={sortedAreas} />
        </FadeIn>
      </section>

      {/* 6. Featured Research Projects */}
      {featuredProjects.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    <FlaskConical className="h-5 w-5 text-sky-600" />
                    Featured Research Projects
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Selected ongoing and collaborative investigations.
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="text-sm font-medium text-sky-700 hover:text-sky-800 dark:text-sky-400"
                >
                  All projects →
                </Link>
              </div>

              <div
                className={`mt-8 grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white lg:divide-x lg:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950 ${
                  featuredProjects.length === 1
                    ? "lg:grid-cols-1"
                    : featuredProjects.length === 2
                      ? "lg:grid-cols-2"
                      : "lg:grid-cols-3"
                }`}
              >
                {featuredProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-slate-50/80 dark:hover:bg-slate-900/60"
                  >
                    <div>
                      {project.imageUrl && (
                        <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-md border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                          <Image
                            src={project.imageUrl}
                            alt={project.title}
                            fill
                            unoptimized
                            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                        </div>
                      )}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-sky-700 dark:text-sky-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-600 dark:bg-sky-400" />
                          {PROJECT_STATUS_LABELS[project.status]}
                        </span>
                        {project.researchAreaTitle && (
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {project.researchAreaTitle}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 text-base font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                        {project.title}
                      </h3>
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
            </FadeIn>
          </div>
        </section>
      )}

      {/* 8. Latest News */}
      {latestNews.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    <Newspaper className="h-5 w-5 text-sky-600" />
                    Latest News & Announcements
                  </h2>
                </div>
                <Link
                  href="/news"
                  className="text-sm font-medium text-sky-700 hover:text-sky-800 dark:text-sky-400"
                >
                  All news →
                </Link>
              </div>

              <div className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200/90 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/70">
                {latestNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/news/${item.slug}`}
                    className="group flex flex-col gap-3 p-5 transition-colors duration-200 hover:bg-slate-50 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 dark:hover:bg-slate-900"
                  >
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {formatDate(item.publicationDate)}
                        </span>
                        <h3 className="text-base font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-sky-700 dark:text-sky-400">
                      Read
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* 9. Join the Lab CTA */}
      <section className="border-t border-slate-200 bg-slate-900 text-white dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Interested in Research at {settings.labShortName}?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              We welcome motivated undergraduate students, thesis candidates, and research assistants in Computer Science and Engineering at PUST.
            </p>
          </div>
          <Link
            href="/join-us"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-md bg-sky-600 px-6 text-sm font-medium text-white transition-colors hover:bg-sky-500"
          >
            Explore Opportunities
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
