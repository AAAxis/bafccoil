"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { testimonials, testimonialsSection } from "@/content/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "center", direction: "rtl" }, [Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })]);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);

  return (
    <section className="relative overflow-hidden bg-mist">
      <Image src="/images/shape8.png" alt="" aria-hidden width={476} height={498} className="pointer-events-none absolute -top-10 start-0 hidden w-64 opacity-60 xl:block" />
      <Image src="/images/shape7.png" alt="" aria-hidden width={345} height={224} className="pointer-events-none absolute bottom-0 end-0 hidden w-56 opacity-60 xl:block" />
      <div className="container-site section relative">
        <SectionHeading kicker={testimonialsSection.kicker} title={testimonialsSection.title} text={testimonialsSection.text} align="center" />

        <div className="mt-12 overflow-hidden" ref={ref} dir="rtl">
          <ul className="-ms-6 flex touch-pan-y">
            {testimonials.map((t, i) => (
              <li key={t.title} className="min-w-0 shrink-0 basis-full ps-6 md:basis-1/2" aria-roledescription="slide" aria-label={`${i + 1} מתוך ${testimonials.length}`}>
                <figure className={cn("flex h-full flex-col rounded-card bg-white p-8 shadow-card ring-1 ring-line transition duration-500", selected === i ? "opacity-100" : "md:opacity-70")}>
                  <Quote className="size-9 text-primary/30" aria-hidden />
                  <blockquote className="mt-4 flex-1 leading-8">{t.text}</blockquote>
                  <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-5">
                    <div>
                      <div className="font-bold text-ink">{t.title}</div>
                      <div className="text-sm text-muted" dir="auto">
                        {t.company}
                      </div>
                    </div>
                    <div className="flex gap-0.5 text-accent" role="img" aria-label={`${t.rating} מתוך 5 כוכבים`}>
                      {Array.from({ length: 5 }, (_, s) => (
                        <Star key={s} className={cn("size-4", s < t.rating ? "fill-current" : "opacity-30")} aria-hidden />
                      ))}
                    </div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button type="button" onClick={prev} className="flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-card ring-1 ring-line transition hover:bg-primary hover:text-white" aria-label="ההמלצה הקודמת">
            <ChevronRight className="size-5" />
          </button>
          <ul className="flex gap-2">
            {testimonials.map((t, i) => (
              <li key={t.title}>
                <button type="button" onClick={() => api?.scrollTo(i)} className="flex h-6 min-w-6 items-center justify-center" aria-label={`המלצה ${i + 1}`} aria-current={selected === i}>
                  <span className={cn("block h-2.5 rounded-full transition-all", selected === i ? "w-7 bg-primary" : "w-2.5 bg-sky/60")} />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={next} className="flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-card ring-1 ring-line transition hover:bg-primary hover:text-white" aria-label="ההמלצה הבאה">
            <ChevronLeft className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
