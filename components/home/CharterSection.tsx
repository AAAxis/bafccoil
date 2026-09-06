import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { home } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function CharterSection() {
  const c = home.charter;
  const [tall, a, b] = c.collage;
  return (
    <section className="relative overflow-hidden bg-tint">
      <Image src={home.band.shape.src} alt="" aria-hidden width={home.band.shape.width} height={home.band.shape.height} className="pointer-events-none absolute -top-10 end-0 hidden w-[28rem] opacity-50 xl:block" />
      <div className="container-site section relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal from="start" className="hidden gap-4 sm:grid sm:grid-cols-2">
          <Image src={tall.src} alt={tall.alt} width={600} height={900} sizes="(min-width:1024px) 25vw, 45vw" className="row-span-2 h-full w-full rounded-card object-cover" />
          <Image src={a.src} alt={a.alt} width={600} height={400} sizes="(min-width:1024px) 25vw, 45vw" className="aspect-[3/2] w-full rounded-card object-cover" />
          <Image src={b.src} alt={b.alt} width={600} height={400} sizes="(min-width:1024px) 25vw, 45vw" className="aspect-[3/2] w-full rounded-card object-cover" />
        </Reveal>
        <div>
          <Reveal>
            <SectionHeading title={c.title} text={c.text} />
          </Reveal>
          <ul className="mt-8 space-y-3.5">
            {c.items.map((it) => (
              <li key={it.lead} className="flex items-start gap-3 leading-7">
                <CircleCheck className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                <span>
                  <strong className="text-ink">{it.lead}</strong>
                  {it.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
