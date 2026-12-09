import type { Metadata } from "next";
import { getDataProvider } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ApplicationForm } from "@/components/forms/application-form";
import { OPPORTUNITY_TYPE_LABELS } from "@/types";

export const metadata: Metadata = {
  title: "Join Us",
  description:
    "Undergraduate, thesis, research assistant, and graduate research opportunities at SPECTRA Lab, PUST.",
};

export default async function JoinUsPage() {
  const db = getDataProvider();
  const [opportunities, settings] = await Promise.all([
    db.opportunities.getAll(),
    db.settings.getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Join {settings.labShortName}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
          We welcome motivated students and researchers interested in hyperspectral imaging, spectroscopic perception, computer vision, and explainable AI.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Open & Recurring Opportunities
          </h2>
          {opportunities.length === 0 ? (
            <p className="text-sm text-slate-500">
              No opportunities listed at this time.
            </p>
          ) : (
            opportunities.map((opp) => (
              <Card key={opp.id}>
                <CardHeader>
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
                  <CardTitle className="mt-2 text-lg">{opp.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  <p>{opp.description}</p>
                  {opp.requirements.length > 0 && (
                    <div>
                      <p className="font-medium text-slate-800 dark:text-slate-200">
                        Required Skills & Background:
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-5">
                        {opp.requirements.map((req, idx) => (
                          <li key={idx}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {opp.applicationInstructions}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {settings.enableApplicationForm && (
          <div className="lg:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Apply Online</CardTitle>
              </CardHeader>
              <CardContent>
                <ApplicationForm opportunities={opportunities} />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
