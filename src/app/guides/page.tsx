import Link from 'next/link';
import { site } from '../../lib/data';
import { GUIDES, guidePath, getGuide } from '../../lib/guides';
import { pageMeta, breadcrumbLd, absUrl, WEBSITE_ID } from '../../lib/seo';
import JsonLd from '../../components/JsonLd';
import SponsoredBadge from '../../components/SponsoredBadge';
import { MCP_ERRORS_HUB, COMPARISONS, guideBySlug } from '../../lib/hubs';
import { COMPARES, comparePath } from '../../lib/compare';
const TITLE = 'Coding agent tutorials: set up Claude Code, Cursor, Codex and VS Code';
const H1 = 'Coding agent tutorials and setup guides';
export const metadata = pageMeta({ title: TITLE, description: `Free, step-by-step coding agent tutorials checked against the official docs: add MCP servers, skills and rules to Claude Code, Cursor, Codex and VS Code, and fix common errors.`, path: '/guides/' });
/** Hand-picked first reads for the "Start here" block (slugs must exist in GUIDES). */
const START_HERE: { slug: string; why: string }[] = [
  { slug: 'best-mcp-servers-for-claude-code', why: 'Claude Code: the MCP servers worth adding first' },
  { slug: 'add-mcp-server-to-cursor', why: 'Cursor: add an MCP server in one click or with mcp.json' },
  { slug: 'add-mcp-server-to-codex-config-toml', why: 'Codex: add an MCP server with config.toml' },
  { slug: 'add-mcp-server-to-vs-code', why: 'VS Code: add an MCP server from the gallery or a config file' },
  { slug: 'how-to-create-agent-skills', why: 'Write your own agent skill (SKILL.md)' },
  { slug: 'cursor-rules-vs-agents-md', why: 'Give your agent project rules: Cursor rules vs AGENTS.md' },
];
export default function Guides() {
  const url = absUrl('/guides/');
  const ld = { '@graph': [
    { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: H1, inLanguage: 'en', isPartOf: { '@id': WEBSITE_ID }, breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@type': 'ItemList', numberOfItems: GUIDES.length, itemListElement: GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(guidePath(g.slug)), name: g.h1 })) } },
    { '@id': `${url}#breadcrumb`, ...breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides/' }]) },
  ] };
  return (<div className="py-8">
    <JsonLd data={ld} />
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600 dark:text-slate-400"><ol className="flex flex-wrap gap-1"><li><Link href="/" className="link">Home</Link> ›</li><li aria-current="page">Guides</li></ol></nav>
    <h1 className="text-4xl font-bold mt-3">{H1}</h1>
    <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">Free, step-by-step tutorials for setting up AI coding agents like Claude Code, Cursor, Codex and VS Code: adding MCP servers, writing skills and rules, and fixing the errors people hit most. We check every command and config snippet against the official docs, and each guide links to its sources.</p>
    <p className="text-slate-600 dark:text-slate-400 mt-2 mb-8 max-w-2xl">New to coding agents? Read the <Link href="/start-here/" className="link">beginner explanations</Link> first. Still choosing one? Compare the <Link href="/categories/coding-agents/" className="link">coding agents in our directory</Link>, including open-source ones that run in your terminal.</p>
    <section aria-labelledby="start-here" className="card mb-10">
      <h2 id="start-here" className="text-xl font-semibold mb-3">Start here</h2>
      <ul className="space-y-2">{START_HERE.map(({ slug, why }) => { const g = getGuide(slug); if (!g) throw new Error(`guides index: unknown START_HERE guide "${slug}"`); return (
        <li key={slug}><Link href={guidePath(slug)} className="link font-medium">{g.h1}</Link>{g.sponsored && <span className="ml-2"><SponsoredBadge sponsor={g.sponsored.name} /></span>}<span className="text-sm text-slate-600 dark:text-slate-400"> · {why}</span></li>); })}</ul>
    </section>
    <div className="grid gap-4 sm:grid-cols-2 mb-10">
      <section aria-labelledby="fix-an-error" className="card">
        <h2 id="fix-an-error" className="text-xl font-semibold mb-2">Fix an error</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">Seeing &quot;Connection closed&quot;, &quot;Request timed out&quot;, &quot;Invalid params&quot; or &quot;spawn npx ENOENT&quot;? Look it up and get the first fix.</p>
        <p className="mt-3"><Link href={MCP_ERRORS_HUB.path} className="link font-medium">{MCP_ERRORS_HUB.h1}</Link></p>
      </section>
      <section aria-labelledby="comparisons" className="card">
        <h2 id="comparisons" className="text-xl font-semibold mb-2">Comparisons</h2>
        <ul className="space-y-2">{COMPARES.map(c => <li key={c.slug}><Link href={comparePath(c.slug)} className="link font-medium">{c.h1}</Link></li>)}{COMPARISONS.map(slug => <li key={slug}><Link href={guidePath(slug)} className="link font-medium">{guideBySlug(slug).h1}</Link>{guideBySlug(slug).sponsored && <span className="ml-2"><SponsoredBadge sponsor={guideBySlug(slug).sponsored!.name} /></span>}</li>)}</ul>
      </section>
    </div>
    <h2 className="text-2xl font-semibold mb-4">All guides</h2>
    <ul className="grid gap-4 sm:grid-cols-2">{GUIDES.map(g => (
      <li key={g.slug} className="min-w-0"><Link href={guidePath(g.slug)} className="card block h-full transition hover:-translate-y-0.5 hover:shadow-md hover:border-coral-dark dark:hover:border-coral">
        {g.sponsored && <div className="mb-2"><SponsoredBadge sponsor={g.sponsored.name} /></div>}
        <div className="text-xs text-coral-dark dark:text-coral mb-1">{g.kind ?? 'Setup guide'}</div>
        <h3 className="font-semibold text-lg text-navy dark:text-white">{g.h1}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{g.description}</p>
      </Link></li>))}</ul>
    <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">Looking for a specific tool? Browse the <Link href="/" className="link">{site.name} directory</Link>.</p>
  </div>);
}
