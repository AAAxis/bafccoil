import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { getMember, team } from "@/content/team";
import { teamKeys, teamSlugByKey } from "@/content/slugs";
import { routes } from "@/content/nav";
import { PageHero } from "@/components/layout/PageHero";
import { TeamCard } from "@/components/team/TeamCard";
import { PersonJsonLd } from "@/components/seo/JsonLd";
import { ContactSection } from "@/components/home/ContactSection";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(teamKeys).map((slug) => ({ slug }));
}

function load(key: string) {
  const hebrew = teamSlugByKey[key];
  return hebrew ? getMember(hebrew) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = load(slug);
  if (!m) return {};
  return { title: { absolute: m.seo.title }, description: m.seo.description, alternates: { canonical: routes.member(m.slug) }, openGraph: { images: [{ url: m.photo.src }] } };
}

export default async function MemberPage({ params }: PageProps<"/team/[slug]">) {
  const { slug } = await params;
  const m = load(slug);
  if (!m) notFound();
  const others = team.filter((t) => t.slug !== m.slug);

  return (
    <>
      <PageHero title={m.name} kicker={m.role} crumbs={[{ name: "צוות", path: routes.team }, { name: m.name, path: routes.member(m.slug) }]} />
      <PersonJsonLd name={m.name} role={m.role} path={routes.member(m.slug)} image={m.photo.src} />

      <section className="container-site section grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Image src={m.photo.src} alt={m.photo.alt} width={m.photo.width} height={m.photo.height} priority sizes="(min-width:1024px) 22rem, 100vw" className="aspect-[4/5] w-full rounded-card object-cover object-top shadow-card" />
        </div>
        <article>
          <h2 className="title-bar text-3xl">{m.name}</h2>
          <p className="mt-4 text-lg font-semibold text-primary">{m.role}</p>
          <p className="mt-4 leading-8">{m.intro}</p>

          {m.specialties.length > 0 && (
            <>
              <h3 className="mt-10 text-xl">תחומי התמחות:</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {m.specialties.map((s) => (
                  <li key={s} className="flex items-start gap-3 font-semibold text-ink">
                    <CircleCheck className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                    {s}
                  </li>
                ))}
              </ul>
            </>
          )}

          {m.experience.length > 0 && (
            <>
              <h3 className="mt-10 text-xl">ניסיון ופעילויות:</h3>
              {m.experience.length > 1 && m.experience.every((e) => e.length < 120) ? (
                <ul className="mt-4 space-y-2.5">
                  {m.experience.map((e) => (
                    <li key={e} className="flex items-start gap-3">
                      <CircleCheck className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                      {e}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 space-y-4 leading-8">
                  {m.experience.map((e) => (
                    <p key={e}>{e}</p>
                  ))}
                </div>
              )}
            </>
          )}
        </article>
      </section>

      <section className="bg-mist">
        <div className="container-site section">
          <h2 className="title-bar text-2xl">חברי צוות אחרים</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <TeamCard member={o} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactSection title="יש לך שאלה?" />
    </>
  );
}
