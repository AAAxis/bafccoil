import { MessagesSquare } from "lucide-react";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { routes } from "@/content/nav";
import { ButtonLink } from "@/components/ui/Button";

export function CtaStrip() {
  const c = home.ctaStrip;
  return (
    <section className="container-site">
      <div className="relative overflow-hidden rounded-card bg-gradient-to-l from-primary to-primary-deep px-8 py-10 text-white shadow-lift md:px-12">
        <div aria-hidden className="absolute -end-10 -top-16 size-56 rotate-45 rounded-[2.5rem] bg-white/10" />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="text-white">{c.title}</h2>
          <div className="flex flex-wrap items-center gap-6">
            <ButtonLink href={routes.contactForm} variant="white" arrow>
              {c.button}
            </ButtonLink>
            <a href={`tel:${site.phone.tel}`} className="flex items-center gap-3">
              <MessagesSquare className="size-8 opacity-90" aria-hidden />
              <span className="flex flex-col leading-tight">
                <span className="text-xs text-white/80">{c.label}</span>
                <span className="text-lg font-bold" dir="ltr">
                  {c.phoneDisplay}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
