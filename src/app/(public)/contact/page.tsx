import type { Metadata } from "next";
import { Mail, MapPin, Globe } from "lucide-react";
import { getDataProvider } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact SPECTRA Lab at the Department of Computer Science and Engineering, Pabna University of Science and Technology.",
};

export default async function ContactPage() {
  const settings = await getDataProvider().settings.getSiteSettings();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Contact Us
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Get in touch with {settings.labShortName} for research collaborations, student inquiries, or general questions.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Laboratory Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {settings.labShortName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {settings.labFullName}
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <span>{settings.address}</span>
              </div>

              {settings.contactEmail && (
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-sky-600" />
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="hover:text-sky-700 dark:hover:text-sky-400"
                  >
                    {settings.contactEmail}
                  </a>
                </div>
              )}

              {settings.universityWebsite && (
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-sky-600" />
                  <a
                    href={settings.universityWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky-700 dark:hover:text-sky-400"
                  >
                    {settings.university}
                  </a>
                </div>
              )}
            </CardContent>
          </Card>

          {settings.googleMapsEmbedUrl && (
            <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
              <iframe
                src={settings.googleMapsEmbedUrl}
                width="100%"
                height="240"
                loading="lazy"
                title="Laboratory Location Map"
                className="border-0"
              />
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
