import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, CircleCheck, Mail, MapPin, Phone } from "lucide-react";
import { getService, services } from "@/content/services";
import { serviceKeys, serviceSlugByKey } from "@/content/slugs";
import { site } from "@/content/site";
import { routes } from "@/content/nav";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { RichText } from "@/components/ui/RichText";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceJsonLd } from "@/components/seo/JsonLd";
import { ContactSection } from "@/components/home/ContactSection";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(serviceKeys).map((slug) => ({ slug }));
}

function load(key: string) {
  const hebrew = serviceSlugByKey[key];
  return hebrew ? getService(hebrew) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = load(slug);
  if (!s) return {};
  return {
    title: { absolute: s.seo.title },
    description: s.seo.description,
    alternates: { canonical: routes.service(s.slug) },
    openGraph: { images: [{ url: (s.heroImage ?? s.image).src }] },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = load(slug);
  if (!s) notFound();
  const hero = s.heroImage ?? s.image;

  return (
    <>
      <PageHero title={s.title} crumbs={[{ name: "שירותי משרד", path: routes.services }, { name: s.title, path: routes.service(s.slug) }]} />
      <ServiceJsonLd name={s.title} description={s.seo.description} path={routes.service(s.slug)} />

      <div className="container-site section grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-14">
        <article className="min-w-0">
          <Image src={hero.src} alt={hero.alt || s.title} width={1200} height={720} priority sizes="(min-width:1024px) 720px, 100vw" className="aspect-[5/3] w-full rounded-card object-cover shadow-card" />
          <div className="mt-8 flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-xl bg-primary-soft">
              <Image src={s.icon.src} alt="" width={32} height={32} className="size-8 object-contain" />
            </span>
            <h2 className="text-3xl">{s.title}</h2>
          </div>
          <RichText blocks={s.body} className="mt-4" />

          {s.highlights && (
            <section className="mt-10 grid items-center gap-8 rounded-card bg-mist p-6 md:grid-cols-2 md:p-8">
              {s.highlights.image && <Image src={s.highlights.image.src} alt={s.highlights.image.alt} width={800} height={540} sizes="(min-width:768px) 360px, 100vw" className="aspect-[3/2] w-full rounded-lg object-cover" />}
              <div>
                {s.highlights.title && <h3 className="title-bar">{s.highlights.title}</h3>}
                <ul className="mt-5 space-y-3">
                  {s.highlights.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 font-semibold text-ink">
                      <CircleCheck className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {s.features && (
            <section className="mt-12">
              {s.features.title && <h3 className="title-bar text-2xl">{s.features.title}</h3>}
              {s.features.subtitle && <p className="mt-3 text-muted">{s.features.subtitle}</p>}
              <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                {s.features.items.map((f, i) => (
                  <li key={i} className="flex gap-4 rounded-card bg-white p-5 shadow-card ring-1 ring-line">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
                      <Image src={f.icon.src} alt="" width={32} height={32} className="size-8 object-contain" />
                    </span>
                    <div>
                      <h4 className={cn(/^\d+$/.test(f.title) && "text-primary")}>{f.title}</h4>
                      {f.text && <p className="mt-1 leading-7 text-muted">{f.text}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <nav className="rounded-card bg-white p-2 shadow-card ring-1 ring-line" aria-label="שירותים נוספים">
            <ul>
              {services.map((o) => (
                <li key={o.slug}>
                  <Link href={routes.service(o.slug)} className={cn("group flex items-center justify-between rounded-lg px-4 py-2.5 text-[15px] font-semibold transition hover:bg-mist hover:text-primary", o.slug === s.slug ? "bg-primary text-white hover:bg-primary hover:text-white" : "text-ink")} aria-current={o.slug === s.slug ? "page" : undefined}>
                    {o.title}
                    <ChevronLeft className="size-4 opacity-60 transition group-hover:-translate-x-0.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="rounded-card bg-white p-6 shadow-card ring-1 ring-line">
            <h3 className="title-bar text-xl">צור קשר</h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              <li className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-primary" aria-hidden /> {site.address.full}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                <a href={`tel:${site.phone.tel}`} dir="ltr" className="hover:text-primary">
                  {site.phone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                <a href={`mailto:${site.email}`} dir="ltr" className="hover:text-primary">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-card bg-gradient-to-br from-primary to-primary-deep p-6 text-white shadow-lift">
            <h3 className="text-xl text-white">יש איזה שהן שאלות? התקשר אלינו עוד היום!</h3>
            <a href={`tel:${site.phone.tel}`} dir="ltr" className="mt-4 block text-2xl font-extrabold">
              {site.phone.display}
            </a>
          </div>
        </aside>
      </div>

      <section className="container-site pb-16">
        <div className="flex flex-col items-start gap-6 rounded-card bg-ink px-8 py-10 text-white md:flex-row md:items-center md:justify-between md:px-12">
          <div>
            <h2 className="text-white">צריך כל עזרה פיננסית!</h2>
            <p className="mt-1 text-white/80">אם יש לכם עוד שאלות נשמח לסייע</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <ButtonLink href={routes.contactForm} arrow>
              בקש התקשרות חזרה
            </ButtonLink>
            <a href={`tel:${site.phone.tel}`} dir="ltr" className="text-lg font-bold">
              {site.phone.display}
            </a>
          </div>
        </div>
      </section>

      <ContactSection title="יש לך שאלה?" />
    </>
  );
}
