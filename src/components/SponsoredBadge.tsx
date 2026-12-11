import Link from 'next/link';

/**
 * Reusable "Sponsored" label for paid placements (sponsored guides, featured listings, guide mentions).
 * NOT applied anywhere yet. Use it next to the title of any paid item, and make every outbound link in a paid
 * item use SPONSORED_REL (marks it as a paid link for search engines, as promised on /sponsor/ and /disclosures/).
 *
 *   <SponsoredBadge />                      // small pill: "Sponsored"
 *   <SponsoredBadge sponsor="Acme" />       // "Sponsored · Acme"
 *   <SponsoredBadge note />                 // adds a one-line explainer with a link to the disclosures
 *   <a href={url} rel={SPONSORED_REL} target="_blank">…</a>
 */
export const SPONSORED_REL = 'sponsored nofollow noopener';

export default function SponsoredBadge({ sponsor, note = false }: { sponsor?: string; note?: boolean }) {
  return (<span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 align-middle">
    <span className="inline-block rounded-full border border-coral-dark/40 bg-coral/15 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-navy dark:border-coral/50 dark:bg-coral/10 dark:text-coral">
      Sponsored{sponsor ? <span className="normal-case tracking-normal font-medium"> · {sponsor}</span> : null}
    </span>
    {note && <span className="text-xs text-slate-600 dark:text-slate-400">Paid placement. We keep editorial control. <Link href="/disclosures/#sponsorships" className="link">How sponsorship works</Link></span>}
  </span>);
}
