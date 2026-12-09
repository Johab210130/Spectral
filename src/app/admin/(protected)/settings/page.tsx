"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AboutContent, SiteSettings } from "@/types";

export default function AdminSettingsPage() {
  const [site, setSite] = React.useState<SiteSettings | null>(null);
  const [about, setAbout] = React.useState<AboutContent | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [notice, setNotice] = React.useState("");

  React.useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        setSite(d.siteSettings);
        setAbout(d.aboutContent);
      });
  }, []);

  const saveSite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!site) return;
    setSaving(true);
    setNotice("");
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "site", data: site }),
    });
    setSaving(false);
    setNotice("Website settings saved.");
  };

  const saveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!about) return;
    setSaving(true);
    setNotice("");
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "about", data: about }),
    });
    setSaving(false);
    setNotice("About page content saved.");
  };

  if (!site || !about) {
    return <div className="text-sm text-slate-500">Loading settings...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Settings & About Content
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Configure laboratory contact details, homepage hero text, and About page sections.
        </p>
      </div>

      {notice && (
        <div className="rounded-md border border-sky-200 bg-sky-50 p-3 text-sm text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200">
          {notice}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Website & Contact Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={saveSite} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium">Short Name</label>
                <Input
                  value={site.labShortName}
                  onChange={(e) => setSite({ ...site, labShortName: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Contact Email</label>
                <Input
                  value={site.contactEmail}
                  onChange={(e) => setSite({ ...site, contactEmail: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Hero Headline</label>
              <Input
                value={site.heroHeadline}
                onChange={(e) => setSite({ ...site, heroHeadline: e.target.value })}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Hero Subheadline</label>
              <Textarea
                value={site.heroSubheadline}
                onChange={(e) => setSite({ ...site, heroSubheadline: e.target.value })}
              />
            </div>

            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={site.showStatistics}
                  onChange={(e) => setSite({ ...site, showStatistics: e.target.checked })}
                />
                Show Statistics on Homepage
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={site.enableApplicationForm}
                  onChange={(e) =>
                    setSite({ ...site, enableApplicationForm: e.target.checked })
                  }
                />
                Enable Join Us Application Form
              </label>
            </div>

            <Button type="submit" disabled={saving}>
              Save Website Settings
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About Page Content</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={saveAbout} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium">Overview</label>
              <Textarea
                value={about.overview}
                onChange={(e) => setAbout({ ...about, overview: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Vision</label>
              <Textarea
                value={about.vision}
                onChange={(e) => setAbout({ ...about, vision: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Mission</label>
              <Textarea
                value={about.mission}
                onChange={(e) => setAbout({ ...about, mission: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Infrastructure & Facilities</label>
              <Textarea
                value={about.infrastructure}
                onChange={(e) => setAbout({ ...about, infrastructure: e.target.value })}
              />
            </div>
            <Button type="submit" disabled={saving}>
              Save About Content
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
