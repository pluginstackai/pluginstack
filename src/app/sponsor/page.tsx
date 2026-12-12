import { pageMeta } from '../../lib/seo';
import Link from 'next/link';
import { site } from '../../lib/data';
export const metadata = pageMeta({
  title: 'Sponsor PluginStack',
  description: `Get your AI tool or MCP server in front of developers who are setting it up: a sponsored setup guide ($250 one time) or a featured listing ($75 a month) on ${site.name}, always labeled Sponsored.`,
  path: '/sponsor/',
});
const mail = `mailto:${site.contactEmail}?subject=${encodeURIComponent('Sponsoring PluginStackAI')}`;
export default function Page() {
  const h2 = 'text-xl font-semibold text-navy dark:text-white mt-10 mb-2';
  const muted = 'text-slate-600 dark:text-slate-400';
  const price = 'text-2xl font-bold text-navy dark:text-white mt-1';
  return (<div className="max-w-3xl mx-auto py-12 text-slate-700 dark:text-slate-300 leading-relaxed">
    <h1 className="text-4xl font-bold text-navy dark:text-white">Sponsor {site.name}</h1>
    <p className="mt-4">{site.name} is a free, hand-checked directory of AI plugins, MCP servers and agent tools, with step-by-step setup guides written from the official docs. If you make an AI tool or an MCP server, this is how you can get it in front of people who are setting things up.</p>

    <h2 className={h2}>Who reads it</h2>
    <p>Developers and builders setting up AI coding tools such as Claude Code, Cursor, Codex and VS Code, and adding MCP servers to them. Our guides are written for people who are looking up how to set up one specific tool, so a sponsor reaches readers who are about to install or choose something.</p>

    <h2 className={h2}>Ways to sponsor</h2>
    <div className="grid sm:grid-cols-3 gap-4 mt-3">
      <div className="card"><h3 className="font-semibold text-navy dark:text-white">Sponsored setup guide</h3><p className={price}>$250 <span className={`text-sm font-normal ${muted}`}>one time</span></p>
        <p className={`text-sm mt-2 ${muted}`}>A step-by-step guide for your tool, written from your official docs in the same format as our other guides. It's marked Sponsored and the links to you are tagged as paid. It stays up for at least 12 months, and after that we only take it down if your product shuts down or changes a lot.</p></div>
      <div className="card"><h3 className="font-semibold text-navy dark:text-white">Featured listing</h3><p className={price}>$75 <span className={`text-sm font-normal ${muted}`}>a month</span></p>
        <p className={`text-sm mt-2 ${muted}`}>A featured spot for your tool in the directory on our home page, labeled Sponsored, with a link to your site. It's month to month, so there's no long commitment.</p></div>
      <div className="card"><h3 className="font-semibold text-navy dark:text-white">Guide + listing bundle</h3><p className={price}>$350 <span className={`text-sm font-normal ${muted}`}>to start</span></p>
        <p className={`text-sm mt-2 ${muted}`}>The sponsored guide plus 3 months of the featured listing. After the 3 months the listing continues at $75 a month, month to month, if you want to keep it.</p></div>
    </div>

    <h2 className={h2}>How it works</h2>
    <ul className="list-disc pl-5 space-y-1">
      <li>You email us your tool, a link to its docs and what you'd like to do.</li>
      <li>Payment is up front, by PayPal invoice from PluginStackAI. A short terms note comes with the invoice.</li>
      <li>We write the guide or set up the listing from your official docs. You can see it and point out anything that's factually wrong.</li>
      <li>After 30 days we email you the page views for your guide or listing.</li>
    </ul>

    <h2 className={h2}>How sponsored content is labeled</h2>
    <ul className="list-disc pl-5 space-y-1">
      <li>Every paid item carries a visible <b>Sponsored</b> label. On a guide it sits above the headline, and it also shows on the guide's card in our lists.</li>
      <li>Every link to you in a paid item is tagged <code>rel=&quot;sponsored&quot;</code>, so search engines know it is paid.</li>
      <li>Paid items sit next to our regular guides and listings, and are always labeled.</li>
    </ul>

    <h2 className={h2}>Our editorial rules</h2>
    <ul className="list-disc pl-5 space-y-1">
      <li>We write the content. You're welcome to point out anything that is wrong.</li>
      <li>We only take tools that are relevant to our readers, meaning AI coding tools, MCP servers and agent tools, and that work the way they are described.</li>
      <li>Sponsorship does not change which tools we list or what we say about any tool, including yours. We may decline a sponsorship.</li>
    </ul>
    <p className="mt-3">The full policy is on our <Link href="/disclosures/#sponsorships" className="underline underline-offset-2">disclosures page</Link>.</p>

    <h2 className={h2}>Get in touch</h2>
    <p>Email <a href={mail} className="underline underline-offset-2">{site.contactEmail}</a> with your tool, a link to its docs and what you'd like to promote. We handle everything by email.</p>
  </div>);
}
