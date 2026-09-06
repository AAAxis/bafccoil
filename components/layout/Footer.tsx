import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Mail, MapPin, Phone, Printer } from "lucide-react";
import { site } from "@/content/site";
import { footerNav } from "@/content/nav";
import { SocialIcon } from "@/components/ui/SocialIcon";

const about =
  "עולם החשבונאות והכספים עובר מהפכה טכנולוגית יחד עם שאר העולם בחרנו להיות חלק מהמהפכה ולא להביט בה מהצד. משרדינו החל להטמיע שיטות עבודה בעזרת מערכות מידע וטכנולוגיה מהמתקדמות שיש בתחום מהרגע הראשון";

function Title({ children }: { children: string }) {
  return <h3 className="title-bar mb-6 text-xl">{children}</h3>;
}

function Socials() {
  return (
    <ul className="flex items-center gap-2">
      {site.socials.map((s) => (
        <li key={s.key}>
          <a href={s.href} target="_blank" rel="noopener" aria-label={s.name} className="flex size-10 items-center justify-center rounded-lg bg-tint text-ink transition hover:bg-primary hover:text-white">
            <SocialIcon name={s.key} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-white">
      {/* Diamond decorations, as on the original footer */}
      <div aria-hidden className="pointer-events-none absolute -top-16 -end-24 hidden size-64 rotate-45 rounded-3xl bg-mist lg:block" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -start-16 hidden size-56 rotate-45 rounded-3xl border-[14px] border-mist lg:block" />

      <div className="container-site relative grid gap-12 py-16 md:grid-cols-3 md:gap-8 md:py-20">
        <div className="md:border-e md:border-line md:pe-8">
          <Title>מפת האתר</Title>
          <ul className="space-y-3">
            {footerNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-2 text-ink transition hover:text-primary">
                  <ChevronLeft className="size-4 text-primary transition group-hover:-translate-x-0.5" aria-hidden />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Title>Follow Us</Title>
            <Socials />
          </div>
        </div>

        <div className="md:border-e md:border-line md:pe-8">
          <Title>יצירת קשר</Title>
          <p className="mb-5">נשמח לעמוד לשירותכם צרו איתנו קשר לשיחת יעוץ ללא התחייבות</p>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <MapPin className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>{site.address.full}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden />
              <a href={`tel:${site.phone.tel}`} dir="ltr" className="hover:text-primary">
                {site.phone.display}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden />
              <a href={`mailto:${site.email}`} dir="ltr" className="hover:text-primary">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Printer className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden />
              <span dir="ltr">{site.fax}</span>
            </li>
          </ul>
        </div>

        <div>
          <Image src={site.footerLogo.src} alt={site.footerLogo.alt} width={site.footerLogo.width} height={site.footerLogo.height} className="mb-5 h-14 w-auto" />
          <p className="mb-6">{about}</p>
          <Socials />
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col items-center gap-1 py-6 text-center text-sm text-muted">
          <p>
            © {year} {site.copyright}
          </p>
          <a href={site.credit.href} target="_blank" rel="noopener" className="hover:text-primary">
            {site.credit.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
