/**
 * Listing URLs for the Gumroad storefront.
 *
 * Gumroad permalinks are unique per seller, not across the marketplace, so
 * `https://gumroad.com/l/ai-workflow-vault` (no subdomain) resolves to whichever
 * seller claimed that permalink — on 2026-12-10 it landed on a different seller's
 * $29 product, not the CalcPulse vault. Every CalcPulse listing lives on
 * `calcpulse.gumroad.com`, so a bare marketplace URL that arrives through the build
 * environment (or a copied snippet) is rewritten to the seller subdomain before it
 * becomes a link. A URL pointing at some other seller's subdomain is left alone
 * rather than silently redirected.
 */

export const GUMROAD_SELLER_HOST = 'calcpulse.gumroad.com';

const BARE_HOSTS = new Set(['gumroad.com', 'www.gumroad.com']);

/** Rewrite a bare `gumroad.com/l/...` URL onto the seller's subdomain; keep anything else as given. */
export function gumroadListingUrl(raw: string | undefined | null): string {
  const url = (raw ?? '').trim();
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (!BARE_HOSTS.has(parsed.hostname.toLowerCase())) return url;
    parsed.protocol = 'https:';
    parsed.hostname = GUMROAD_SELLER_HOST;
    return parsed.toString();
  } catch {
    // Not a parseable absolute URL (for example a relative path): hand it back so the
    // caller does not lose it, and the deployment guard catches a dead link.
    return url;
  }
}
