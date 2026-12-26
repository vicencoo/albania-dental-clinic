"use client";

import { useEffect } from "react";
import Script from "next/script";
import { googleAds, googleTagsEnabled, gtmId, trackConversion } from "@/lib/ads";
import { useConsent } from "@/lib/consent";

const DENIED = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
} as const;

const GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
} as const;

/** Defines window.gtag and sets Consent Mode v2 defaults to "denied" (runs once, before gtag.js / gtm.js). */
function ensureGtag() {
  if (typeof window === "undefined" || window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js expects the `arguments` object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", DENIED);
}

if (googleTagsEnabled) ensureGtag();

/**
 * Google Ads tag + Google Tag Manager (Analytics) with Consent Mode v2 ("basic" mode):
 * gtag.js / gtm.js are NOT downloaded until the visitor clicks "Accept", so nothing is sent to Google before that.
 * Also reports a "whatsapp" or "phone" conversion for any click on a wa.me or tel: link.
 */
export function GoogleAds() {
  const consent = useConsent();
  const accepted = consent === "accepted";

  useEffect(() => {
    if (!googleTagsEnabled || !consent) return;
    ensureGtag();
    window.gtag!("consent", "update", accepted ? GRANTED : DENIED);
    // GTM's standard bootstrap event, pushed once before gtm.js loads.
    if (accepted && gtmId && !window.dataLayer!.some((e) => (e as { event?: string })?.event === "gtm.js")) {
      window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
    }
  }, [consent, accepted]);

  // One delegated listener covers every WhatsApp and phone link on the site.
  useEffect(() => {
    if (!googleAds.id || !accepted) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="https://wa.me/"], a[href^="tel:"]');
      if (link) trackConversion(link.getAttribute("href")!.startsWith("tel:") ? "phone" : "whatsapp");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [accepted]);

  if (!accepted) return null;

  return (
    <>
      {googleAds.id && (
        <Script
          id="google-ads"
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAds.id}`}
          strategy="afterInteractive"
          onLoad={() => {
            window.gtag!("js", new Date());
            window.gtag!("config", googleAds.id);
          }}
        />
      )}
      {gtmId && (
        <Script
          id="google-tag-manager"
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
