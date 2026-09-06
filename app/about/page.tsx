import type { Metadata } from "next";
import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { aboutPage } from "@/content/pages/about";
import { routes } from "@/content/nav";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TeamSection } from "@/components/home/TeamSection";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: { absolute: aboutPage.seo.title },
  description: aboutPage.seo.description,
  alternates: { canonical: routes.about },
};

export default function AboutPage() {
  const { intro, process } = aboutPage;
  return (
    <>
      <PageHero title="אודות" crumbs={[{ name: "אודות", path: routes.about }]} />

      <section className="container-site section grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal>
          <SectionHeading kicker={intro.kicker} title={intro.title} />
          <div className="mt-6 space-y-4 leading-8">
            {intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 space-y-3">
            {intro.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 font-semibold text-ink">
                <CircleCheck className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal from="end" className="mx-auto w-full max-w-sm lg:max-w-none">
          <Image src={intro.image.src} alt={intro.image.alt} width={intro.image.width} height={intro.image.height} sizes="(min-width:1024px) 30vw, 24rem" className="w-full rounded-card object-cover shadow-card" />
        </Reveal>
      </section>

      <section className="bg-mist">
        <div className="container-site section">
          <Reveal>
            <SectionHeading kicker={process.kicker} title={process.title} text={process.text} align="center" />
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {process.steps.map((s, i) => (
              <Reveal key={s.title} as="li" delay={i * 0.1} className="relative rounded-card bg-white p-8 shadow-card ring-1 ring-line">
                <span className="flex size-16 items-center justify-center rounded-xl bg-primary-soft">
                  <Image src={s.icon.src} alt="" width={s.icon.width} height={s.icon.height} className="h-9 w-auto" />
                </span>
                <h3 className="mt-5 text-xl">{s.title}</h3>
                <p className="mt-2 leading-7 text-muted">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <TeamSection kicker={aboutPage.teamSection.kicker} title={aboutPage.teamSection.title} text={aboutPage.teamSection.text} />
      <Testimonials />
      <ContactSection title="יש לך שאלה?" />
    </>
  );
}
