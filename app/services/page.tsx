import type { Metadata } from "next";
import { services } from "@/content/services";
import { routes } from "@/content/nav";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ContactSection } from "@/components/home/ContactSection";

const intro =
  'פירמת BA – Accounting Services בעלת 10 שנות ניסיון בניהול פיננסי של חברות בתחומי הייטק, ביוטק, פינטק וגם חברות תעשייתיות ונדל"ן, שירותי ניהול כספים מתקדמים, הערכות שווי, ופתרונות מימון מתקדמים כולל גיוס משקיעים ושותפים אסטרטגיים, כל זאת באופן אישי תוך שקיפות ובקרה שבועית על ידי הלקוח וצוות המשרד.';

export const metadata: Metadata = {
  title: "שירותי משרד",
  description: intro.slice(0, 155),
  alternates: { canonical: routes.services },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="שירותי משרד" crumbs={[{ name: "שירותי משרד", path: routes.services }]} />
      <section className="container-site section">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionHeading title="כלל השירותים שלנו" align="center" />
          <p className="mt-6 leading-8">{intro}</p>
        </Reveal>
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}>
              <ServiceCard service={s} priority={i < 3} />
            </li>
          ))}
        </ul>
      </section>
      <ContactSection title="יש לך שאלה?" />
    </>
  );
}
