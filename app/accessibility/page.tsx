import type { Metadata } from "next";
import { accessibilityPage } from "@/content/pages/accessibility";
import { routes } from "@/content/nav";
import { PageHero } from "@/components/layout/PageHero";
import { RichText } from "@/components/ui/RichText";

export const metadata: Metadata = {
  title: { absolute: accessibilityPage.seo.title },
  description: accessibilityPage.seo.description,
  alternates: { canonical: routes.accessibility },
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero title={accessibilityPage.title} crumbs={[{ name: accessibilityPage.title, path: routes.accessibility }]} />
      <section className="container-site section">
        <RichText blocks={accessibilityPage.blocks} className="mx-auto max-w-3xl" />
      </section>
    </>
  );
}
