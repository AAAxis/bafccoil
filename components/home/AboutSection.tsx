import Image from "next/image";
import { CircleCheck, Phone } from "lucide-react";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { PlayIcon, VideoModal } from "@/components/ui/VideoModal";

export function AboutSection() {
  const a = home.about;
  return (
    <section className="container-site section">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Photo + video card */}
        <Reveal from="start" className="relative">
          <div className="relative overflow-hidden rounded-card">
            <Image src={a.photo.src} alt={a.photo.alt} width={1200} height={800} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="relative -mt-16 me-6 ms-auto max-w-sm rounded-card bg-white p-4 shadow-lift ring-1 ring-line sm:-mt-24 sm:me-10">
            <Image src={a.video.shape.src} alt="" aria-hidden width={a.video.shape.width} height={a.video.shape.height} className="absolute -top-8 -end-6 w-24 opacity-90" />
            <VideoModal source={{ kind: "file", src: site.videos.intro, poster: a.video.poster.src, title: site.videos.youtubeTitle }} className="group relative block w-full overflow-hidden rounded-lg">
              <Image src={a.video.poster.src} alt={a.video.poster.alt} width={640} height={428} sizes="380px" className="aspect-[3/2] w-full object-cover transition group-hover:scale-105" />
              <span className="absolute inset-0 flex items-center justify-center bg-ink/20 transition group-hover:bg-ink/30">
                <span className="flex size-16 items-center justify-center rounded-full bg-primary text-white shadow-lg transition group-hover:scale-105">
                  <PlayIcon className="size-7 translate-x-px" />
                </span>
              </span>
            </VideoModal>
            <div className="mt-4 flex flex-col items-center gap-1 text-center">
              <span className="text-sm text-muted">{a.video.callLabel}</span>
              <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-2 text-lg font-bold text-primary" dir="ltr">
                <Phone className="size-4" /> {a.video.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal from="end">
          <h3 className="title-bar text-3xl">{a.title}</h3>
          <p className="mt-6 leading-8">{a.text}</p>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {a.checks.map((c) => (
              <li key={c} className="flex items-start gap-2.5 font-semibold text-ink">
                <CircleCheck className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-8">{a.closing}</p>
          <div className="mt-8 flex items-center gap-4">
            <Image src={a.author.avatar.src} alt={a.author.avatar.alt} width={64} height={64} className="size-16 rounded-full object-cover ring-4 ring-mist" />
            <div>
              <h4 className="text-lg">{a.author.name}</h4>
              <span className="text-sm text-muted">{a.author.role}</span>
            </div>
            <Image src={a.author.signature.src} alt="" aria-hidden width={a.author.signature.width} height={a.author.signature.height} className="ms-auto h-12 w-auto opacity-80" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
