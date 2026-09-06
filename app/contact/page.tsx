import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { contactPage } from "@/content/pages/contact";
import { site } from "@/content/site";
import { routes } from "@/content/nav";
import { telHref } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/home/ContactForm";

export const metadata: Metadata = {
  title: { absolute: contactPage.seo.title },
  description: contactPage.seo.description,
  alternates: { canonical: routes.contact },
};

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent("מצדה 9, בני ברק")}&output=embed&hl=he`;

export default function ContactPage() {
  const c = contactPage;
  return (
    <>
      <PageHero title="יצירת קשר" crumbs={[{ name: "יצירת קשר", path: routes.contact }]} />

      <section className="container-site section">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Image src={c.image.src} alt="משרד בויארין אמסלם" width={1200} height={800} priority sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[3/2] w-full rounded-card object-cover shadow-card" />
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-card bg-white p-6 shadow-card ring-1 ring-line">
                <dt className="flex items-center gap-2 font-bold text-ink">
                  <Mail className="size-4 text-primary" aria-hidden /> {c.emails.title}
                </dt>
                <dd className="mt-3 space-y-1">
                  {c.emails.items.map((e) => (
                    <a key={e} href={`mailto:${e}`} dir="ltr" className="block text-primary hover:underline">
                      {e}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="rounded-card bg-white p-6 shadow-card ring-1 ring-line">
                <dt className="flex items-center gap-2 font-bold text-ink">
                  <Phone className="size-4 text-primary" aria-hidden /> {c.phones.title}
                </dt>
                <dd className="mt-3 space-y-1">
                  {c.phones.items.map((p) => (
                    <a key={p.phone} href={telHref(p.phone)} className="block hover:text-primary">
                      <span dir="ltr">{p.phone}</span> <span className="text-muted">{p.label}</span>
                    </a>
                  ))}
                </dd>
              </div>
              <div className="rounded-card bg-white p-6 shadow-card ring-1 ring-line sm:col-span-2">
                <dt className="flex items-center gap-2 font-bold text-ink">
                  <MapPin className="size-4 text-primary" aria-hidden /> {c.map.title}
                </dt>
                <dd className="mt-3">
                  <a href={site.address.mapsUrl} target="_blank" rel="noopener" className="hover:text-primary">
                    {c.map.address}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-card bg-white p-8 shadow-lift ring-1 ring-line sm:p-10">
            <SectionHeading title={c.form.title} text={c.form.text} />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="container-site pb-16">
        <div className="overflow-hidden rounded-card shadow-card ring-1 ring-line">
          <iframe src={mapEmbed} title="מפת הגעה למשרד" className="h-80 w-full border-0 md:h-96" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-site section flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-start">
          <h2>{c.cta.title}</h2>
          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <div>
              <div className="text-sm text-muted">{c.cta.phoneLabel}</div>
              <a href={telHref(c.cta.phone)} dir="ltr" className="text-2xl font-extrabold text-primary">
                {c.cta.phone}
              </a>
            </div>
            <div>
              <div className="text-sm text-muted">{c.cta.emailLabel}</div>
              <a href={`mailto:${c.cta.email}`} dir="ltr" className="text-2xl font-extrabold text-primary">
                {c.cta.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
