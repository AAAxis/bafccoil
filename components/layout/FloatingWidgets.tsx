import Script from "next/script";
import { site } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/SocialIcon";

/** WhatsApp button + third-party chat and accessibility widgets (loaded after the page is idle). */
export function FloatingWidgets() {
  return (
    <>
      <a
        href={site.whatsapp.url}
        target="_blank"
        rel="noopener"
        aria-label="שיחה בוואטסאפ"
        className="fixed bottom-4 left-4 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,.7)] transition hover:scale-105 hover:shadow-[0_14px_34px_-8px_rgba(37,211,102,.8)] motion-safe:animate-[rise_.6s_var(--ease-out-expo)_1s_both]"
      >
        <WhatsAppIcon />
      </a>

      <Script id="continually-settings" strategy="lazyOnload">
        {`window.continuallySettings={appID:"${site.thirdParty.continuallyAppId}"};`}
      </Script>
      <Script src="https://cdn-app.continual.ly/js/embed/continually-embed.latest.min.js" strategy="lazyOnload" />
      <Script src={site.thirdParty.enableAccessibilitySrc} strategy="lazyOnload" />
    </>
  );
}
