import { ConsentManager } from "@/components/analytics/consent-manager";
import { AttributionTracker, LiveChat, MetaPixel } from "@/components/analytics/site-scripts";
import { FloatingWhatsApp, MobileContactBar } from "@/components/layout/contact-widgets";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
import { getContact } from "@/lib/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const contact = await getContact();
  const chat = siteConfig.liveChat;
  const chatEnabled = Boolean(chat.provider && chat.id);
  const gtmId = siteConfig.tracking.gtmId;

  return (
    <>
      {gtmId ? (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
      ) : null}
      {/* Bottom padding keeps the mobile contact bar from covering content or form buttons. */}
      <div className="pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </div>
      <MobileContactBar contact={contact} />
      <FloatingWhatsApp number={contact.whatsapp} leftSide={chatEnabled} />
      <ConsentManager showFunctional={chatEnabled} />
      <AttributionTracker />
      {siteConfig.tracking.metaPixelId ? <MetaPixel pixelId={siteConfig.tracking.metaPixelId} /> : null}
      {chatEnabled ? <LiveChat provider={chat.provider as "crisp" | "tawk" | "hubspot"} id={chat.id} /> : null}
    </>
  );
}
