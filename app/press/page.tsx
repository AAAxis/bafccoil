import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, Newspaper } from "lucide-react";
import { pressPage } from "@/content/pages/press";
import { routes } from "@/content/nav";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: { absolute: pressPage.seo.title },
  description: pressPage.seo.description,
  alternates: { canonical: routes.press },
};

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export default function PressPage() {
  const gallery = "gallery" in pressPage ? (pressPage.gallery as { src: string; alt: string; width: number; height: number }[]) : [];
  return (
    <>
      <PageHero title="מדברים עלינו ברשת" crumbs={[{ name: "מדברים עלינו", path: routes.press }]} />
      <section className="container-site section">
        <SectionHeading title={pressPage.title} align="center" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pressPage.items.map((it, i) => (
            <li key={`${it.url}-${i}`}>
              <a href={it.url} target="_blank" rel="noopener" className="group flex h-full flex-col rounded-card bg-white p-6 shadow-card ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lift">
                <span className="flex items-center justify-between text-xs font-semibold text-muted">
                  <span className="flex items-center gap-2">
                    <Newspaper className="size-4 text-primary" aria-hidden />
                    <span dir="ltr">{host(it.url)}</span>
                  </span>
                  <ExternalLink className="size-4 opacity-60 transition group-hover:opacity-100" aria-hidden />
                </span>
                <h2 className="mt-4 flex-1 text-lg leading-snug transition group-hover:text-primary">{it.title}</h2>
                <p className="mt-4 border-t border-line pt-4 text-sm text-muted">{it.source}</p>
              </a>
            </li>
          ))}
        </ul>
        {gallery.length > 0 && (
          <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {gallery.map((g) => (
              <li key={g.src}>
                <Image src={g.src} alt={g.alt} width={600} height={450} sizes="(min-width:1024px) 20vw, 45vw" className="aspect-[4/3] w-full rounded-card object-cover" />
              </li>
            ))}
          </ul>
        )}
      </section>
      <ContactSection title="יש לך שאלה?" />
    </>
  );
}
