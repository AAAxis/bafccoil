"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { site } from "@/content/site";
import { ctaLabel, mainNav, routes } from "@/content/nav";
import { cn } from "@/lib/utils";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ButtonLink } from "@/components/ui/Button";

function isActive(pathname: string, href?: string) {
  if (!href) return false;
  const p = decodeURIComponent(pathname).replace(/\/$/, "") || "/";
  return href === "/" ? p === "/" : p.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer when navigation happens (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={cn("sticky top-0 z-50 bg-white transition-shadow duration-300", stuck && "shadow-[0_8px_30px_-16px_rgba(16,32,58,.35)]")}>
      <div className={cn("container-site flex items-center justify-between transition-[height] duration-300", stuck ? "h-18" : "h-22 lg:h-28")}>
        <Link href={routes.home} className="flex shrink-0 items-center" aria-label={site.name}>
          <Image src={site.logo.src} alt={site.logo.alt} width={170} height={170} priority className={cn("w-auto transition-[height] duration-300", stuck ? "h-14" : "h-16 lg:h-24")} />
        </Link>

        <nav className="hidden lg:block" aria-label="ניווט ראשי">
          <ul className="flex items-center gap-7 text-[15px] font-semibold text-ink">
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.label} className="group relative">
                  <button type="button" className="flex items-center gap-1 py-2 transition hover:text-primary" aria-haspopup="true">
                    {item.label}
                    <ChevronDown className="size-4 transition group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
                  </button>
                  <ul className="invisible absolute end-0 top-full min-w-48 translate-y-2 rounded-xl border border-line bg-white p-2 opacity-0 shadow-card transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={cn("block rounded-lg px-4 py-2 text-sm transition hover:bg-mist hover:text-primary", isActive(pathname, c.href) && "text-primary")}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href!} target={item.href === routes.accounter ? "_blank" : undefined} rel={item.href === routes.accounter ? "noopener" : undefined} prefetch={item.href === routes.accounter ? false : undefined}
                    className={cn(
                      "relative py-2 transition hover:text-primary after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-right after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:content-[''] hover:after:scale-x-100",
                      isActive(pathname, item.href) && "text-primary after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <ButtonLink href={routes.contactForm} arrow>
            {ctaLabel}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <a href={`tel:${site.phone.tel}`} className="flex size-10 items-center justify-center rounded-full bg-mist text-primary" aria-label={`התקשרו: ${site.phone.display}`}>
            <Phone className="size-4" />
          </a>
          <button type="button" onClick={() => setOpen(true)} className="flex size-10 items-center justify-center rounded-full bg-primary text-white" aria-label="פתיחת תפריט" aria-expanded={open}>
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={cn("fixed inset-0 z-[60] overflow-hidden transition-[visibility] duration-300 lg:hidden", open ? "visible pointer-events-auto" : "invisible pointer-events-none")} aria-hidden={!open}>
        <div className={cn("absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-300", open ? "opacity-100" : "opacity-0")} onClick={() => setOpen(false)} />
        <div className={cn("absolute inset-y-0 end-0 flex w-[min(86vw,22rem)] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out-expo", open ? "translate-x-0" : "translate-x-full")} role="dialog" aria-modal="true" aria-label="תפריט">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Image src={site.logo.src} alt={site.logo.alt} width={56} height={56} className="h-14 w-auto" />
            <button type="button" onClick={() => setOpen(false)} className="flex size-10 items-center justify-center rounded-full bg-mist text-ink" aria-label="סגירת תפריט">
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="ניווט">
            <ul className="space-y-1 text-base font-semibold text-ink">
              {mainNav.map((item) =>
                item.children ? (
                  <li key={item.label} className="pt-2">
                    <p className="px-3 py-2 text-sm font-semibold text-muted">{item.label}</p>
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className={cn("block rounded-lg px-6 py-2.5 hover:bg-mist", isActive(pathname, c.href) && "text-primary")}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href!} target={item.href === routes.accounter ? "_blank" : undefined} rel={item.href === routes.accounter ? "noopener" : undefined} prefetch={item.href === routes.accounter ? false : undefined} className={cn("block rounded-lg px-3 py-2.5 hover:bg-mist", isActive(pathname, item.href) && "bg-mist text-primary")}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="space-y-4 border-t border-line px-5 py-5">
            <ButtonLink href={routes.contactForm} className="w-full" arrow>
              {ctaLabel}
            </ButtonLink>
            <a href={`tel:${site.phone.tel}`} className="flex items-center justify-center gap-2 text-sm font-semibold text-ink">
              <Phone className="size-4 text-primary" /> <span dir="ltr">{site.phone.display}</span>
            </a>
            <ul className="flex items-center justify-center gap-3">
              {site.socials.map((s) => (
                <li key={s.key}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={s.name} className="flex size-9 items-center justify-center rounded-full bg-mist text-ink transition hover:bg-primary hover:text-white">
                    <SocialIcon name={s.key} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
