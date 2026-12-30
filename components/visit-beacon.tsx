'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Counts external arrivals (once per external entry) and aggregate public page
 * views for Top Pages. Sends only the referring host, campaign label, and clean
 * pathname; no cookies, IP addresses, or visitor IDs are stored.
 */
const ARRIVAL_KEY = 'cleardisk.arrival';
/** This tab's first arrival (referring host, campaign label, page), or null. */
export function storedArrival(): unknown {
  try {
    return JSON.parse(sessionStorage.getItem(ARRIVAL_KEY) || 'null');
  } catch {
    return null;
  }
}
export function VisitBeacon() {
  const pathname = usePathname();
  const initialSent = useRef(false);

  useEffect(() => {
    if (!pathname) return;
    let host = '';
    try {
      host = new URL(document.referrer).hostname;
    } catch {
      /* No referrer: typed address or bookmark. */
    }
    const isInitial = !initialSent.current;
    initialSent.current = true;
    const arrival = isInitial && host !== location.hostname;
    const query = new URLSearchParams(location.search);
    const source = arrival
      ? query.get('utm_source') || query.get('source')
      : null;
    // Kept for this tab only, so a later checkout can carry its source label.
    // First arrival wins: a return from Stripe or a typed address must not replace it.
    if (arrival)
      try {
        if (!sessionStorage.getItem(ARRIVAL_KEY))
          sessionStorage.setItem(
            ARRIVAL_KEY,
            JSON.stringify({ host, source, path: pathname }),
          );
      } catch {
        /* Storage blocked: the sale shows as "Not recorded". */
      }
    navigator.sendBeacon?.(
      '/api/visit',
      JSON.stringify({
        host: arrival ? host : '',
        source,
        path: pathname,
        arrival,
      }),
    );
  }, [pathname]);

  return null;
}
