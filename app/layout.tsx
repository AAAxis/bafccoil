import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { site } from "@/content/site";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Bafc-Boiarin Amsalem Finnacne Consulting${site.titleSuffix}`,
    template: `%s${site.titleSuffix}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: site.url,
  },
  verification: { google: site.thirdParty.googleSiteVerification },
  alternates: { canonical: "/" },
  icons: { icon: "/images/cropped-fbcpa-faicon.png", apple: "/images/cropped-fbcpa-faicon.png" },
};

const [primaryTag, ...otherTags] = site.thirdParty.googleTagIds;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${openSans.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          דלג לתוכן
        </a>
        <TopBar />
        <Header />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWidgets />
        <OrganizationJsonLd />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${primaryTag}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('set','linker',{domains:['bafc.co.il']});${[primaryTag, ...otherTags].map((id) => `gtag('config','${id}');`).join("")}`}
        </Script>
      </body>
    </html>
  );
}
