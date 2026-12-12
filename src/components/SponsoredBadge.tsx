import Link from 'next/link';

/**
 * "Sponsored" label for paid placements (sponsored guides and featured listings).
 * Used above the headline of a sponsored guide, on its cards in the guides lists and related-guide boxes, and on featured listings.
 * Every outbound link in a paid item must use SPONSORED_REL (marks it as a paid link for search engines, as promised on /sponsor/ and /disclosures/).
 *
 *   <SponsoredBadge />                      // small pill: "Sponsored"
 *   <SponsoredBadge sponsor="Acme" />       // "Sponsored · Acme"
 *   <SponsoredBadge note />                 // adds a one-line explainer with a link to the disclosures
 *   <a href={url} rel={SPONSORED_REL} target="_blank">…</a>
 */
export const SPONSORED_REL = 'sponsored nofollow noopener';

export default function SponsoredBadge({ sponsor, note = false, label = 'Sponsored' }: { sponsor?: string; note?: boolean; label?: string }) {
  return (<span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 align-middle">
    <span className="inline-block rounded-full border border-coral-dark/40 bg-coral/15 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-navy dark:border-coral/50 dark:bg-coral/10 dark:text-coral">
      {label}{sponsor ? <span className="normal-case tracking-normal font-medium"> · {sponsor}</span> : null}
    </span>
    {note && <span className="text-xs text-slate-600 dark:text-slate-400">Paid placement. We keep editorial control. <Link href="/disclosures/#sponsorships" className="link">How sponsorship works</Link></span>}
  </span>);
}
