import { pageMeta } from '../../lib/seo';
import Link from 'next/link';
import { site } from '../../lib/data';
export const metadata = pageMeta({
  title: 'Sponsor PluginStack',
  description: `Sponsor ${site.name}: a sponsored setup guide, a featured listing or a guide mention, clearly labeled, for developers setting up AI coding tools and MCP servers.`,
  path: '/sponsor/',
});
const mail = `mailto:${site.contactEmail}?subject=${encodeURIComponent('Sponsoring PluginStack')}`;
export default function Page() {
  const h2 = 'text-xl font-semibold text-navy dark:text-white mt-10 mb-2';
  const muted = 'text-slate-600 dark:text-slate-400';
  return (<div className="max-w-2xl mx-auto py-12 text-slate-700 dark:text-slate-300 leading-relaxed">
    <h1 className="text-4xl font-bold text-navy dark:text-white">Sponsor {site.name}</h1>
    <p className="mt-4">{site.name} is a free, hand-checked directory of AI plugins, MCP servers and agent tools, with step-by-step setup guides written from the official docs.</p>

    <h2 className={h2}>Who reads it</h2>
    <p>Developers and builders setting up AI coding tools such as Claude Code, Cursor, Codex and VS Code, and adding MCP servers to them. Our guides are written for people who are looking up how to set up one specific tool, so a sponsor reaches readers who are about to install or choose something.</p>

    <h2 className={h2}>Ways to sponsor</h2>
    <div className="grid sm:grid-cols-3 gap-4 mt-3">
      <div className="card"><h3 className="font-semibold text-navy dark:text-white">Sponsored setup guide</h3><p className={`text-sm mt-1 ${muted}`}>A step-by-step guide for your tool, written in the same format as our other guides and checked against your official docs.</p></div>
      <div className="card"><h3 className="font-semibold text-navy dark:text-white">Featured listing</h3><p className={`text-sm mt-1 ${muted}`}>A labeled featured spot for your tool in the directory, with a link to your site.</p></div>
      <div className="card"><h3 className="font-semibold text-navy dark:text-white">Guide mention</h3><p className={`text-sm mt-1 ${muted}`}>A short, labeled mention of your tool inside a relevant guide, where readers are already setting something up.</p></div>
    </div>
    <p className={`text-sm mt-3 ${muted}`}>These can be combined. Email us for current rates.</p>

    <h2 className={h2}>How sponsored content is labeled</h2>
    <ul className="list-disc pl-5 space-y-1">
      <li>Every paid item carries a visible <b>Sponsored</b> label.</li>
      <li>Every link in a paid item uses <code>rel=&quot;sponsored&quot;</code>, so search engines know it is paid.</li>
      <li>Paid items are kept separate from our regular listings and guides.</li>
    </ul>

    <h2 className={h2}>Our editorial rules</h2>
    <ul className="list-disc pl-5 space-y-1">
      <li>We keep editorial control. We write the content, and you are welcome to point out anything that is wrong.</li>
      <li>We only take tools that are relevant to our readers, meaning AI coding tools, MCP servers and agent tools, and that work the way they are described.</li>
      <li>Sponsorship does not change which tools we list or what we say about any tool, including yours. We may decline a sponsorship.</li>
    </ul>
    <p className="mt-3">The full policy is on our <Link href="/disclosures/#sponsorships" className="underline underline-offset-2">disclosures page</Link>.</p>

    <h2 className={h2}>Get in touch</h2>
    <p>Email <a href={mail} className="underline underline-offset-2">{site.contactEmail}</a> with your tool, a link to its docs and what you would like to promote.</p>
  </div>);
}
