import Link from 'next/link';
import { site } from '../../../lib/data';
import { guidePath } from '../../../lib/guides';
import { MCP_ERRORS, MCP_ERRORS_HUB as HUB, DEBUG_TOOLS, guideBySlug, guidesWithErrorSections } from '../../../lib/hubs';
import { pageMeta, breadcrumbLd, absUrl, WEBSITE_ID } from '../../../lib/seo';
import JsonLd from '../../../components/JsonLd';
import { Inline } from '../../../components/GuideBody';
import SponsoredBadge from '../../../components/SponsoredBadge';
export const metadata = pageMeta({ title: HUB.title, description: HUB.description, path: HUB.path });
const fmtDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export default function McpErrorCodes() {
  const url = absUrl(HUB.path);
  const fixes = MCP_ERRORS.map(e => ({ ...e, guide: guideBySlug(e.slug) }));
  const fixGuides = Array.from(new Map(fixes.map(f => [f.slug, f.guide])).values());
  const tools = DEBUG_TOOLS.map(guideBySlug);
  const inGuides = guidesWithErrorSections();
  const ld = { '@graph': [
    { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: HUB.h1, description: HUB.description, inLanguage: 'en', dateModified: HUB.updated, isPartOf: { '@id': WEBSITE_ID }, breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@type': 'ItemList', numberOfItems: fixGuides.length, itemListElement: fixGuides.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(guidePath(g.slug)), name: g.h1 })) } },
    { '@id': `${url}#breadcrumb`, ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides/' }, { name: HUB.h1, path: HUB.path }]) },
  ] };
  return (<div className="max-w-3xl mx-auto py-8 min-w-0">
    <JsonLd data={ld} />
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600 dark:text-slate-400"><ol className="flex flex-wrap gap-1">
      <li><Link href="/" className="link">Home</Link> ›</li><li><Link href="/guides/" className="link">Guides</Link> ›</li><li aria-current="page">{HUB.h1}</li></ol></nav>
    <div className="text-sm text-coral-dark dark:text-coral mt-3">Error fixes</div>
    <h1 className="text-4xl font-bold mt-1">{HUB.h1}</h1>
    <p className="text-xs text-slate-600 dark:text-slate-400 mt-3">Updated: <time dateTime={HUB.updated}>{fmtDate(HUB.updated)}</time></p>
    <p className="text-lg text-slate-700 dark:text-slate-300 mt-5">Find the error you are seeing, read what it means, and try the first fix. Each one links to a full guide with the exact config for Claude Code, Cursor, Codex, VS Code and Claude Desktop. Every fix was checked against the official docs and SDKs when its guide was written.</p>

    <section aria-labelledby="lookup" className="mt-8">
      <h2 id="lookup" className="text-2xl font-semibold text-navy dark:text-white mb-4">Look up your error</h2>
      <ul className="space-y-4">{fixes.map(f => (
        <li key={f.error} className="card">
          <h3 className="font-semibold text-lg text-navy dark:text-white"><Inline text={f.error} /></h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-1"><strong className="font-semibold">What it means:</strong> <Inline text={f.meaning} /></p>
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-1"><strong className="font-semibold">First fix:</strong> <Inline text={f.fix} /></p>
          <p className="text-sm mt-2"><Link href={guidePath(f.slug)} className="link font-medium">{f.guide.h1}</Link>{f.guide.sponsored && <span className="ml-2"><SponsoredBadge sponsor={f.guide.sponsored.name} /></span>}</p>
        </li>))}</ul>
    </section>

    <section aria-labelledby="no-code" className="mt-10">
      <h2 id="no-code" className="text-2xl font-semibold text-navy dark:text-white mb-3">No error code, or not sure which server is failing?</h2>
      <p className="text-slate-700 dark:text-slate-300">Test the server on its own, outside your app. If it works there, the problem is in your app&apos;s config.</p>
      <ul className="list-disc pl-5 mt-2 space-y-1">{tools.map(g => <li key={g.slug}><Link href={guidePath(g.slug)} className="link">{g.h1}</Link>{g.sponsored && <span className="ml-2"><SponsoredBadge sponsor={g.sponsored.name} /></span>}</li>)}</ul>
    </section>

    <section aria-labelledby="in-guides" className="mt-10">
      <h2 id="in-guides" className="text-2xl font-semibold text-navy dark:text-white mb-3">Fixes inside our setup guides</h2>
      <p className="text-slate-700 dark:text-slate-300">Most setup guides end with the errors people hit for that tool. Jump straight to them:</p>
      <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2 list-disc pl-5 mt-3 text-sm">{inGuides.map(g => (
        <li key={g.slug}><Link href={`${guidePath(g.slug)}#errors`} className="link">{g.h1}</Link>{g.sponsored && <span className="ml-2"><SponsoredBadge sponsor={g.sponsored.name} /></span>}</li>))}</ul>
    </section>

    <p className="mt-10 text-sm text-slate-600 dark:text-slate-400">Looking for a tool instead? Browse <Link href="/guides/" className="link">all guides</Link> or the <Link href="/" className="link">{site.name} directory</Link>.</p>
  </div>);
}
