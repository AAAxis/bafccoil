import Image from "next/image";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { routes } from "@/content/nav";
import { ButtonLink } from "@/components/ui/Button";
import { PlayIcon, VideoModal } from "@/components/ui/VideoModal";

export function Hero() {
  const h = home.hero;
  return (
    <section className="relative isolate min-h-[34rem] overflow-hidden bg-ink md:min-h-[38rem] lg:min-h-[42rem]">
      <Image src={h.background.src} alt={h.background.alt} fill priority sizes="100vw" className="object-cover object-[60%_20%]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-l from-ink/40 via-transparent to-ink/10" />
      <div className="container-site relative flex min-h-[34rem] items-center py-16 md:min-h-[38rem] lg:min-h-[42rem]">
        <div className="w-full max-w-xl rounded-2xl bg-primary/85 p-7 text-white shadow-lift backdrop-blur-md sm:p-10 md:me-0 md:ms-auto lg:max-w-2xl">
          <p className="rise mb-3 flex items-center gap-3 text-sm font-semibold text-white/90">
            <span className="h-0.5 w-8 rounded bg-white/80" aria-hidden />
            {h.kicker}
          </p>
          <h1 className="rise rise-1 text-white [font-size:clamp(2rem,1.3rem+3vw,3.4rem)]">{h.title}</h1>
          <p className="rise rise-2 mt-5 max-w-prose text-base text-white/90 sm:text-lg">{h.text}</p>
          <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-5">
            <ButtonLink href={routes.contactForm} variant="white" size="lg" arrow>
              {h.cta}
            </ButtonLink>
            <VideoModal source={{ kind: "youtube", id: site.videos.youtubeId, title: site.videos.youtubeTitle }} className="group flex items-center gap-3 font-semibold">
              <span className="flex size-14 items-center justify-center rounded-full bg-white text-primary shadow-lg transition group-hover:scale-105 motion-safe:[animation:pulse-ring_2.4s_ease-out_infinite]">
                <PlayIcon className="size-6 translate-x-px" />
              </span>
              <span className="underline decoration-white/60 underline-offset-4 transition group-hover:decoration-white">{h.play}</span>
            </VideoModal>
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse-ring{0%{box-shadow:0 0 0 0 rgba(255,255,255,.55)}70%{box-shadow:0 0 0 18px rgba(255,255,255,0)}100%{box-shadow:0 0 0 0 rgba(255,255,255,0)}}`}</style>
    </section>
  );
}
