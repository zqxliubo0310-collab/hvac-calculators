"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { getGaMeasurementId } from "@/lib/ga";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function sendPageView(measurementId: string, pathname: string, search: string) {
  if (typeof window.gtag !== "function") return;
  const pagePath = search ? `${pathname}?${search}` : pathname;
  window.gtag("event", "page_view", {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
    send_to: measurementId,
  });
}

function GaRouteListener({
  measurementId,
  ready,
}: {
  measurementId: string;
  ready: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();

  useEffect(() => {
    if (!ready) return;
    sendPageView(measurementId, pathname, search);
  }, [measurementId, pathname, search, ready]);

  return null;
}

function GoogleAnalyticsTag({ measurementId }: { measurementId: string }) {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script
        id="ga4-gtag-init"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
      >
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${measurementId}', { send_page_view: false });
        `}
      </Script>
      <Suspense fallback={null}>
        <GaRouteListener measurementId={measurementId} ready={ready} />
      </Suspense>
    </>
  );
}

/**
 * Loads gtag.js only when a valid GA4 measurement ID is provided.
 * Initial and App Router client-side page views are sent from GaRouteListener
 * after the init script is ready (automatic config page views are disabled
 * to avoid duplicates).
 */
export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const id = getGaMeasurementId(measurementId);
  if (!id) return null;
  return <GoogleAnalyticsTag measurementId={id} />;
}
