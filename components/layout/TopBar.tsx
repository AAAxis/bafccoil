import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function TopBar() {
  return (
    <div className="hidden bg-primary text-white lg:block">
      <div className="container-site flex h-10 items-center justify-between text-[13px]">
        <ul className="flex items-center divide-x divide-x-reverse divide-white/25">
          <li className="flex items-center gap-2 pe-5">
            <MapPin className="size-3.5" aria-hidden />
            <span>{site.address.full}</span>
          </li>
          <li className="flex items-center gap-2 px-5">
            <Mail className="size-3.5" aria-hidden />
            <a href={`mailto:${site.email}`} className="hover:underline" dir="ltr">
              {site.email}
            </a>
          </li>
        </ul>
        <ul className="flex items-center divide-x divide-x-reverse divide-white/25">
          <li className="flex items-center gap-2 pe-5">
            <Phone className="size-3.5" aria-hidden />
            <span>התקשרו עכשיו:</span>
            <a href={`tel:${site.phone.tel}`} className="font-semibold hover:underline" dir="ltr">
              {site.phone.display}
            </a>
          </li>
          <li className="flex items-center gap-4 ps-5">
            {site.socials.map((s) => (
              <a key={s.key} href={s.href} target="_blank" rel="noopener" aria-label={s.name} className="opacity-90 transition hover:opacity-100">
                <SocialIcon name={s.key} />
              </a>
            ))}
          </li>
        </ul>
      </div>
    </div>
  );
}
