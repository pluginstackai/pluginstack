/**
 * Hub pages that group existing guides. Every slug must exist in GUIDES (the hub page throws at build time if not).
 * Each one-line meaning/fix is a summary of the linked guide's own "Quick answer", so check that guide when editing.
 */
import { GUIDES, type Guide } from './guides.ts';

export type ErrorFix = { error: string; meaning: string; fix: string; slug: string };

export const MCP_ERRORS_HUB = {
  path: '/guides/mcp-error-codes/',
  updated: '2026-12-10',
  title: 'MCP error codes and fixes: -32000, -32001, -32602, ENOENT',
  h1: 'MCP error codes and fixes',
  description: 'Look up an MCP error and its fix: -32000 Connection closed, -32001 Request timed out, -32602 Invalid params, -32601 Method not found, spawn npx ENOENT on Windows, "needs authentication" and context overload, for Claude Code, Cursor, Codex, VS Code and Claude Desktop.',
};

/** ENOENT first (our best-ranking error guide on Google), then by error code. */
export const MCP_ERRORS: ErrorFix[] = [
  { error: 'spawn npx ENOENT (Windows)', meaning: 'Your app couldn\'t start `npx` on Windows, so the server never ran.', fix: 'Set `"command": "cmd"` and put `"/c", "npx"` at the start of `args`, then fully restart the app.', slug: 'fix-spawn-npx-enoent-windows-mcp' },
  { error: 'MCP error -32000: Connection closed', meaning: 'The server process exited, or never started, before the app finished talking to it.', fix: 'Run the exact `command` and `args` from your config in a terminal and read the error it prints.', slug: 'fix-mcp-error-32000-connection-closed' },
  { error: 'MCP error -32001: Request timed out', meaning: 'A request took longer than the app\'s time limit (60 seconds by default in the TypeScript SDK).', fix: 'Raise that app\'s startup or tool timeout, or fix a slow first-time download by running the server once by hand.', slug: 'fix-mcp-error-32001-request-timed-out' },
  { error: 'MCP error -32602: Invalid params', meaning: 'A tool got arguments it didn\'t accept, or the tool name is wrong or out of date ("Tool X not found").', fix: 'Reconnect the server so the tool list is fresh and update it; if you wrote it, accept `null` for optional fields.', slug: 'fix-mcp-error-32602-invalid-params' },
  { error: 'MCP error -32601: Method not found', meaning: 'The server doesn\'t support that feature, for example prompts or resources.', fix: 'If its tools work, you can ignore it.', slug: 'fix-mcp-error-32602-invalid-params' },
  { error: '"Needs authentication" (Claude Code)', meaning: 'A remote server wants you to sign in, or your sign-in expired.', fix: 'Run `/mcp`, pick the server and sign in, or run `claude mcp login <name>` in the terminal.', slug: 'fix-claude-code-mcp-needs-authentication' },
  { error: 'MCP servers filling the context window (Claude Code)', meaning: 'Tool lists and big tool results take up the model\'s working memory.', fix: 'Check `/context`, keep tool search on, and turn off servers you aren\'t using with `/mcp`.', slug: 'reduce-mcp-context-claude-code' },
];

/** Tools for working out what is wrong when no error code is shown. */
export const DEBUG_TOOLS = ['how-to-use-mcp-inspector'];

/** Comparison pages, listed on the guides index. */
export const COMPARISONS = ['codex-cli-vs-claude-code', 'cursor-rules-vs-agents-md', 'best-mcp-servers-for-claude-code'];

export const guideBySlug = (slug: string): Guide => {
  const g = GUIDES.find(x => x.slug === slug);
  if (!g) throw new Error(`hubs: unknown guide "${slug}"`);
  return g;
};

/** Setup guides that have their own "Common errors and fixes" section (h2 id "errors"), for the hub's second list. */
export const guidesWithErrorSections = (): Guide[] =>
  GUIDES.filter(g => !MCP_ERRORS.some(e => e.slug === g.slug) && g.blocks.some(b => 'h2' in b && b.id === 'errors'));

/** Hub pages for the sitemap. */
export const HUB_PAGES = [MCP_ERRORS_HUB];
