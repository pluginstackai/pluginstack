'use client';
import { useState } from 'react';
import Link from 'next/link';
import SponsoredBadge from './SponsoredBadge';
type P = { slug: string; name: string; category: string; what: string; tags: string[]; maker: string; sponsor?: string };
export default function Directory({ plugins }: { plugins: P[] }) {
  const cats = ['All', ...Array.from(new Set(plugins.map(p => p.category)))];
  const [cat, setCat] = useState('All'); const [q, setQ] = useState('');
  const list = plugins.filter(p => (cat === 'All' || p.category === cat) &&
    (p.name + p.what + p.tags.join(' ') + p.maker).toLowerCase().includes(q.toLowerCase()));
  const featured = plugins.filter(p => p.sponsor);
  return (<div>
    {/* Featured spot: empty unless a sponsor is listed in content/featured.json. Always labeled Sponsored. */}
    {featured.length > 0 && <section aria-labelledby="featured" className="mb-8">
      <h2 id="featured" className="text-xl font-semibold mb-3">Featured</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{featured.map(p => (
        <Link key={p.slug} href={`/plugins/${p.slug}/`} className="card block border-coral-dark/40 dark:border-coral/50 transition hover:-translate-y-0.5 hover:shadow-md hover:border-coral-dark dark:hover:border-coral">
          <div className="mb-2"><SponsoredBadge sponsor={p.sponsor} label="Sponsored · Featured" /></div>
          <div className="text-xs text-coral-dark dark:text-coral mb-1">{p.category} · {p.maker}</div>
          <h3 className="font-semibold text-lg text-navy dark:text-white">{p.name}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-3">{p.what}</p>
        </Link>))}</div>
      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Paid placement. <Link href="/disclosures/#sponsorships" className="link">How sponsorship works</Link></p>
    </section>}
    <div className="flex flex-col md:flex-row gap-3 md:items-center mb-6">
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search plugins, MCP servers, tools…" className="input md:w-80" aria-label="Search" />
      <div className="flex flex-wrap gap-2">{cats.map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
        className={`rounded-full px-3 py-1 text-sm border ${cat === c ? 'bg-coral border-coral text-navy font-semibold' : 'bg-white dark:bg-navy-900 border-navy/15 dark:border-navy-700 hover:border-coral-dark dark:hover:border-coral'}`}>{c}</button>)}</div>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(p => (
      <Link key={p.slug} href={`/plugins/${p.slug}/`} className="card transition hover:-translate-y-0.5 hover:shadow-md hover:border-coral-dark dark:hover:border-coral">
        {p.sponsor && <div className="mb-2"><SponsoredBadge sponsor={p.sponsor} label="Sponsored · Featured" /></div>}
        <div className="text-xs text-coral-dark dark:text-coral mb-1">{p.category} · {p.maker}</div>
        <h2 className="font-semibold text-lg text-navy dark:text-white">{p.name}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-3">{p.what}</p>
      </Link>))}
      {!list.length && <p className="text-slate-600 dark:text-slate-400">No matches.</p>}</div>
  </div>);
}
