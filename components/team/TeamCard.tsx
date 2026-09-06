import Image from "next/image";
import Link from "next/link";
import type { TeamMember } from "@/content/types";
import { routes } from "@/content/nav";

export function TeamCard({ member, priority }: { member: TeamMember; priority?: boolean }) {
  const href = routes.member(member.slug);
  return (
    <article className="group relative overflow-hidden rounded-card bg-white shadow-card ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[570/553] overflow-hidden">
        <Image src={member.cardPhoto.src} alt={member.cardPhoto.alt} fill sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 100vw" priority={priority} className="object-cover object-top transition duration-700 ease-out-expo group-hover:scale-105" />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-right scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
      </div>
      <div className="p-5">
        <h3 className="text-lg leading-snug">
          <Link href={href} className="after:absolute after:inset-0 hover:text-primary">
            {member.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{member.role}</p>
      </div>
    </article>
  );
}
