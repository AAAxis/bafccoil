import type { Metadata } from "next";
import Image from "next/image";
import { careersPage } from "@/content/pages/careers";
import { site } from "@/content/site";
import { routes } from "@/content/nav";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: { absolute: careersPage.seo.title },
  description: careersPage.seo.description,
  alternates: { canonical: routes.careers },
};

function withMailto(text: string) {
  const parts = text.split(site.email);
  if (parts.length === 1) return text;
  return (
    <>
      {parts[0]}
      <a href={`mailto:${site.email}`} className="font-semibold text-primary hover:underline" dir="ltr">
        {site.email}
      </a>
      {parts.slice(1).join(site.email)}
    </>
  );
}

export default function CareersPage() {
  const [photo] = careersPage.images;
  return (
    <>
      <PageHero title="דרושים" crumbs={[{ name: "דרושים", path: routes.careers }]} />
      <section className="container-site section grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="space-y-10">
          {careersPage.jobs.map((job) => (
            <article key={job.title} className="rounded-card bg-white p-8 shadow-card ring-1 ring-line sm:p-10">
              <h2 className="title-bar text-2xl">{job.title}</h2>
              <div className="mt-6 space-y-3 leading-8">
                {job.paragraphs.map((p) => (
                  <p key={p}>{withMailto(p)}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
        {photo && <Image src={photo.src} alt={photo.alt} width={1200} height={800} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[3/2] w-full rounded-card object-cover shadow-card lg:sticky lg:top-28" />}
      </section>
      <ContactSection title="רוצים להצטרף אלינו?" text="השאירו פרטים ונחזור אליכם" />
    </>
  );
}
