import type { Metadata } from "next";
import { getDataProvider } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description:
    "Overview, vision, mission, research philosophy, and institutional affiliation of SPECTRA Lab at PUST.",
};

export default async function AboutPage() {
  const db = getDataProvider();
  const [about, settings] = await Promise.all([
    db.settings.getAboutContent(),
    db.settings.getSiteSettings(),
  ]);

  const sections = [
    { title: "Laboratory Overview", content: about.overview },
    { title: "Vision", content: about.vision },
    { title: "Mission", content: about.mission },
    { title: "Research Philosophy", content: about.researchPhilosophy },
    { title: "Research Methodology", content: about.researchMethodology },
    {
      title: "Interdisciplinary Research Approach",
      content: about.interdisciplinaryApproach,
    },
    {
      title: "Institutional Affiliation",
      content: about.institutionalAffiliation,
    },
    { title: "Laboratory History", content: about.labHistory },
    {
      title: "Research Infrastructure & Facilities",
      content: about.infrastructure,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
          {settings.department} · {settings.university}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          About {settings.labShortName}
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
          {settings.labFullName}
        </p>
      </div>

      <div className="mt-10 grid gap-6">
        {sections.map((sec) => (
          <Card key={sec.title}>
            <CardHeader>
              <CardTitle className="text-lg">{sec.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {sec.content}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
