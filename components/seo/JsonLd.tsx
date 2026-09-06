import { site } from "@/content/site";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "AccountingService",
        "@id": `${site.url}/#organization`,
        name: site.legalName,
        alternateName: site.name,
        description: site.description,
        url: site.url,
        logo: `${site.url}${site.logo.src}`,
        image: `${site.url}/images/M_Y08421-scaled-1.jpg`,
        telephone: site.phone.tel,
        email: site.email,
        faxNumber: site.fax,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${site.address.street}, ${site.address.floor}`,
          addressLocality: site.address.city,
          addressCountry: "IL",
        },
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "10:00", closes: "18:00" },
          { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "10:00", closes: "14:00" },
        ],
        sameAs: site.socials.map((s) => s.href),
        areaServed: "IL",
        inLanguage: "he-IL",
      }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "ראשי", path: "/" }, ...items].map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: `${site.url}${encodeURI(it.path)}`,
        })),
      }}
    />
  );
}

export function PersonJsonLd({ name, role, path, image }: { name: string; role: string; path: string; image: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Person",
        name,
        jobTitle: role,
        url: `${site.url}${encodeURI(path)}`,
        image: `${site.url}${image}`,
        worksFor: { "@id": `${site.url}/#organization` },
      }}
    />
  );
}

export function ServiceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url: `${site.url}${encodeURI(path)}`,
        serviceType: name,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: "IL",
      }}
    />
  );
}
