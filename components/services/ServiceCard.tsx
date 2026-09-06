import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { Service } from "@/content/types";
import { routes } from "@/content/nav";

export function ServiceCard({ service, priority }: { service: Service; priority?: boolean }) {
  const href = routes.service(service.slug);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link href={href} className="relative block aspect-[570/406] overflow-hidden" aria-hidden tabIndex={-1}>
        <Image src={service.image.src} alt="" fill sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw" priority={priority} className="object-cover transition duration-700 ease-out-expo group-hover:scale-105" />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent opacity-0 transition group-hover:opacity-100" />
      </Link>
      <div className="relative flex flex-1 flex-col p-6 pt-0">
        <span className="-mt-8 mb-4 flex size-16 items-center justify-center rounded-xl bg-white shadow-card ring-1 ring-line">
          <Image src={service.icon.src} alt="" width={36} height={36} className="size-9 object-contain" />
        </span>
        <h3 className="text-xl">
          <Link href={href} className="transition after:absolute after:inset-0 hover:text-primary">
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[15px] text-muted">{service.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
          קרא עוד
          <ChevronLeft className="size-4 transition group-hover:-translate-x-1" aria-hidden />
        </span>
      </div>
    </article>
  );
}
