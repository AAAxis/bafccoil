import Image from "next/image";
import { home } from "@/content/home";
import { routes } from "@/content/nav";
import { featuredServices } from "@/content/services";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";

export function ServicesSection() {
  const s = home.services;
  return (
    <section className="relative overflow-hidden bg-mist">
      <Image src={s.background.src} alt="" aria-hidden fill sizes="100vw" className="object-cover opacity-40 mix-blend-multiply" />
      <div className="container-site section relative">
        <Reveal>
          <SectionHeading title={s.title} align="center" />
        </Reveal>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((svc) => (
            <li key={svc.slug}>
              <ServiceCard service={svc} />
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <ButtonLink href={routes.services} variant="outline" size="lg" arrow>
            {s.more}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
