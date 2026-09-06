import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

type Crumb = { name: string; path: string };

/** Inner-page title band with breadcrumb, replacing the theme's banner. */
export function PageHero({ title, crumbs, kicker }: { title: string; crumbs: Crumb[]; kicker?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(30,115,190,.65),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(127,164,216,.35),transparent_50%)]" />
      <div aria-hidden className="absolute -bottom-24 -start-20 size-72 rotate-45 rounded-[2.5rem] border-[18px] border-white/5" />
      <div aria-hidden className="absolute -top-20 -end-16 size-64 rotate-45 rounded-[2.5rem] bg-white/5" />
      <div className="container-site relative flex min-h-56 flex-col justify-center py-12 md:min-h-64">
        {kicker && <p className="mb-2 text-sm font-semibold text-sky">{kicker}</p>}
        <h1 className="rise text-white">{title}</h1>
        <nav aria-label="פירורי לחם" className="rise rise-1 mt-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/75">
            <li>
              <Link href="/" className="hover:text-white">
                ראשי
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                <ChevronLeft className="size-3.5" aria-hidden />
                {i === crumbs.length - 1 ? (
                  <span className="text-white" aria-current="page">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="hover:text-white">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <BreadcrumbJsonLd items={crumbs} />
    </section>
  );
}
