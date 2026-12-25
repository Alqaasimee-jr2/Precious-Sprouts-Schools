import React from "react";
import Script from "next/script";

const GA_ID_PATTERN = /^[A-Z0-9-]+$/i;
const PIXEL_ID_PATTERN = /^\d+$/;

export default function AnalyticsScripts() {
  const rawGaId = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
  const rawPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";

  const gaId = GA_ID_PATTERN.test(rawGaId) ? rawGaId : "";
  const pixelId = PIXEL_ID_PATTERN.test(rawPixelId) ? rawPixelId : "";

  if (!gaId && !pixelId) {
    return null;
  }

  return (
    <>
      {gaId ? (
        <>
          <Script
            id="ga4-script"
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}', { anonymize_ip: true });`}
          </Script>
        </>
      ) : null}

      {pixelId ? (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${pixelId}');
fbq('track', 'PageView');`}
        </Script>
      ) : null}
    </>
  );
}
