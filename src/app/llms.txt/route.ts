import { getPlugins, featuredSponsor, site } from '../../lib/data';
import { getCategories } from '../../lib/seo';
import { GUIDES, guidePath } from '../../lib/guides';
import { COMPARES, comparePath } from '../../lib/compare';
export const dynamic = 'force-static';
export function GET() {
  const body = `# ${site.name}\n\n> ${site.tagline}\n\n## Plugins\n` + getPlugins().map(p => `- [${p.name}](${site.url}/plugins/${p.slug}/): ${featuredSponsor(p.slug) ? `(Sponsored · ${featuredSponsor(p.slug)}, featured listing) ` : ''}${p.what}`).join('\n') +
    `\n\n## Categories\n` + getCategories().map(c => `- [${c.name}](${site.url}${c.path}): ${c.intro}`).join('\n') +
    `\n\n## Guides\n` + GUIDES.map(g => `- [${g.h1}](${site.url}${guidePath(g.slug)}): ${g.sponsored ? `(Sponsored · ${g.sponsored.name}, paid placement) ` : ''}${g.description}`).join('\n') +
    `\n\n## Comparisons\n` + COMPARES.map(c => `- [${c.h1}](${site.url}${comparePath(c.slug)}): ${c.description}`).join('\n') +
    `\n\n## Pages\n- [Start here](${site.url}/start-here/): beginner explanations of Cursor, Claude Code, Codex, AI agents and MCP servers, plus a first setup\n- [Badge](${site.url}/badge/): optional "Hand-checked on PluginStack" badge for makers\n- [MCP server requirements](${site.url}/mcp-server-requirements/): runtime and sign-in needs of each listed MCP server\n- [Get unstuck](${site.url}/get-unstuck/): app rescue waitlist\n- [Sponsor](${site.url}/sponsor/): how tool makers can get a sponsored guide or a featured listing (always labeled Sponsored)\n\n## Machine-readable\n- [Directory JSON](${site.url}/directory.json): every listing, category and guide as JSON (used by the PluginStack MCP server)\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
