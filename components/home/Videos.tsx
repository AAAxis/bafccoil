"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";
import { PlayIcon } from "@/components/ui/VideoModal";

/** Click-to-load YouTube facade (no iframe cost until the visitor plays) plus the self-hosted intro clip. */
export function Videos() {
  const [play, setPlay] = useState(false);
  const id = site.videos.youtubeId;
  return (
    <section className="container-site section">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-video overflow-hidden rounded-card bg-ink shadow-card">
          {play ? (
            <iframe
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={site.videos.youtubeTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button type="button" onClick={() => setPlay(true)} className="group relative size-full" aria-label={`נגן וידאו: ${site.videos.youtubeTitle}`}>
              <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition group-hover:scale-105" />
              <span className="absolute inset-0 flex items-center justify-center bg-ink/25 transition group-hover:bg-ink/35">
                <span className="flex size-20 items-center justify-center rounded-full bg-primary text-white shadow-lg transition group-hover:scale-105">
                  <PlayIcon className="size-8 translate-x-0.5" />
                </span>
              </span>
            </button>
          )}
        </div>
        <div className="relative aspect-video overflow-hidden rounded-card bg-mist shadow-card ring-1 ring-line">
          <video className="size-full object-contain" src={site.videos.intro} poster={site.videos.introPoster} controls preload="metadata" playsInline controlsList="nodownload" aria-label="סרטון היכרות עם המשרד">
            הדפדפן שלך אינו תומך בניגון וידאו.
          </video>
        </div>
      </div>
    </section>
  );
}
