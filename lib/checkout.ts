import { verifiedPurchase, type AdsPurchase } from './ads-purchase.ts';
import { arrivalFromMetadata, cleanAttribution } from './attribution.ts';
import { classify, normalizePagePath } from './download-metrics.ts';
export type CheckoutEnvironment = {
  STRIPE_SECRET_KEY?: string;
  STRIPE_PRICE_ID?: string;
  /** Present → Stripe's embedded form on /buy-now; absent → hosted redirect. */
  STRIPE_PUBLISHABLE_KEY?: string;
  SITE_ORIGIN?: string;
};
// Every session this site creates carries this marker so other integrations
// sharing the Stripe account (and our own session lookups) can tell it apart.
export const PRODUCT = 'cleardisk';
export const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const unavailable = () =>
  json(
    { error: 'Checkout is not available right now. Please try again later.' },
    503,
  );
function configuredOrigin(env: CheckoutEnvironment) {
  try {
    const url = new URL(env.SITE_ORIGIN || '');
    return url.protocol === 'https:' ||
      (url.protocol === 'http:' && url.hostname === 'localhost')
      ? url.origin
      : null;
  } catch {
    return null;
  }
}
// Test and live keys are both accepted; every Stripe object is then checked
// against the key's mode so a test session can never pass as a live purchase.
export function keyMode(key: string): 'live' | 'test' | null {
  if (/^(sk|rk)_live_/.test(key)) return 'live';
  if (/^(sk|rk)_test_/.test(key)) return 'test';
  return null;
}
// Secrets are pasted by hand; tolerate stray whitespace around them.
export const secret = (value: string | undefined) => (value || '').trim();
const stripeHeaders = (key: string) => ({
  Authorization: `Bearer ${key}`,
  'Stripe-Version': '2024-06-20',
});
export async function startCheckout(
  request: Request,
  env: CheckoutEnvironment,
  requestFetch: typeof fetch = fetch,
): Promise<Response> {
  const origin = configuredOrigin(env);
  const key = secret(env.STRIPE_SECRET_KEY);
  const price = secret(env.STRIPE_PRICE_ID);
  const mode = keyMode(key);
  if (!origin || !mode || !/^price_[A-Za-z0-9]+$/.test(price)) {
    // Read with `wrangler tail`; key prefixes and price ids are not secrets.
    console.warn('checkout unavailable', {
      origin: Boolean(origin),
      key: key.slice(0, 7) || 'unset',
      price: price.slice(0, 6) || 'unset',
      priceLength: price.length,
    });
    return unavailable();
  }
  if (request.headers.get('origin') !== origin)
    return json({ error: 'Request origin not allowed.' }, 403);
  // Embedded Checkout needs a publishable key of the same mode as the secret.
  const publishable = secret(env.STRIPE_PUBLISHABLE_KEY);
  const embedded = publishable.startsWith(`pk_${mode}_`);
  const thanks = origin + '/thanks?session_id={CHECKOUT_SESSION_ID}';
  const form = new URLSearchParams({
    mode: 'payment',
    'line_items[0][price]': price,
    'line_items[0][quantity]': '1',
    // The seller is an Indian company: international card payments must carry
    // the buyer's name, billing address and a description of what was sold.
    billing_address_collection: 'required',
    customer_creation: 'always',
    'payment_intent_data[description]': 'ClearDisk 1.0 license',
    'payment_intent_data[statement_descriptor_suffix]': 'CLEARDISK',
    'payment_intent_data[metadata][product]': PRODUCT,
    'metadata[product]': PRODUCT,
    ...(embedded
      ? { ui_mode: 'embedded', return_url: thanks }
      : { success_url: thanks, cancel_url: origin + '/buy-now?canceled=1' }),
  });
  // Ad click ids and campaign labels ride along so a sale can be matched to
  // its ad later (offline conversion import); nothing is sent to Google here.
  const body = await request.json().catch(() => null);
  const adsConsent =
    (body as { adsConsent?: unknown } | null)?.adsConsent === 'granted';
  form.set('metadata[ads_consent]', adsConsent ? 'granted' : 'denied');
  const attribution = cleanAttribution(
    (body as { attribution?: unknown } | null)?.attribution,
  );
  for (const [key, value] of Object.entries(attribution)) {
    if (['gclid', 'gbraid', 'wbraid'].includes(key) && !adsConsent) continue;
    form.set(`metadata[${key}]`, value);
    form.set(`payment_intent_data[metadata][${key}]`, value);
  }
  // Where this tab first arrived from, reduced to the same fixed labels the
  // visit counter uses, so the owner dashboard can show a source per sale.
  const arrival = (body as { arrival?: unknown } | null)?.arrival as
    | { host?: unknown; source?: unknown; path?: unknown }
    | null
    | undefined;
  if (arrival && typeof arrival === 'object') {
    const host =
      typeof arrival.host === 'string' &&
      /^[a-z0-9.-]{1,100}$/i.test(arrival.host)
        ? arrival.host.toLowerCase()
        : '';
    const label = classify(
      typeof arrival.source === 'string' ? arrival.source : null,
      host,
    );
    form.set('metadata[arrival_source]', label);
    if (label === 'Other referral') form.set('metadata[arrival_host]', host);
    const page = normalizePagePath(arrival.path);
    if (page) form.set('metadata[arrival_page]', page);
  }
  try {
    const response = await requestFetch(
      'https://api.stripe.com/v1/checkout/sessions',
      {
        method: 'POST',
        headers: {
          ...stripeHeaders(key),
          'Content-Type': 'application/x-www-form-urlencoded',
          'Idempotency-Key': crypto.randomUUID(),
        },
        body: form,
        signal: AbortSignal.timeout(12000),
      },
    );
    if (!response.ok)
      return json(
        { error: 'Stripe could not open checkout. Please try again.' },
        502,
      );
    const session = (await response.json()) as {
      url?: string | null;
      client_secret?: string | null;
      livemode?: boolean;
    };
    if (session.livemode !== (mode === 'live'))
      return json({ error: 'Checkout could not be verified.' }, 502);
    if (embedded) {
      if (!session.client_secret?.startsWith(`cs_${mode}_`))
        return json({ error: 'Checkout could not be verified.' }, 502);
      return json({
        clientSecret: session.client_secret,
        publishableKey: publishable,
        mode,
      });
    }
    if (!session.url)
      return json({ error: 'Checkout could not be verified.' }, 502);
    const url = new URL(session.url);
    if (url.origin !== 'https://checkout.stripe.com')
      return json({ error: 'Unexpected checkout destination.' }, 502);
    return json({ url: session.url, mode });
  } catch {
    return json({ error: 'Could not reach Stripe. Please try again.' }, 502);
  }
}
// Shared by the license-issuing routes: fetches a session from Stripe and
// returns it only once it is confirmed to belong to this product and to the
// key's mode. Any ambiguity (malformed id, wrong mode, wrong product, Stripe
// error) collapses to `null` so callers fail closed instead of guessing.
export async function retrieveSession(
  sessionId: string,
  env: CheckoutEnvironment,
  requestFetch: typeof fetch = fetch,
): Promise<{
  id: string;
  paid: boolean;
  email: string | null;
  paymentIntent: string | null;
  purchase: AdsPurchase | null;
  source: string | null;
  landing: string | null;
} | null> {
  const key = secret(env.STRIPE_SECRET_KEY);
  const mode = keyMode(key);
  if (!mode || !new RegExp(`^cs_${mode}_[A-Za-z0-9_]{1,200}$`).test(sessionId))
    return null;
  try {
    const response = await requestFetch(
      'https://api.stripe.com/v1/checkout/sessions/' +
        encodeURIComponent(sessionId),
      {
        headers: stripeHeaders(key),
        signal: AbortSignal.timeout(12000),
      },
    );
    if (!response.ok) return null;
    const s = (await response.json()) as {
      livemode?: boolean;
      payment_status?: string;
      payment_intent?: string;
      metadata?: { product?: string };
      customer_details?: { email?: string | null };
    };
    if (s.livemode !== (mode === 'live') || s.metadata?.product !== PRODUCT)
      return null;
    return {
      purchase: await verifiedPurchase(s as Record<string, unknown>),
      ...arrivalFromMetadata(s.metadata),
      id: sessionId,
      paid: s.payment_status === 'paid',
      email: s.customer_details?.email ?? null,
      paymentIntent:
        typeof s.payment_intent === 'string' ? s.payment_intent : null,
    };
  } catch {
    return null;
  }
}
