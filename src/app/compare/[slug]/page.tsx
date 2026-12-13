import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { site } from '../../../lib/data';
import { COMPARES, getCompare, comparePath, COMPARE_INDEX } from '../../../lib/compare';
import { GUIDES, guidePath } from '../../../lib/guides';
import { pageMeta, breadcrumbLd, absUrl, WEBSITE_ID, ORG_ID, plugins } from '../../../lib/seo';
import GuideBody, { Inline } from '../../../components/GuideBody';
import JsonLd from '../../../components/JsonLd';
import PluginGrid from '../../../components/PluginGrid';
import GuideNewsletter from '../../../components/GuideNewsletter';
export const generateStaticParams = () => COMPARES.map(c => ({ slug: c.slug }));
export const dynamicParams = false;
const fmtDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCompare((await params).slug); if (!c) return {};
  const meta = pageMeta({ title: c.title, description: c.description, path: comparePath(c.slug) });
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: c.published, modifiedTime: c.updated } };
}
export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCompare((await params).slug); if (!c) notFound();
  const path = comparePath(c.slug); const url = absUrl(path);
  const all = plugins();
  const listings = c.listings.map(s => { const p = all.find(x => x.slug === s); if (!p) throw new Error(`Compare ${c.slug}: unknown listing ${s}`); return p; });
  const guides = c.guides.map(s => { const g = GUIDES.find(x => x.slug === s); if (!g) throw new Error(`Compare ${c.slug}: unknown guide ${s}`); return g; });
  const more = c.more.map(s => { const m = getCompare(s); if (!m) throw new Error(`Compare ${c.slug}: unknown comparison ${s}`); return m; });
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Comparisons', path: COMPARE_INDEX.path }, { name: c.h1, path }];
  const ld = { '@graph': [
    { '@type': 'Article', '@id': `${url}#article`, headline: c.h1, description: c.description, url, mainEntityOfPage: url, inLanguage: 'en',
      datePublished: c.published, dateModified: c.updated, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, isPartOf: { '@id': WEBSITE_ID }, image: absUrl('/og.png') },
    { '@type': 'Organization', '@id': ORG_ID, name: site.name, url: `${site.url}/`, logo: { '@type': 'ImageObject', url: absUrl('/logo.png') } },
    { '@id': `${url}#breadcrumb`, ...breadcrumbLd(crumbs) },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: c.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/`/g, '') } })) },
  ] };
  const toc = c.blocks.filter((b): b is { h2: string; id: string } => 'h2' in b && !!b.id);
  return (<article className="max-w-3xl mx-auto py-8 min-w-0">
    <JsonLd data={ld} />
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600 dark:text-slate-400"><ol className="flex flex-wrap gap-1">
      <li><Link href="/" className="link">Home</Link> ›</li><li><Link href={COMPARE_INDEX.path} className="link">Comparisons</Link> ›</li><li aria-current="page">{c.h1}</li></ol></nav>
    <div className="text-sm text-coral-dark dark:text-coral mt-3">Comparison</div>
    <h1 className="text-4xl font-bold mt-1">{c.h1}</h1>
    <p className="text-xs text-slate-600 dark:text-slate-400 mt-3">Checked against the official docs and pricing pages: <time dateTime={c.updated}>{fmtDate(c.updated)}</time></p>
    <p className="text-lg text-slate-700 dark:text-slate-300 mt-5"><Inline text={c.intro} /></p>

    <section aria-labelledby="quick-answer" className="card mt-6">
      <h2 id="quick-answer" className="text-xl font-semibold mb-3">Quick answer</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0"><h3 className="font-semibold text-navy dark:text-white">Pick {c.a.short} if&hellip;</h3>
          <ul className="list-disc pl-5 mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">{c.pickA.map((t, i) => <li key={i}><Inline text={t} /></li>)}</ul></div>
        <div className="min-w-0"><h3 className="font-semibold text-navy dark:text-white">Pick {c.b.short} if&hellip;</h3>
          <ul className="list-disc pl-5 mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">{c.pickB.map((t, i) => <li key={i}><Inline text={t} /></li>)}</ul></div>
      </div>
      <p className="text-sm text-slate-700 dark:text-slate-300 mt-4 border-t border-navy/10 dark:border-navy-700 pt-3"><Inline text={c.bottomLine} /></p>
    </section>

    {toc.length > 0 && <nav aria-labelledby="toc" className="card mt-6"><h2 id="toc" className="font-semibold mb-2">On this page</h2>
      <ol className="list-decimal pl-5 space-y-1 text-sm"><li><a href="#side-by-side" className="link">Side by side</a></li>{toc.map(t => <li key={t.id}><a href={`#${t.id}`} className="link">{t.h2}</a></li>)}<li><a href="#faq" className="link">Common questions</a></li></ol></nav>}

    <section aria-labelledby="side-by-side" className="mt-8">
      <h2 id="side-by-side" className="text-2xl font-semibold text-navy dark:text-white mb-3 scroll-mt-6">Side by side</h2>
      <div className="rounded-xl border border-navy/10 dark:border-navy-700 overflow-hidden">
        <table className="w-full text-sm text-left md:table-fixed">
          <caption className="sr-only">{c.a.name} compared with {c.b.name}</caption>
          <thead className="hidden md:table-header-group bg-navy/5 dark:bg-navy-800"><tr>
            <th scope="col" className="p-3 w-[22%] font-semibold">&nbsp;</th><th scope="col" className="p-3 font-semibold">{c.a.name}</th><th scope="col" className="p-3 font-semibold">{c.b.name}</th></tr></thead>
          <tbody>{c.rows.map((r, i) => (
            <tr key={i} className="block md:table-row border-t border-navy/10 dark:border-navy-700 first:border-t-0 align-top">
              <th scope="row" className="block md:table-cell p-3 pb-1 md:pb-3 font-semibold text-navy dark:text-white bg-navy/5 md:bg-transparent dark:bg-navy-800 md:dark:bg-transparent">{r.label}</th>
              <td className="block md:table-cell p-3 pt-2 md:pt-3 text-slate-700 dark:text-slate-300 break-words min-w-0"><span className="md:hidden block text-xs font-semibold uppercase tracking-wide text-coral-dark dark:text-coral mb-0.5">{c.a.short}</span><Inline text={r.a} /></td>
              <td className="block md:table-cell p-3 pt-0 md:pt-3 text-slate-700 dark:text-slate-300 break-words min-w-0"><span className="md:hidden block text-xs font-semibold uppercase tracking-wide text-coral-dark dark:text-coral mb-0.5">{c.b.short}</span><Inline text={r.b} /></td>
            </tr>))}</tbody>
        </table>
      </div>
    </section>

    <div className="mt-6"><GuideBody blocks={c.blocks} /></div>

    <section aria-labelledby="faq" className="card mt-10"><h2 id="faq" className="text-xl font-semibold mb-3">Common questions</h2>
      <div className="space-y-4">{c.faq.map((f, i) => <div key={i}><h3 className="font-semibold text-navy dark:text-white">{f.q}</h3><p className="text-slate-700 dark:text-slate-300 mt-1"><Inline text={f.a} /></p></div>)}</div></section>

    <section aria-labelledby="sources" className="mt-10 card">
      <h2 id="sources" className="font-semibold mb-2">Sources</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Everything above comes from these official pages, read on {fmtDate(c.updated)}. Prices and features change often, so check the official pages before you buy.</p>
      <ul className="list-disc pl-5 space-y-1 text-sm">{c.sources.map(s => <li key={s.url}><a href={s.url} className="link" target="_blank" rel="noopener">{s.label}</a></li>)}</ul>
      <p className="text-xs text-slate-600 dark:text-slate-400 mt-3">{site.name} is independent and not affiliated with or endorsed by the companies mentioned. Spotted something out of date? Email <a className="link" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
    </section>

    {guides.length > 0 && <section aria-labelledby="our-guides" className="card mt-10"><h2 id="our-guides" className="text-xl font-semibold mb-1">Our guides for these tools</h2>
      <ul className="mt-3 space-y-2">{guides.map(g => <li key={g.slug}><Link href={guidePath(g.slug)} className="link font-medium">{g.h1}</Link></li>)}</ul></section>}
    {listings.length > 0 && <section aria-labelledby="listings" className="mt-10"><h2 id="listings" className="text-xl font-semibold mb-3">In the directory</h2><PluginGrid items={listings} heading="h3" /></section>}
    <section aria-labelledby="more" className="card mt-10"><h2 id="more" className="text-xl font-semibold mb-3">More comparisons</h2>
      <ul className="space-y-2">{more.map(m => <li key={m.slug}><Link href={comparePath(m.slug)} className="link font-medium">{m.h1}</Link></li>)}
        <li><Link href={COMPARE_INDEX.path} className="link">All comparisons</Link></li></ul></section>
    <div className="mt-10"><GuideNewsletter id="guide-signup-end" /></div>
  </article>);
}
