import { pageMeta } from '../../lib/seo';
import Prose from '../../components/Prose';
import Link from 'next/link';
import { site } from '../../lib/data';
import { affiliatePrograms } from '../../lib/affiliates';
export const metadata = pageMeta({ title: 'Disclosures', description: `How ${site.name} handles sponsorships, affiliate links and independence.`, path: '/disclosures/' });
export default function Page() {
  const programs = affiliatePrograms();
  return (<Prose title="Disclosures" updated="December 12, 2026">
    <h2>Not affiliated</h2>
    <p><b>Not affiliated with or endorsed by the listed companies; trademarks belong to their owners.</b> {site.name} is an independent site. We mention product names only to describe what each tool is and what it works with.</p>
    <h2 id="sponsorships">Sponsorships</h2>
    <ul>
      <li>Sponsors can pay for a sponsored setup guide or a featured listing. See <Link href="/sponsor/">Sponsor {site.name}</Link> for what each one includes.</li>
      <li>Every paid item is labeled <b>Sponsored</b>. On a sponsored guide the label sits above the headline, and it also shows on the guide's card in our lists and in the machine-readable files for AI tools (llms.txt and directory.json). Featured listings get the same label. Links to the sponsor inside paid items are marked <code>rel=&quot;sponsored&quot;</code> so search engines know they're paid.</li>
      <li>Paid items sit next to our regular guides and listings, and are always labeled.</li>
      <li>Payment is up front, by PayPal invoice from PluginStackAI. A sponsored guide is written from the official docs and stays up for at least 12 months. After that we only take it down if the product shuts down or changes a lot.</li>
      <li>We keep editorial control. We write the content, and sponsors can point out factual mistakes. We only take tools relevant to our readers, sponsorship doesn't affect which tools we pick or what we say about them, and sponsors don't get to edit our regular directory pages. We may decline a sponsorship.</li>
      <li>Sponsored posts on X will use X's paid-partnership label and say “Sponsored” or “#ad”.</li>
    </ul>
    <h2 id="affiliate-links">Affiliate links</h2>
    <p>Some links on {site.name} are affiliate links. If you sign up for or buy a product through one, we may earn a commission, at no extra cost to you.</p>
    <ul>
      <li>Every affiliate link is labeled <b>“(affiliate link)”</b>, right next to the link. We use that same label everywhere on the site.</li>
      <li>We also mark affiliate links as paid links in the page code, so search engines know they're paid.</li>
      <li>Clicking an affiliate link may set a cookie from the company's own site so they can credit us for the referral. See their privacy policy for how they handle it.</li>
    </ul>
    <p>If a link isn't labeled “(affiliate link)”, it isn't an affiliate link.</p>
    {programs.length > 0 && <>
      <h3 id="affiliate-programs">Affiliate programs we're in</h3>
      <p>We currently have affiliate links for these companies, on these pages only:</p>
      <ul>{programs.map(a => <li key={a.slug}><b>{a.program}</b>: {a.pages.map((page, i) => <span key={page.href}>{i > 0 ? '; ' : null}on the <Link href={page.href}>{page.label}</Link></span>)}</li>)}</ul>
      <p>We list every program here and update this list when it changes.</p>
    </>}
    <h2 id="editorial-independence">Listings and guides are not paid placements</h2>
    <ul>
      <li>Our regular listings and guides are not paid placements. We don't accept payment to be listed or to rank higher in the directory. Anything paid is always labeled Sponsored.</li>
      <li>An affiliate program doesn't change what we say about a tool. We write each page from the tool's official docs, whether or not we have an affiliate link for it.</li>
      <li>Being a sponsor or having an affiliate program doesn't buy a better review. Sponsors and affiliate partners don't get to review or edit our directory pages.</li>
    </ul>
    <h2 id="our-products">Our own products</h2>
    <p>We sell our own prompt and rules packs on the <Link href="/packs/">packs page</Link>. They're our own products, not a sponsored placement or affiliate link, and they don't change what we say about any tool.</p>
    <h2>How we check pages</h2>
    <p>Directory pages are checked against official docs. Tools change often, so if something is out of date, tell us at <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
  </Prose>);
}
