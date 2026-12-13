import Link from 'next/link';
import { site } from '../../lib/data';
import { COMPARES, comparePath, COMPARE_INDEX } from '../../lib/compare';
import { GUIDES, guidePath } from '../../lib/guides';
import { pageMeta, breadcrumbLd, absUrl, WEBSITE_ID } from '../../lib/seo';
import JsonLd from '../../components/JsonLd';
export const metadata = pageMeta({ title: COMPARE_INDEX.title, description: COMPARE_INDEX.description, path: COMPARE_INDEX.path });
const fmtDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const GUIDE_COMPARISONS = ['codex-cli-vs-claude-code', 'cursor-rules-vs-agents-md', 'best-mcp-servers-for-claude-code'];
export default function CompareIndex() {
  const url = absUrl(COMPARE_INDEX.path);
  const extra = GUIDE_COMPARISONS.map(s => GUIDES.find(g => g.slug === s)).filter((g): g is NonNullable<typeof g> => !!g);
  const ld = { '@graph': [
    { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: COMPARE_INDEX.h1, description: COMPARE_INDEX.description, inLanguage: 'en', dateModified: COMPARE_INDEX.updated, isPartOf: { '@id': WEBSITE_ID }, breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@type': 'ItemList', numberOfItems: COMPARES.length, itemListElement: COMPARES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(comparePath(c.slug)), name: c.h1 })) } },
    { '@id': `${url}#breadcrumb`, ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Comparisons', path: COMPARE_INDEX.path }]) },
  ] };
  return (<div className="max-w-3xl mx-auto py-8 min-w-0">
    <JsonLd data={ld} />
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600 dark:text-slate-400"><ol className="flex flex-wrap gap-1"><li><Link href="/" className="link">Home</Link> ›</li><li aria-current="page">Comparisons</li></ol></nav>
    <h1 className="text-4xl font-bold mt-3">{COMPARE_INDEX.h1}</h1>
    <p className="text-xs text-slate-600 dark:text-slate-400 mt-3">Updated: <time dateTime={COMPARE_INDEX.updated}>{fmtDate(COMPARE_INDEX.updated)}</time></p>
    <p className="text-lg text-slate-700 dark:text-slate-300 mt-5">Plain side-by-side comparisons of popular AI coding agents and MCP tools. Each one has a quick answer, a table, and the official pages every fact came from. Anything we could not confirm is left out.</p>
    <ul className="grid gap-4 sm:grid-cols-2 mt-8">{COMPARES.map(c => (
      <li key={c.slug} className="min-w-0"><Link href={comparePath(c.slug)} className="card block h-full transition hover:-translate-y-0.5 hover:shadow-md hover:border-coral-dark dark:hover:border-coral">
        <div className="text-xs text-coral-dark dark:text-coral mb-1">Comparison</div>
        <h2 className="font-semibold text-lg text-navy dark:text-white">{c.h1}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{c.description}</p>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-3">Checked {fmtDate(c.updated)}</p>
      </Link></li>))}</ul>
    {extra.length > 0 && <section aria-labelledby="more-guides" className="card mt-10"><h2 id="more-guides" className="text-xl font-semibold mb-2">More comparison guides</h2>
      <ul className="space-y-2">{extra.map(g => <li key={g.slug}><Link href={guidePath(g.slug)} className="link font-medium">{g.h1}</Link></li>)}</ul></section>}
    <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">Looking for a specific tool? Browse the <Link href="/" className="link">{site.name} directory</Link> or <Link href="/guides/" className="link">all guides</Link>.</p>
  </div>);
}
