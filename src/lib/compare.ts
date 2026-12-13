/**
 * "X vs Y" comparison pages (/compare/<slug>/).
 * Every fact below was checked against the official docs, pricing pages and repos listed in each page's `sources`
 * on the `checked` date. Anything that could not be confirmed was left out, not hedged. Re-check before changing a fact.
 * Prices are plan prices as shown on the official page on the checked date; always link the official pricing page.
 * Text supports the same inline markup as guides: [label](href), `code` and **bold**.
 */
import type { GuideBlock } from './guides.ts';

export type CompareRow = { label: string; a: string; b: string };
export type Compare = {
  slug: string; title: string; h1: string; description: string; published: string; updated: string;
  a: { name: string; short: string }; b: { name: string; short: string };
  intro: string;
  /** Quick answer box: who should pick which. */
  pickA: string[]; pickB: string[]; bottomLine: string;
  rows: CompareRow[];
  blocks: GuideBlock[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  /** Our guides and listings to link from this page, and back from those pages. */
  guides: string[]; listings: string[];
  /** Other comparison pages (slugs here) or guides to show as "More comparisons". */
  more: string[];
};

const CHECKED = '2026-12-13';
const CHECKED_LABEL = '13 Dec 2026';

export const COMPARE_INDEX = {
  path: '/compare/',
  updated: CHECKED,
  title: 'AI coding agent and MCP tool comparisons',
  h1: 'Comparisons: AI coding agents and MCP tools',
  description: 'Side-by-side comparisons of AI coding agents and MCP tools: Claude Code vs Cursor, Chrome DevTools MCP vs Playwright MCP, Cline vs Kilo Code, Gemini CLI vs Antigravity CLI. Checked against official docs.',
};

export const COMPARISONS_LONG: Compare[] = [
  // ───────────────────────── 1. Claude Code vs Cursor (now Grok Build)
  {
    slug: 'claude-code-vs-cursor',
    title: 'Claude Code vs Cursor (Now Grok Build): Which to Use (2026)',
    h1: 'Claude Code vs Cursor (now Grok Build)',
    description: 'Claude Code vs Cursor, which has been renamed Grok Build: install, models, project rules, MCP setup and plan prices side by side, checked against the official docs.',
    published: CHECKED, updated: CHECKED,
    a: { name: 'Claude Code', short: 'Claude Code' }, b: { name: 'Cursor (now Grok Build)', short: 'Grok Build' },
    intro: 'Cursor was renamed Grok Build at the end of November 2026, so you will see both names while people catch up. This page compares Claude Code with Cursor as it works today, and points out where the new name shows up in the docs.',
    pickA: [
      'You like working in the terminal, or you want one agent that also runs in VS Code, JetBrains, a desktop app and on the web.',
      'You already pay for a Claude plan (Pro or higher), since Claude Code comes with it.',
      'You want Anthropic\'s Claude models and nothing else to think about.',
    ],
    pickB: [
      'You want a full desktop app built around coding agents, with an editor, an Agents Window and cloud agents.',
      'You want to pick between models from several companies, including Anthropic\'s, in one place.',
      'You already use Cursor: Grok Build\'s own announcement says the core app experience is unchanged.',
    ],
    bottomLine: 'They are not strict rivals. Anthropic\'s docs say the Claude Code extension also installs in Cursor and other VS Code-based editors, so some people run both.',
    rows: [
      { label: 'Made by', a: 'Anthropic.', b: 'SpaceXSI. SpaceX completed its acquisition of Cursor in August 2026, and the products were brought together under the Grok Build name on 30 November 2026.' },
      { label: 'Where you use it', a: 'Terminal, VS Code, JetBrains, a desktop app and the web (all from the same engine, per Anthropic).', b: 'The Grok Build desktop app (the old Cursor app, with its editor and Agents Window), a companion terminal app called the Grok Build TUI (the `grok` command), and the web.' },
      { label: 'Install the terminal version', a: '`curl -fsSL https://claude.ai/install.sh | bash` on macOS, Linux and WSL; a PowerShell command on Windows. Homebrew, WinGet and npm also work.', b: '`curl -fsSL https://x.ai/cli/unified/install.sh | bash` on macOS, Linux and WSL; a PowerShell command on Windows. The desktop app is a separate download.' },
      { label: 'Models', a: 'Anthropic\'s Claude models (Opus, Sonnet and Haiku appear on its plans page).', b: 'Grok Build\'s own models (Grok 4.7, 4.6, 4.5 and Composer 2.5) are included in paid plans. Models from other companies, including Anthropic, are available on Premium and above at the provider\'s list price, paid from prepaid credit.' },
      { label: 'Project instructions', a: '`CLAUDE.md` files. Anthropic documents using an existing `AGENTS.md` too.', b: 'Rules in `.cursor/rules` (`.mdc` files) and `AGENTS.md`. The terminal app also reads `.grok/rules`.' },
      { label: 'Add an MCP server', a: '`claude mcp add --transport http <name> <url>`, or edit `.mcp.json` in your project. Scopes: local, project or user.', b: 'Edit `mcp.json` (key `mcpServers`): `.cursor/mcp.json` in a project or `~/.cursor/mcp.json` for every project. The terminal app also has `grok mcp add` and a `~/.grok/config.toml` file.' },
      { label: 'Approvals and safety', a: 'Permission modes: default (asks first), acceptEdits, plan, auto, dontAsk and bypassPermissions.', b: 'In the terminal app, Shift+Tab switches modes, and in Plan mode it only edits Markdown until you approve.' },
      { label: 'Run it from a script', a: 'Anthropic lists GitHub Actions, GitLab CI/CD and an Agent SDK.', b: '`grok -p "your task"` runs it without the interface, with a JSON output option.' },
      { label: 'Cloud and background agents', a: 'Claude Code on the web, and scheduled tasks.', b: 'Cloud Agents and Automations, on Premium and above.' },
      { label: 'Plans (checked ' + CHECKED_LABEL + ')', a: 'Claude Code is on Pro ($17 a month billed yearly, or $20 billed monthly), Max ($100) and Ultra ($200). The Free plan does not include it.', b: 'Grok Build comes with the X Subscription: Free (limited), Plus $8, Premium $30, Super $100, Ultra $200 a month, before tax. Plus has no Cloud Agents or third-party models.' },
    ],
    blocks: [
      { h2: 'First, the name change', id: 'rename' },
      { p: 'On 30 November 2026 the maker of Grok announced that Cursor is now Grok Build. In its words, Cursor becomes the Grok Build desktop app, the Grok Build terminal app becomes its companion, and "the core app experience is unchanged: the IDE, your agent sessions, and third-party models all work as they did before."' },
      { p: 'Cursor\'s docs pages now redirect to Grok Build docs, and older plans (Pro, Pro+, Ultra, Start and the Teams Standard or Premium seats) are called legacy plans. The docs say they keep working as they are. The docs still use the same `.cursor/mcp.json` and `.cursor/rules` locations, so our [Cursor MCP guide](/guides/add-mcp-server-to-cursor/) is still the place to start for the editor.' },
      { h2: 'How they feel different day to day', id: 'difference' },
      { ul: [
        '**Claude Code starts in the terminal.** You open a project folder, type `claude`, and talk to it. The VS Code and JetBrains extensions, desktop app and web version use the same engine, so your `CLAUDE.md`, settings and MCP servers carry across them.',
        '**Grok Build starts in an app.** The desktop app has an editor and an Agents Window for running many agent sessions at once. The terminal app is the companion for people who prefer a terminal, and it can run without the interface for scripts.',
        '**Approvals work differently.** Claude Code asks before most edits and commands by default, and you can change its permission mode. Grok Build\'s terminal app has modes you switch with Shift+Tab, including a Plan mode that only edits Markdown until you approve.',
      ] },
      { h2: 'Setting up a project: the instruction files', id: 'rules' },
      { p: 'Both tools read a plain Markdown file in your project that tells the agent how you work. Claude Code uses `CLAUDE.md`; Grok Build\'s docs call out `AGENTS.md` as the simple option, and its `.cursor/rules` folder holds more detailed rules. If you want one file that works in more than one tool, `AGENTS.md` is the common ground. Our guide to [Cursor rules vs AGENTS.md](/guides/cursor-rules-vs-agents-md/) explains the difference.' },
      { h2: 'Adding the same MCP server to both', id: 'mcp' },
      { p: 'MCP servers give an agent extra tools, such as a browser. Here is the same one, Playwright MCP, added to each, using the commands from Playwright\'s own README.' },
      { code: 'claude mcp add playwright npx @playwright/mcp@latest', lang: 'bash', caption: 'Claude Code (terminal)' },
      { code: '{\n  "mcpServers": {\n    "playwright": {\n      "command": "npx",\n      "args": ["@playwright/mcp@latest"]\n    }\n  }\n}', lang: 'json', caption: 'Grok Build / Cursor: .cursor/mcp.json in your project' },
      { p: 'Step-by-step versions with fixes: [Playwright MCP setup](/guides/playwright-mcp-server-setup/), [add an MCP server to Cursor](/guides/add-mcp-server-to-cursor/), and [stop MCP servers filling Claude Code\'s memory](/guides/reduce-mcp-context-claude-code/).' },
      { h2: 'Models and cost', id: 'cost' },
      { p: 'The two are priced very differently, so compare the plan you would actually buy. Claude Code is included with a Claude subscription from Pro up, and uses Claude models. Grok Build is part of the X Subscription, with a weekly pool of included usage for its own models, and other companies\' models billed separately at their list price on Premium and above. Plans, limits and prices change, so use the official pages for the current numbers: [Claude pricing](https://claude.com/pricing) and [Grok pricing](https://grok.com/pricing).' },
      { p: 'We have not compared answer quality. Results depend on the model, the task and your codebase, and we do not have a fair, repeatable test to share.' },
      { h2: 'Using both', id: 'both' },
      { p: 'Anthropic\'s docs for the VS Code extension say it can be installed in Cursor and other editors built on VS Code. That means you can keep the editor you know and still call Claude Code from a panel beside your files. Our [Codex CLI vs Claude Code](/guides/codex-cli-vs-claude-code/) guide covers the other big terminal rival.' },
    ],
    faq: [
      { q: 'Is Cursor still called Cursor?', a: 'Not officially. On 30 November 2026 the company announced that Cursor is now Grok Build, and Cursor\'s docs pages now redirect to Grok Build docs. Many people and older articles still say Cursor.' },
      { q: 'Can I use Claude models in Grok Build?', a: 'Yes. Its docs say it supports models from Anthropic, Google and others. On Premium and above you can use third-party models at the provider\'s list price, paid from prepaid credit. The Plus plan does not include them.' },
      { q: 'Does Claude Code work inside Cursor?', a: 'Anthropic\'s VS Code docs say the Claude Code extension can be installed in Cursor and other editors built on VS Code.' },
      { q: 'Does Claude Code have a free plan?', a: 'No. Anthropic\'s plans page shows Claude Code as not included in Free and included from Pro up.' },
      { q: 'Which one is cheaper?', a: 'It depends on how much you use it and which models you want. Plans and limits are built differently, so compare the two official pricing pages for the plan you would actually buy.' },
    ],
    sources: [
      { label: 'Grok: Cursor is now Grok Build (30 Nov 2026)', url: 'https://grok.com/news/cursor-is-now-grok-build' },
      { label: 'Grok Build docs: Models & pricing', url: 'https://cursor.com/docs/models-and-pricing' },
      { label: 'Grok pricing', url: 'https://grok.com/pricing' },
      { label: 'Grok Build docs: Model Context Protocol (MCP)', url: 'https://cursor.com/docs/context/mcp' },
      { label: 'Grok Build docs: Rules', url: 'https://cursor.com/docs/context/rules' },
      { label: 'Grok Build docs: Terminal UI overview', url: 'https://cursor.com/docs/cli/overview' },
      { label: 'Claude Code docs: Overview', url: 'https://code.claude.com/docs/en/overview' },
      { label: 'Claude Code docs: Set up Claude Code', url: 'https://code.claude.com/docs/en/setup' },
      { label: 'Claude Code docs: Connect to tools with MCP', url: 'https://code.claude.com/docs/en/mcp' },
      { label: 'Claude Code docs: How Claude remembers your project', url: 'https://code.claude.com/docs/en/memory' },
      { label: 'Claude Code docs: Permissions', url: 'https://code.claude.com/docs/en/permissions' },
      { label: 'Claude Code docs: Use Claude Code in VS Code', url: 'https://code.claude.com/docs/en/vs-code' },
      { label: 'Claude pricing', url: 'https://claude.com/pricing' },
      { label: 'Playwright MCP README (install commands)', url: 'https://github.com/microsoft/playwright-mcp' },
    ],
    guides: ['codex-cli-vs-claude-code', 'cursor-rules-vs-agents-md', 'add-mcp-server-to-cursor', 'best-mcp-servers-for-claude-code', 'reduce-mcp-context-claude-code'],
    listings: ['claude-code', 'cursor-rules', 'cursor-plugins'],
    more: ['gemini-cli-vs-antigravity-cli', 'cline-vs-kilo-code', 'chrome-devtools-mcp-vs-playwright-mcp'],
  },
  // ───────────────────────── 2. Chrome DevTools MCP vs Playwright MCP
  {
    slug: 'chrome-devtools-mcp-vs-playwright-mcp',
    title: 'Chrome DevTools MCP vs Playwright MCP: Which to Use (2026)',
    h1: 'Chrome DevTools MCP vs Playwright MCP',
    description: 'Chrome DevTools MCP vs Playwright MCP for AI coding agents: what each is best at, browsers, setup config, privacy notes and licenses, from the official READMEs and docs.',
    published: CHECKED, updated: CHECKED,
    a: { name: 'Chrome DevTools MCP', short: 'Chrome DevTools MCP' }, b: { name: 'Playwright MCP', short: 'Playwright MCP' },
    intro: 'Both let an AI coding agent open a real browser, click around and look at a page. They come from different places: one from the Chrome DevTools team, one from the Playwright team. Here is how they differ, using only what their own docs say.',
    pickA: [
      'You want the agent to debug and measure a page in Chrome: performance traces, network requests, console messages, Lighthouse audits, memory problems.',
      'You only need Chrome (or Chrome for Testing).',
    ],
    pickB: [
      'You want general browser automation or testing, including Firefox, WebKit (Safari\'s engine) or Edge.',
      'You want to choose how the browser profile works: kept on disk, in memory only, or your own browser through an extension.',
    ],
    bottomLine: 'They use different server names in the config, so you can add both and let your agent use whichever fits the job.',
    rows: [
      { label: 'Made by', a: 'The Chrome DevTools team at Google. The code is mirrored on GitHub; the main source lives in the Chromium project.', b: 'Microsoft (the `microsoft/playwright-mcp` repository).' },
      { label: 'Package', a: '`chrome-devtools-mcp` on npm.', b: '`@playwright/mcp` on npm.' },
      { label: 'Main strength', a: 'Debugging and performance work in a live Chrome: performance traces, network, screenshots, console messages with source-mapped stack traces, plus automation.', b: 'Browser automation by reading the page\'s accessibility tree (a structured outline of the page), so it does not need a vision model or screenshots.' },
      { label: 'Browsers', a: 'Officially Google Chrome and Chrome for Testing only. Other Chromium browsers may work but are not guaranteed.', b: 'Chrome, Firefox, WebKit and Edge, chosen with the `--browser` option.' },
      { label: 'Requirements', a: 'Node.js (an LTS version), npm and the current stable Chrome.', b: 'Node.js 20 or newer.' },
      { label: 'Config to add', a: '`"command": "npx", "args": ["-y", "chrome-devtools-mcp@latest"]`', b: '`"command": "npx", "args": ["@playwright/mcp@latest"]`' },
      { label: 'Headless or visible', a: 'Has a `--headless` option (listed in its configuration guide).', b: 'Visible by default; `--headless` runs it without a window.' },
      { label: 'Browser profile', a: 'Advanced options cover a persistent user data folder and connecting to a Chrome that is already running.', b: 'Kept on disk by default, in memory only with `--isolated`, or connect to your existing browser with the browser extension.' },
      { label: 'Also ships', a: 'A `chrome-devtools` command-line tool and a set of skills (for example accessibility, memory leaks, page speed).', b: 'A separate Playwright CLI with skills. The README says coding agents may prefer it because it uses fewer tokens than MCP.' },
      { label: 'Data and privacy notes', a: 'Google collects usage statistics by default (turn off with `--no-usage-statistics`). Performance tools may send page URLs to the Chrome UX Report API (turn off with `--no-performance-crux`). It exposes the browser\'s contents to your agent.', b: 'The README points to MCP security guidance. Persistent mode keeps logged-in sessions in a profile folder you can delete.' },
      { label: 'License', a: 'Apache-2.0.', b: 'Apache-2.0.' },
    ],
    blocks: [
      { h2: 'What each one is for', id: 'for' },
      { p: '**Chrome DevTools MCP** is the browser\'s developer tools, handed to your agent. Google\'s page for it lists things like emulating a phone or a location, Lighthouse audits for accessibility, SEO and speed, memory-leak analysis and debugging Chrome extensions. If the question is "why is this page slow or broken?", this is the one built for it.' },
      { p: '**Playwright MCP** is a general-purpose browser driver. Its tool list is long: clicking, typing, filling forms, tabs, network requests, console messages, cookies and storage, tracing, video and PDF saving. If the job is "go through this flow and check it works", especially in more than one browser, this is the one built for it.' },
      { h2: 'The token cost question', id: 'tokens' },
      { p: 'Both projects now point to command-line versions as an alternative to MCP. Playwright\'s README says coding agents increasingly favor a CLI with skills because it avoids loading large tool lists and long page outlines into the model\'s working memory, and that MCP stays useful for long-running or exploratory work. Chrome DevTools\' README ships a CLI and a "slim" mode with fewer tools for basic browser tasks. If your agent is running out of room, see [how to reduce MCP context use](/guides/reduce-mcp-context-claude-code/).' },
      { h2: 'Setting each one up', id: 'setup' },
      { p: 'Both take the standard `mcpServers` block that most agent apps accept. Add one or both:' },
      { code: '{\n  "mcpServers": {\n    "chrome-devtools": {\n      "command": "npx",\n      "args": ["-y", "chrome-devtools-mcp@latest"]\n    },\n    "playwright": {\n      "command": "npx",\n      "args": ["@playwright/mcp@latest"]\n    }\n  }\n}', lang: 'json', caption: 'Both servers in one mcp.json (check your app\'s docs for where the file lives)' },
      { p: 'Chrome DevTools MCP starts the browser the first time your agent uses a tool that needs it, not when the server connects. Full walkthroughs and fixes: [Chrome DevTools MCP setup](/guides/chrome-devtools-mcp-server-setup/) and [Playwright MCP setup](/guides/playwright-mcp-server-setup/).' },
      { h2: 'A safety note for both', id: 'safety' },
      { p: 'Both give your agent control of a browser. Chrome DevTools MCP\'s README warns that it exposes the browser\'s content to your agent, so avoid sharing anything sensitive. With Playwright\'s persistent profile, logged-in sessions stay saved on disk. Use a fresh or isolated profile for anything involving real accounts.' },
    ],
    faq: [
      { q: 'Is Chrome DevTools MCP better than Playwright MCP?', a: 'Neither is better overall. Chrome DevTools MCP is aimed at debugging and performance in Chrome. Playwright MCP is aimed at general browser automation and works with more browsers.' },
      { q: 'Can I use both at once?', a: 'Yes. They use different server names in the config ("chrome-devtools" and "playwright"), so you can add both to the same agent.' },
      { q: 'Does Playwright MCP work with Firefox and Safari?', a: 'Its README lists chrome, firefox, webkit and msedge as values for the --browser option. WebKit is the engine Safari is built on.' },
      { q: 'Does Chrome DevTools MCP work with Edge, Brave or Arc?', a: 'Its README says it officially supports Google Chrome and Chrome for Testing only. Other Chromium-based browsers may work, but that is not guaranteed.' },
      { q: 'Do they send my data anywhere?', a: 'Chrome DevTools MCP collects usage statistics by default and its performance tools may send trace URLs to the Chrome UX Report API; both can be turned off with flags. Check each project\'s README for the current options.' },
    ],
    sources: [
      { label: 'Chrome DevTools MCP README (GitHub)', url: 'https://github.com/ChromeDevTools/chrome-devtools-mcp' },
      { label: 'Chrome for Developers: Chrome DevTools for agents', url: 'https://developer.chrome.com/docs/devtools/agents' },
      { label: 'Playwright MCP README (GitHub)', url: 'https://github.com/microsoft/playwright-mcp' },
      { label: 'Playwright docs: MCP', url: 'https://playwright.dev/docs/getting-started-mcp' },
    ],
    guides: ['chrome-devtools-mcp-server-setup', 'playwright-mcp-server-setup', 'reduce-mcp-context-claude-code', 'add-mcp-server-to-cursor'],
    listings: ['chrome-devtools-mcp', 'playwright-mcp'],
    more: ['claude-code-vs-cursor', 'cline-vs-kilo-code', 'gemini-cli-vs-antigravity-cli'],
  },
  // ───────────────────────── 3. Cline vs Kilo Code
  {
    slug: 'cline-vs-kilo-code',
    title: 'Cline vs Kilo Code: Which Open-Source Coding Agent (2026)',
    h1: 'Cline vs Kilo Code',
    description: 'Cline vs Kilo Code: two open-source AI coding agents for VS Code, JetBrains and the terminal. Install, modes, rules, MCP config, models, pricing and licenses, from the official docs.',
    published: CHECKED, updated: CHECKED,
    a: { name: 'Cline', short: 'Cline' }, b: { name: 'Kilo Code', short: 'Kilo Code' },
    intro: 'Cline and Kilo Code are both open-source coding agents that run in your editor or terminal and let you bring the AI model of your choice. They look alike on the surface. The differences are in the extras: how you pay for models, how you configure them and what else each one offers.',
    pickA: [
      'You want a desktop app, a Kanban board for running agents in parallel, or a software kit (SDK) for building your own agents on the same engine.',
      'You like a clear Plan mode then Act mode flow with approval for every edit and command.',
      'You want your existing rules files (`.cursorrules`, `.windsurfrules`, `AGENTS.md`) picked up automatically.',
    ],
    pickB: [
      'You want a ready-made set of agents (Code, Plan, Ask, Debug) plus the ability to add your own.',
      'You want to switch between hundreds of models at the provider\'s own price through one account, or try free models first.',
      'You want a cloud agent and automated pull request reviews from the same company.',
    ],
    bottomLine: 'Both are free to start and you pay for the AI model use, not the tool. The practical test is to install both in the same project and try the same small task.',
    rows: [
      { label: 'Made by', a: 'Cline Bot Inc.', b: 'Kilo Code (the `Kilo-Org/kilocode` repository). Its CLI is a fork of OpenCode, per its README.' },
      { label: 'License', a: 'Apache-2.0 (the JetBrains plugin is not open-sourced).', b: 'MIT.' },
      { label: 'Where it runs', a: 'VS Code, JetBrains, a command-line app, a desktop app for macOS and Windows, and an SDK.', b: 'VS Code, JetBrains, a command-line app and a cloud agent on the web.' },
      { label: 'Command-line install', a: '`npm install -g cline` (needs Node.js 20 or newer).', b: '`npm install -g @kilocode/cli`, or a curl script, Homebrew or a download. Then run `kilo`.' },
      { label: 'How it works', a: 'Plan mode to explore and agree a plan, then Act mode to do it. Every file edit and command needs your approval unless you turn on auto-approve. Edits are saved as checkpoints you can undo.', b: 'Switchable agents: Code, Plan, Ask and Debug, plus custom ones. `kilo run --auto` skips prompts for CI, which its README says to use only in trusted environments.' },
      { label: 'Project rules', a: '`.clinerules/` or `.cline/rules/`. It also picks up `.cursorrules`, `.windsurfrules` and `AGENTS.md`.', b: 'Rule files listed under `instructions` in `kilo.jsonc`, or placed in `.kilo/rules/`. Older `.kilocode/rules/` folders still work. `AGENTS.md` is supported.' },
      { label: 'MCP servers', a: 'A settings JSON file (`mcpServers`) edited from the panel, or the `cline mcp` command in the terminal.', b: 'The `mcp` section of `kilo.jsonc`, either in `~/.config/kilo/` or in your project. Entries are `local` or `remote`.' },
      { label: 'Models', a: 'Many providers (Anthropic, OpenAI, Google, OpenRouter, AWS Bedrock, Ollama, LM Studio and any OpenAI-compatible API). Use its own provider, bring your own key, or a flat monthly subscription.', b: '500+ models through the Kilo Gateway at the provider\'s rate with no markup, your own keys, local models, or an "Auto Free" tier that routes to free models.' },
      { label: 'Plans (checked ' + CHECKED_LABEL + ')', a: 'The open-source extension and CLI are free for individuals; you pay for AI use. Its docs list a flat ClinePass subscription at $9.99 a month. Enterprise is custom-priced.', b: 'Free for individuals; usage billed separately. Teams is $15 per user per month. Kilo Pass credit subscriptions start at $19 a month. Enterprise adds single sign-on and audit logs.' },
    ],
    blocks: [
      { h2: 'The same idea, set up differently', id: 'idea' },
      { p: 'Both agents read your project, propose changes, run commands and use MCP servers to reach outside tools. Neither locks you to one AI company. So the choice usually comes down to how you want to pay for models and which setup style you prefer.' },
      { h2: 'Paying for the AI', id: 'models' },
      { p: 'Neither tool charges for the software itself on an individual plan. You pay for the AI model, and the two have different routes. Cline\'s docs describe three: its own provider with pay-as-you-go billing, a flat monthly ClinePass, or your own API key. Kilo\'s pricing page describes a similar spread: free or local models, your own keys, the Kilo Gateway at exact provider rates, or a monthly Kilo Pass that adds bonus credits.' },
      { note: '**About free models:** Kilo\'s docs warn that its Auto Free tier may route your requests to providers that log prompts and outputs to improve their services, and say not to submit personal or confidential data. Read the current data notes before using any free model on private code.' },
      { h2: 'Rules and project instructions', id: 'rules' },
      { p: 'Both read plain Markdown rule files in your project. Cline looks in `.clinerules/` or `.cline/rules/` and automatically detects rule files made for other tools. Kilo points to rule files from its `kilo.jsonc` settings file or its `.kilo/rules/` folder. If you want one file that other tools read as well, use `AGENTS.md`; our [Cursor rules vs AGENTS.md](/guides/cursor-rules-vs-agents-md/) guide explains it.' },
      { h2: 'Adding an MCP server to each', id: 'mcp' },
      { p: 'The same Playwright MCP server, in each tool\'s own format:' },
      { code: '{\n  "mcpServers": {\n    "playwright": {\n      "type": "stdio",\n      "command": "npx",\n      "args": ["-y", "@playwright/mcp@latest"]\n    }\n  }\n}', lang: 'json', caption: 'Cline: cline_mcp_settings.json (shape from Playwright\'s README)' },
      { code: '{\n  "mcp": {\n    "playwright": {\n      "type": "local",\n      "command": ["npx", "-y", "@playwright/mcp@latest"]\n    }\n  }\n}', lang: 'json', caption: 'Kilo Code: kilo.jsonc (format from Kilo\'s MCP docs)' },
      { p: 'Setup walkthroughs for each: [Cline setup](/guides/cline-setup/) and [Kilo Code setup](/guides/kilo-code-setup/).' },
      { h2: 'Teams and companies', id: 'teams' },
      { p: 'For individuals the choice is mostly about taste. For organizations, Cline\'s Enterprise plan lists single sign-on, role-based access, audit logs and similar controls, and Kilo\'s Teams plan adds shared custom agents and centralized billing, with Enterprise on top for audit logs and single sign-on. Cline\'s pricing page groups its JetBrains extension with the Enterprise features, so confirm which plan you need if JetBrains is your main editor.' },
    ],
    faq: [
      { q: 'Are Cline and Kilo Code free?', a: 'Both are free to start. You pay the AI provider for the model use, or use the free or local options each one offers. Teams and Enterprise plans cost extra.' },
      { q: 'Which has more models?', a: 'Kilo says 500+ models through its gateway. Cline supports many providers, including OpenRouter, so the real difference is mostly in how you pay, not what you can reach.' },
      { q: 'Do they both work in JetBrains?', a: 'Both list a JetBrains plugin. Cline\'s plugin is closed source, and its pricing page lists the JetBrains extension under Enterprise features.' },
      { q: 'Can I use my existing AGENTS.md or Cursor rules?', a: 'Cline reads `AGENTS.md`, `.cursorrules` and `.windsurfrules` automatically. Kilo supports `AGENTS.md`.' },
      { q: 'Which one is safer to let run on its own?', a: 'Both ask for approval by default and both have an auto-approve option. Turn it on only for trusted projects and review what it is allowed to do first.' },
    ],
    sources: [
      { label: 'Cline on GitHub (README, Apache-2.0)', url: 'https://github.com/cline/cline' },
      { label: 'Cline docs: Overview', url: 'https://docs.cline.bot/' },
      { label: 'Cline docs: Installing Cline', url: 'https://docs.cline.bot/getting-started/installing-cline' },
      { label: 'Cline docs: Rules', url: 'https://docs.cline.bot/customization/cline-rules' },
      { label: 'Cline docs: MCP', url: 'https://docs.cline.bot/mcp/mcp-overview' },
      { label: 'Cline pricing', url: 'https://cline.bot/pricing' },
      { label: 'Kilo Code on GitHub (README, MIT)', url: 'https://github.com/Kilo-Org/kilocode' },
      { label: 'Kilo docs: Custom rules', url: 'https://kilo.ai/docs/customize/custom-rules' },
      { label: 'Kilo docs: Using MCP in Kilo Code', url: 'https://kilo.ai/docs/automate/mcp/using-in-kilo-code' },
      { label: 'Kilo docs: Using Kilo for free', url: 'https://kilo.ai/docs/getting-started/using-kilo-for-free' },
      { label: 'Kilo pricing', url: 'https://kilo.ai/pricing' },
      { label: 'Playwright MCP README (server config)', url: 'https://github.com/microsoft/playwright-mcp' },
    ],
    guides: ['cline-setup', 'kilo-code-setup', 'cursor-rules-vs-agents-md', 'playwright-mcp-server-setup'],
    listings: ['cline', 'kilo-code'],
    more: ['claude-code-vs-cursor', 'chrome-devtools-mcp-vs-playwright-mcp', 'gemini-cli-vs-antigravity-cli'],
  },
  // ───────────────────────── 4. Gemini CLI vs Antigravity CLI
  {
    slug: 'gemini-cli-vs-antigravity-cli',
    title: 'Gemini CLI vs Antigravity CLI: What Changed (2026)',
    h1: 'Gemini CLI vs Antigravity CLI',
    description: 'Gemini CLI vs Google Antigravity CLI: what changed on June 18, 2026, who each is for now, how to install, and how rules, skills and MCP config differ. From Google\'s own docs.',
    published: CHECKED, updated: CHECKED,
    a: { name: 'Gemini CLI', short: 'Gemini CLI' }, b: { name: 'Antigravity CLI', short: 'Antigravity CLI' },
    intro: 'If you are searching for Gemini CLI because you heard it was Google\'s free terminal coding agent, read this first. Google has moved free and personal-plan access to a newer tool, Antigravity CLI, and Gemini CLI is now kept for organizations on Google Cloud plans.',
    pickA: [
      'Your company has a Gemini Code Assist Standard or Enterprise license, or Code Assist for GitHub on Google Cloud.',
      'You use Gemini CLI with a paid Gemini API key or Vertex AI.',
      'You have scripts and setups built on Gemini CLI and no reason to move yet.',
    ],
    pickB: [
      'You are an individual: Google says free access and Google AI Pro and Ultra moved to Antigravity CLI.',
      'You want multiple agents working in parallel from the terminal.',
      'You want the same agent as Google\'s Antigravity desktop app.',
    ],
    bottomLine: 'For most individuals the answer is Antigravity CLI. Gemini CLI is still maintained, but Google\'s own README says it is for enterprise Code Assist workflows.',
    rows: [
      { label: 'Command', a: '`gemini`', b: '`agy`' },
      { label: 'Who it is for now', a: 'Organizations with Gemini Code Assist Standard or Enterprise, or Code Assist for GitHub on Google Cloud. Also works with paid Gemini API or Vertex AI keys.', b: 'Everyone, per Google\'s announcement: a free individual tier, Google AI Pro and Ultra, and Google Cloud accounts.' },
      { label: 'What happened on 18 June 2026', a: 'Gemini CLI stopped serving requests for Google AI Pro and Ultra and for free individual use, per Google\'s announcement.', b: 'Took over those users. Google\'s announcement said it was available to everyone from 19 May 2026.' },
      { label: 'Install', a: '`npm install -g @google/gemini-cli` (also Homebrew, MacPorts and `npx`).', b: '`curl -fsSL https://antigravity.google/cli/install.sh | bash` on macOS and Linux; a PowerShell command on Windows.' },
      { label: 'Built with', a: 'Open source (Apache-2.0), installed through npm.', b: 'Google says it is built in Go and shares its agent engine with the Antigravity desktop app.' },
      { label: 'Project instructions', a: '`GEMINI.md` (global `~/.gemini/GEMINI.md`).', b: 'Reads the same `GEMINI.md` and `AGENTS.md` files and `~/.gemini/GEMINI.md`; no changes needed.' },
      { label: 'Skills folder', a: '`.gemini/skills/` in a project.', b: '`.agents/skills/` in a project. Move yours if you switch.' },
      { label: 'MCP servers', a: '`mcpServers` in `~/.gemini/settings.json` or the project\'s `.gemini/settings.json`; or `gemini mcp add`.', b: 'A separate `mcp_config.json`: `~/.gemini/config/mcp_config.json` or `.agents/mcp_config.json` in a project. Remote servers use the key `serverUrl`.' },
      { label: 'Extensions and plugins', a: 'Extensions.', b: 'Plugins. `agy plugin import gemini` converts your Gemini CLI extensions.' },
      { label: 'Plans (checked ' + CHECKED_LABEL + ')', a: 'Whatever your organization\'s license or API billing is.', b: 'Individuals: $0 a month with a weekly baseline quota. Google AI Pro and Ultra add bigger quotas. Through Google Cloud, Gemini Enterprise Standard and Plus plans start at $30 per seat per month, or pay as you go.' },
    ],
    blocks: [
      { h2: 'What changed, in plain terms', id: 'what-changed' },
      { p: 'On 19 May 2026 Google announced it was moving its efforts into Antigravity, with a new terminal tool, Antigravity CLI. From 18 June 2026, Gemini CLI and the Gemini Code Assist editor extensions stopped serving requests for Google AI Pro and Ultra subscribers and for people using them free as individuals. Organizations with Gemini Code Assist Standard or Enterprise licenses kept their access, and Gemini CLI stays available with paid Gemini and Gemini Enterprise Agent Platform API keys.' },
      { p: 'Gemini CLI\'s own README now carries the same notice at the top. It also says Gemini CLI is not tuned for the Gemini 4 model series and should not be used to benchmark Gemini models. Google says Antigravity CLI does not have a one-to-one feature match yet, but keeps the main features: agent skills, hooks, subagents and extensions (now called plugins).' },
      { h2: 'Moving from Gemini CLI to Antigravity CLI', id: 'migrate' },
      { p: 'Google\'s migration guide says the first time you run `agy` where old Gemini CLI settings exist, it offers to convert them. Three things to know:' },
      { ul: [
        '**Instructions carry over.** `GEMINI.md` and `AGENTS.md` files keep working as they are.',
        '**Skills move folders.** A project\'s `.gemini/skills/` must be renamed or moved to `.agents/skills/`. Our [Antigravity skills guide](/guides/antigravity-skills-setup/) walks through it.',
        '**MCP servers get their own file.** They move out of `settings.json` into `mcp_config.json`, and a remote server\'s address goes under `serverUrl` instead of `url` or `httpUrl`.',
      ] },
      { code: '{\n  "mcpServers": {\n    "remote-indexer": {\n      "serverUrl": "https://mcp.example.com/sse"\n    }\n  }\n}', lang: 'json', caption: 'Antigravity CLI: .agents/mcp_config.json (shape from Google\'s migration guide, address changed to an example)' },
      { p: 'Still on Gemini CLI? Our [Gemini CLI MCP guide](/guides/add-mcp-server-to-gemini-cli/) covers its own `settings.json` format. Google\'s migration page also mentions a built-in skill that brings over MCP servers, skills, rules and instructions from Claude Code, Codex or Cursor into the Antigravity app.' },
      { h2: 'Where Claude Code fits', id: 'claude-code' },
      { p: 'A lot of people search "Gemini CLI vs Claude Code". The short version: Gemini CLI is now mainly an organization tool on Google Cloud plans, so the fairer rivals for Claude Code are Antigravity CLI, Codex and Grok Build. See [Claude Code vs Cursor (now Grok Build)](/compare/claude-code-vs-cursor/) and our [Codex CLI vs Claude Code](/guides/codex-cli-vs-claude-code/) guide.' },
    ],
    faq: [
      { q: 'Is Gemini CLI still free?', a: 'Not for individuals. Google\'s README says free individual access and Google AI Pro and Ultra moved to Antigravity CLI on 18 June 2026. Antigravity has a $0 a month individual tier with a baseline quota that refreshes weekly.' },
      { q: 'Is Gemini CLI being shut down?', a: 'Google says organizations with Gemini Code Assist Standard or Enterprise licenses keep their access, and that it will continue to support Gemini CLI for them. It did not give an end date in the announcement.' },
      { q: 'What is the Antigravity CLI command?', a: 'It is `agy`. Check it with `agy --version` after installing.' },
      { q: 'Will my Gemini CLI extensions still work?', a: 'Google says extensions become Antigravity plugins. Run `agy plugin import gemini` to convert them. Google also warns that some themes and experimental screens may not carry over.' },
      { q: 'Gemini CLI vs Claude Code: which one should I use?', a: 'If you are an individual, compare Antigravity CLI with Claude Code instead, since Gemini CLI no longer serves personal plans. If your company already pays for Gemini Code Assist on Google Cloud, Gemini CLI is still supported for you.' },
    ],
    sources: [
      { label: 'Google Developers Blog: Transitioning Gemini CLI to Antigravity CLI (19 May 2026)', url: 'https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/' },
      { label: 'Gemini CLI README (GitHub)', url: 'https://github.com/google-gemini/gemini-cli' },
      { label: 'Gemini CLI docs', url: 'https://geminicli.com/docs/' },
      { label: 'Gemini CLI docs: MCP servers', url: 'https://geminicli.com/docs/tools/mcp-server/' },
      { label: 'Antigravity docs: Get started', url: 'https://antigravity.google/docs/cli' },
      { label: 'Antigravity docs: Migrating from Gemini CLI', url: 'https://antigravity.google/docs/cli/gcli-migration' },
      { label: 'Antigravity CLI product page', url: 'https://antigravity.google/product/antigravity-cli' },
      { label: 'Antigravity pricing', url: 'https://antigravity.google/pricing' },
    ],
    guides: ['add-mcp-server-to-gemini-cli', 'antigravity-skills-setup', 'codex-cli-vs-claude-code'],
    listings: [],
    more: ['claude-code-vs-cursor', 'cline-vs-kilo-code', 'chrome-devtools-mcp-vs-playwright-mcp'],
  },
];

export const COMPARES = COMPARISONS_LONG;
export const getCompare = (slug: string) => COMPARES.find(c => c.slug === slug);
export const comparePath = (slug: string) => '/compare/' + slug + '/';
/** Comparison pages that mention a guide or a listing, for the "Compared" cards on those pages. */
export const comparesForGuide = (slug: string) => COMPARES.filter(c => c.guides.includes(slug));
export const comparesForListing = (slug: string) => COMPARES.filter(c => c.listings.includes(slug));
