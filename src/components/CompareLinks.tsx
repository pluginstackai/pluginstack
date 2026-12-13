import Link from 'next/link';
import { comparePath, type Compare } from '../lib/compare';
/** Small card on guide and listing pages that links to comparison pages mentioning that tool. */
export default function CompareLinks({ id, items }: { id: string; items: Compare[] }) {
  if (!items.length) return null;
  return (<section aria-labelledby={id} className="card">
    <h2 id={id} className="text-xl font-semibold mb-1">Compare it</h2>
    <ul className="mt-3 space-y-2">{items.map(c => <li key={c.slug} className="min-w-0"><Link href={comparePath(c.slug)} className="link font-medium">{c.h1}</Link></li>)}</ul>
  </section>);
}
