import type { Metadata } from "next";
import { team } from "@/content/team";
import { routes } from "@/content/nav";
import { PageHero } from "@/components/layout/PageHero";
import { TeamCard } from "@/components/team/TeamCard";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Team",
  description: "צוות המשרד שלנו מורכב מאנשי מקצוע מנוסים, מטרתנו המרכזית הינה להעניק שירותי אישי ולהוביל להצלחה העסקית של כלל לקוחותינו",
  alternates: { canonical: routes.team },
};

export default function TeamPage() {
  return (
    <>
      <PageHero title="צוות המשרד" crumbs={[{ name: "צוות", path: routes.team }]} />
      <section className="container-site section">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <li key={m.slug}>
              <TeamCard member={m} priority={i < 2} />
            </li>
          ))}
        </ul>
      </section>
      <ContactSection title="יש לך שאלה?" />
    </>
  );
}
