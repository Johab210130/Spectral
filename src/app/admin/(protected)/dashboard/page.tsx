import Link from "next/link";
import { getDataProvider } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminDashboardPage() {
  const db = getDataProvider();
  const [people, publications, projects, news, research, resources, opportunities] =
    await Promise.all([
      db.people.getAll(),
      db.publications.getAll(),
      db.projects.getAll(),
      db.news.getAll(),
      db.research.getAll(),
      db.resources.getAll(),
      db.opportunities.getAll(),
    ]);

  const currentResearchers = people.filter(
    (p) => !["previous_ra", "alumni"].includes(p.category)
  ).length;
  const previousResearchers = people.filter((p) =>
    ["previous_ra", "alumni"].includes(p.category)
  ).length;
  const activeProjects = projects.filter((p) => p.status === "ongoing").length;
  const publishedNews = news.filter((n) => n.published).length;

  const stats = [
    { label: "Total Publications", value: publications.length, href: "/admin/publications" },
    { label: "Current Researchers", value: currentResearchers, href: "/admin/people" },
    { label: "Previous Researchers", value: previousResearchers, href: "/admin/people" },
    { label: "Active Projects", value: activeProjects, href: "/admin/projects" },
    { label: "Published News", value: publishedNews, href: "/admin/news" },
    { label: "Research Areas", value: research.length, href: "/admin/research" },
    { label: "Resources", value: resources.length, href: "/admin/resources" },
    { label: "Opportunities", value: opportunities.length, href: "/admin/opportunities" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Live counts from the active data provider. Replace placeholder entries with official laboratory records.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="group">
            <Card className="transition-colors group-hover:border-sky-500/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {s.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                  {s.value}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
