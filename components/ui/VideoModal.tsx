"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";

type Source = { kind: "youtube"; id: string; title: string } | { kind: "file"; src: string; poster?: string; title: string };

/** Accessible modal that plays a YouTube or self-hosted video. The trigger is whatever you pass as children. */
export function VideoModal({ source, children, className }: { source: Source; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} aria-haspopup="dialog">
        {children}
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && setOpen(false)}
        className="m-auto w-[min(92vw,64rem)] rounded-2xl bg-black p-0 backdrop:bg-ink/80 backdrop:backdrop-blur-sm open:animate-[rise_.4s_var(--ease-out-expo)]"
        aria-label={source.title}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute -top-12 start-0 flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          aria-label="סגירה"
        >
          <X className="size-5" />
        </button>
        <div className="aspect-video w-full overflow-hidden rounded-2xl">
          {open &&
            (source.kind === "youtube" ? (
              <iframe
                className="size-full"
                src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&rel=0`}
                title={source.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video className="size-full" src={source.src} poster={source.poster} controls autoPlay playsInline />
            ))}
        </div>
      </dialog>
    </>
  );
}

export function PlayIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}
