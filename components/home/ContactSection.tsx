import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { home, type ContactIcon } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/home/ContactForm";
import { telHref } from "@/lib/utils";

const icons: Record<ContactIcon, typeof MapPin> = { map: MapPin, phone: Phone, mail: Mail, clock: Clock };

function Line({ text }: { text: string }) {
  const phone = text.match(/0\d{8,9}/)?.[0];
  const email = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/)?.[0];
  if (phone) {
    const [before] = text.split(phone);
    return (
      <>
        {before}
        <a href={telHref(phone)} className="font-semibold hover:underline" dir="ltr">
          {phone}
        </a>
      </>
    );
  }
  if (email) {
    const [before] = text.split(email);
    return (
      <>
        {before}
        <a href={`mailto:${email}`} className="font-semibold hover:underline" dir="ltr">
          {email}
        </a>
      </>
    );
  }
  return <>{text}</>;
}

export function ContactSection({ title = home.contact.formTitle, text = home.contact.formText }: { title?: string; text?: string }) {
  const c = home.contact;
  return (
    <section id={c.id} className="scroll-mt-24 bg-mist">
      <div className="container-site section">
        <div className="grid overflow-hidden rounded-card shadow-lift ring-1 ring-line lg:grid-cols-5">
          <div className="relative bg-white p-8 sm:p-10 lg:col-span-3 lg:p-12">
            <SectionHeading title={title} text={text} />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
          <div className="relative overflow-hidden bg-primary p-8 text-white sm:p-10 lg:col-span-2 lg:p-12">
            <Image src={c.overlay.src} alt="" aria-hidden width={c.overlay.width} height={c.overlay.height} className="pointer-events-none absolute -start-16 top-0 h-full w-auto opacity-30" />
            <div className="relative">
              <SectionHeading title={c.detailsTitle} tone="light" />
              <ul className="mt-8 space-y-6">
                {c.details.map((d) => {
                  const Icon = icons[d.icon];
                  return (
                    <li key={d.title} className="flex gap-4">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <div>
                        <h3 className="text-base text-white">{d.title}</h3>
                        <div className="mt-1 text-[15px] leading-7 text-white/90">
                          {d.lines.map((l) => (
                            <div key={l}>
                              <Line text={l} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
