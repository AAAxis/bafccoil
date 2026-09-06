import type { Metadata } from "next";
import { privacyPage } from "@/content/pages/privacy";
import { routes } from "@/content/nav";
import { PageHero } from "@/components/layout/PageHero";
import { RichText } from "@/components/ui/RichText";

export const metadata: Metadata = {
  title: { absolute: privacyPage.seo.title },
  description: privacyPage.seo.description,
  alternates: { canonical: routes.privacy },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title={privacyPage.title} crumbs={[{ name: privacyPage.title, path: routes.privacy }]} />
      <section className="container-site section">
        <RichText blocks={privacyPage.blocks} className="mx-auto max-w-3xl" />
      </section>
    </>
  );
}
