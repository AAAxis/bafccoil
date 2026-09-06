import { home } from "@/content/home";
import { team } from "@/content/team";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TeamCard } from "@/components/team/TeamCard";

/** Homepage shows the partners first, as the original did. */
const order = ["פליקס-בויארין", "דודי-אמסלם", "אולגה", "גיל-טל"];
const members = [...team].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

export function TeamSection({ title = home.team.title, kicker, text }: { title?: string; kicker?: string; text?: string }) {
  return (
    <section className="container-site section">
      <Reveal>
        <SectionHeading title={title} kicker={kicker} text={text} align="center" />
      </Reveal>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((m, i) => (
          <Reveal key={m.slug} as="li" delay={i * 0.08} amount={0.15}>
            <TeamCard member={m} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
