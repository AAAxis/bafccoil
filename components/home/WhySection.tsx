import Image from "next/image";
import { ChartColumn, Hourglass, Newspaper, Presentation } from "lucide-react";
import { home, type WhyIcon } from "@/content/home";
import { cn } from "@/lib/utils";
import { Counter } from "@/components/ui/Counter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<WhyIcon, typeof Hourglass> = { hourglass: Hourglass, presentation: Presentation, chart: ChartColumn, newspaper: Newspaper };

export function WhySection() {
  const w = home.why;
  return (
    <section className="relative overflow-hidden">
      <Image src={w.background.src} alt="" aria-hidden width={w.background.width} height={w.background.height} className="pointer-events-none absolute bottom-0 start-0 hidden w-72 opacity-60 lg:block" />
      <div className="container-site section relative grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading title={w.title} text={w.text} />
          </Reveal>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {w.items.map((it) => {
              const Icon = icons[it.icon];
              return (
                <li key={it.title} className="flex gap-4">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-lift">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg">{it.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-7 text-muted">{it.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col">
          <Reveal from="up" delay={0.15}>
            <Image src={w.image.src} alt={w.image.alt} width={w.image.width} height={w.image.height} sizes="(min-width:1024px) 45vw, 100vw" className="w-full" />
          </Reveal>
          <ul className="mt-6 grid grid-cols-2 overflow-hidden rounded-card shadow-card ring-1 ring-line">
            {w.counters.map((c) => (
              <li key={c.label} className={cn("flex flex-col items-center justify-center gap-1 px-4 py-8 text-center", c.tone === "primary" ? "bg-primary text-white" : "bg-white text-ink")}>
                <span className="text-4xl font-extrabold md:text-5xl">
                  <Counter value={c.value} prefix={c.prefix} />
                </span>
                <span className={cn("text-sm font-semibold", c.tone === "primary" ? "text-white/85" : "text-muted")}>{c.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
