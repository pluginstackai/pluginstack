/**
 * Guides added 2026-12-09 (/guides/<slug>/): Brave Search MCP setup, cutting MCP context use in Claude Code,
 * and the MCP error -32602 / -32601 fix. Same data shape and rules as guides.ts: every command, path, setting and
 * default must match the sources linked in `sources` (checked on `updated`). Imported into GUIDES in guides.ts.
 */
import type { Guide } from './guides.ts';

/** Join lines into a code-block string (keeps the snippets readable in source). */
const j = (...lines: string[]) => lines.join('\n');

const DATE = '2026-12-09';

/* ------------------------------------------------------------------------------------------------------------------ */

const brave: Guide = {
  slug: 'brave-search-mcp-server-setup',
  title: 'Brave Search MCP server setup: API key, Claude Code, Cursor, VS Code and Codex',
  h1: 'How to set up the Brave Search MCP server',
  description: 'Set up the official Brave Search MCP server: get an API key (and what it costs), add it to Claude Code, Cursor, VS Code, Codex or Claude Desktop, pick which tools load, and fix common errors.',
  published: DATE,
  updated: DATE,
  intro: "The Brave Search MCP server lets your coding agent search the web through the Brave Search API: web pages, news, images, videos, local places, and pre-extracted page content for AI. It is Brave's official server, MIT licensed, published on npm as `@brave/brave-search-mcp-server`. This guide covers the API key and its pricing, the exact setup for each popular app, how to load only the tools you need, and the errors people hit. It was checked against Brave's README and pricing page on 9 December 2026, and the commands were run with version 2.2.0 of the server, Claude Code 2.1.337 and Codex CLI 0.175.0.",
  blocks: [
    { h2: 'Quick answer', id: 'quick-answer' },
    { ol: [
      'Create a Brave Search API key at [brave.com/search/api](https://brave.com/search/api/). Each plan includes $5 of free credit every month; a credit card is required.',
      'Claude Code: `claude mcp add brave-search --env BRAVE_API_KEY=YOUR_KEY -- npx -y @brave/brave-search-mcp-server`',
      'Codex: `codex mcp add brave-search --env BRAVE_API_KEY=YOUR_KEY -- npx -y @brave/brave-search-mcp-server`',
      'Cursor, VS Code and Claude Desktop: add the JSON config shown below.',
      'Ask for a search to test it. A "Connected" status alone doesn\'t prove your key works.',
    ] },
    { freebie: true },

    { h2: 'What the server gives your agent', id: 'tools' },
    { p: 'Version 2.2.0 lists nine tools (we checked with `tools/list`):' },
    { ul: [
      '`brave_web_search`: normal web results, with filters for country, language, freshness and safe search.',
      '`brave_news_search`, `brave_image_search` and `brave_video_search`: news, images and videos.',
      '`brave_local_search` and `brave_place_search`: local businesses and points of interest.',
      '`brave_llm_context`: pre-extracted page content meant for grounding AI answers.',
      '`brave_answers`: a finished, web-grounded answer in one call. It needs the Answers plan.',
      '`brave_summarizer`: deprecated. Brave says it stays available for existing Pro AI subscribers and new setups should use `brave_answers`.',
    ] },
    { p: 'The old package `@modelcontextprotocol/server-brave-search` is not the same thing. npm marks it "Package no longer supported". If an old tutorial tells you to install it, use `@brave/brave-search-mcp-server` instead.' },

    { h2: 'Step 1: get an API key (and what it costs)', id: 'api-key' },
    { ol: [
      'Sign up at [brave.com/search/api](https://brave.com/search/api/).',
      'Choose a plan: **Search** (search results and LLM context) or **Answers** (finished answers, needed for `brave_answers`).',
      'Create the key in the [API dashboard](https://api-dashboard.search.brave.com/app/keys).',
    ] },
    { p: 'Prices on Brave\'s page when we checked (9 December 2026):' },
    { ul: [
      '**Search:** $5 per 1,000 requests, with $5 of free credit every month.',
      '**Answers:** $4 per 1,000 requests plus $5 per million input/output tokens, with $5 of free credit every month.',
      'Billing is prepaid credit, not a subscription. Brave asks for a credit card to prevent abuse and says you are only charged for credits you choose to buy.',
    ] },
    { p: 'Prices change, so check the plan page before you rely on these numbers. Treat the key like a password: don\'t paste it into files you commit to git.' },

    { h2: 'Before you start', id: 'before' },
    { p: 'The usual setup runs the server with `npx`, so you need Node.js installed. Brave also publishes a Docker image (`mcp/brave-search`) if you would rather not install Node.js; the Docker config is further down.' },

    { h2: 'Claude Code', id: 'claude-code' },
    { code: 'claude mcp add brave-search --env BRAVE_API_KEY=YOUR_KEY -- npx -y @brave/brave-search-mcp-server', lang: 'bash' },
    { p: 'Run it in your terminal, not inside a `claude` session. Everything after `--` is the command that starts the server. Keep `--env` after the server name and before `--`. The server is saved for the current project only; add `--scope user` to use it in every project.' },
    { p: 'Check it with `claude mcp get brave-search`. In our test it showed `Status: ✔ Connected`, scope "Local config", and the command `npx -y @brave/brave-search-mcp-server`.' },
    { h3: 'Share it with your team without sharing the key' },
    { p: 'Put the server in a `.mcp.json` file at the project root and read the key from an environment variable. Each person sets `BRAVE_API_KEY` in their own shell:' },
    { code: j('{', '  "mcpServers": {', '    "brave-search": {', '      "type": "stdio",', '      "command": "npx",', '      "args": ["-y", "@brave/brave-search-mcp-server"],', '      "env": {', '        "BRAVE_API_KEY": "${BRAVE_API_KEY}"', '      }', '    }', '  }', '}'), lang: 'json', caption: '.mcp.json' },
    { p: 'If the variable isn\'t set, `claude mcp list` warns `Missing environment variables: BRAVE_API_KEY`. Claude Code asks each person to approve servers from `.mcp.json` the first time. More on scopes and errors: [the best MCP servers for Claude Code](/guides/best-mcp-servers-for-claude-code/).' },

    { h2: 'Codex', id: 'codex' },
    { code: 'codex mcp add brave-search --env BRAVE_API_KEY=YOUR_KEY -- npx -y @brave/brave-search-mcp-server', lang: 'bash' },
    { p: 'Codex saves it to `~/.codex/config.toml`. This is what the command wrote in our test:' },
    { code: j('[mcp_servers.brave-search]', 'command = "npx"', 'args = ["-y", "@brave/brave-search-mcp-server"]', '', '[mcp_servers.brave-search.env]', 'BRAVE_API_KEY = "YOUR_KEY"'), lang: 'text', caption: '~/.codex/config.toml' },
    { p: '`codex mcp list` then shows the server as enabled, with the key hidden as `*****`. More: [how to add an MCP server to Codex](/guides/add-mcp-server-to-codex-config-toml/).' },

    { h2: 'Cursor', id: 'cursor' },
    { p: 'Add this to `~/.cursor/mcp.json` (every project) or `.cursor/mcp.json` (one project). `${env:BRAVE_API_KEY}` reads the key from an environment variable, so the file is safe to commit:' },
    { code: j('{', '  "mcpServers": {', '    "brave-search": {', '      "command": "npx",', '      "args": ["-y", "@brave/brave-search-mcp-server"],', '      "env": {', '        "BRAVE_API_KEY": "${env:BRAVE_API_KEY}"', '      }', '    }', '  }', '}'), lang: 'json', caption: '~/.cursor/mcp.json' },
    { p: 'You can also paste the key itself in place of `${env:BRAVE_API_KEY}` in a file that stays on your machine. More: [how to add an MCP server to Cursor](/guides/add-mcp-server-to-cursor/).' },

    { h2: 'VS Code (GitHub Copilot)', id: 'vscode' },
    { p: 'VS Code\'s current docs say new Copilot setups should use `~/.copilot/mcp-config.json` (your own, every workspace) or `.mcp.json` at the workspace root (shared), both with a top-level `mcpServers` object. You can also add it through **Chat: Open Customizations** → **MCP Servers** → **Add Server**.' },
    { code: j('{', '  "mcpServers": {', '    "brave-search": {', '      "type": "stdio",', '      "command": "npx",', '      "args": ["-y", "@brave/brave-search-mcp-server"],', '      "env": {', '        "BRAVE_API_KEY": "${BRAVE_API_KEY}"', '      },', '      "tools": ["*"]', '    }', '  }', '}'), lang: 'json', caption: '~/.copilot/mcp-config.json' },
    { p: 'Set `BRAVE_API_KEY` in the environment VS Code runs in. Brave\'s README still shows the older `.vscode/mcp.json` format with a password prompt; VS Code now calls that format deprecated for new Copilot setups.' },

    { h2: 'Claude Desktop', id: 'claude-desktop' },
    { p: 'Add this to `claude_desktop_config.json` (the config from Brave\'s README), then restart Claude Desktop. [How to add an MCP server to Claude Desktop](/guides/add-mcp-server-to-claude-desktop/) shows where the file lives.' },
    { code: j('{', '  "mcpServers": {', '    "brave-search": {', '      "command": "npx",', '      "args": ["-y", "@brave/brave-search-mcp-server", "--transport", "stdio"],', '      "env": {', '        "BRAVE_API_KEY": "YOUR_API_KEY_HERE"', '      }', '    }', '  }', '}'), lang: 'json', caption: 'claude_desktop_config.json' },
    { p: 'Since version 2, stdio is the default, so `--transport stdio` is optional. It does no harm.' },

    { h3: 'Using Docker instead of npx' },
    { p: 'Brave\'s README gives this Docker version. The `-e BRAVE_API_KEY` passes the key from the `env` block into the container:' },
    { code: j('{', '  "mcpServers": {', '    "brave-search": {', '      "command": "docker",', '      "args": ["run", "-i", "--rm", "-e", "BRAVE_API_KEY", "docker.io/mcp/brave-search"],', '      "env": {', '        "BRAVE_API_KEY": "YOUR_API_KEY_HERE"', '      }', '    }', '  }', '}'), lang: 'json' },

    { h2: 'Load only the tools you need', id: 'pick-tools' },
    { p: 'Every tool adds a name and description your agent has to carry around. If you only want web search and page content, switch the rest off with `--enabled-tools` (or the `BRAVE_MCP_ENABLED_TOOLS` environment variable, names separated by spaces):' },
    { code: 'claude mcp add brave-search --env BRAVE_API_KEY=YOUR_KEY -- npx -y @brave/brave-search-mcp-server --enabled-tools brave_web_search brave_llm_context', lang: 'bash' },
    { p: 'With that flag, `tools/list` returned only `brave_web_search` and `brave_llm_context` in our test. `--disabled-tools` does the opposite. Use one or the other: the server refuses to start with both. For more ways to keep MCP from filling your context, see [how to stop MCP servers using up context in Claude Code](/guides/reduce-mcp-context-claude-code/).' },

    { h2: 'Running it over HTTP', id: 'http' },
    { p: 'By default the server talks over stdio, which is what the configs above use. To run it as a local web endpoint instead, start it with `--transport http` (or `BRAVE_MCP_TRANSPORT=http`). It listens on `127.0.0.1:8080` by default, and the README\'s scripts use `http://127.0.0.1:8080/mcp`. Brave warns that the HTTP endpoint has no login of its own, so only expose it beyond your own machine on a network you trust.' },

    { h2: 'Check that it works', id: 'check' },
    { p: 'Ask your agent something that needs a search, such as "Search the web for this week\'s Node.js release notes". Don\'t rely on the status alone: in our test the server showed **Connected** in Claude Code even with a made-up key, because the key is only checked when a search runs.' },
    { p: 'To test outside any app, the [MCP Inspector](/guides/how-to-use-mcp-inspector/) CLI can call a tool directly:' },
    { code: j('npx @modelcontextprotocol/inspector --cli -e BRAVE_API_KEY=YOUR_KEY \\', '  --method tools/call --tool-name brave_web_search --tool-arg query=test \\', '  -- npx -y @brave/brave-search-mcp-server'), lang: 'bash' },

    { h2: 'Common errors and fixes', id: 'errors' },
    { h3: '422 SUBSCRIPTION_TOKEN_INVALID' },
    { p: 'The key is wrong, has a stray space, or wasn\'t passed to the server. The tool returns `422` with `"code": "SUBSCRIPTION_TOKEN_INVALID"` and "The provided subscription token is invalid." Copy the key again from the dashboard and check it is in the server\'s own `env` block, not only in your shell.' },
    { h3: 'error: unknown option \'-y\'' },
    { p: 'You ran `claude mcp add brave-search npx -y ...` without the `--`. Claude Code then reads `-y` as its own option. Put `--` before `npx`.' },
    { h3: '"Package no longer supported"' },
    { p: 'You are installing the retired `@modelcontextprotocol/server-brave-search`. Switch the package name to `@brave/brave-search-mcp-server`.' },
    { h3: 'brave_answers fails, but web search works' },
    { p: 'Answers needs the Answers plan. Brave\'s README also notes that a research-mode answer can take minutes, and apps that stop waiting after about 60 seconds may need a lower `research_maximum_number_of_seconds`. See [fix MCP error -32001: Request timed out](/guides/fix-mcp-error-32001-request-timed-out/) for raising timeouts.' },
    { h3: 'Local search returns ordinary web results' },
    { p: 'The README says `brave_local_search` falls back to web search when full local results aren\'t available on your plan.' },
    { h3: '"spawn npx ENOENT" or "Connection closed" on Windows' },
    { p: 'See [fix spawn npx ENOENT on Windows](/guides/fix-spawn-npx-enoent-windows-mcp/) and [fix MCP error -32000](/guides/fix-mcp-error-32000-connection-closed/).' },

    { h2: 'FAQ', id: 'faq' },
    { h3: 'Is the Brave Search MCP server free?' },
    { p: 'The server itself is free and open source (MIT). The Brave Search API behind it is paid per request, but each plan includes $5 of free credit every month, which covers about 1,000 Search requests at $5 per 1,000.' },
    { h3: 'Search plan or Answers plan?' },
    { p: 'Search covers web, news, image, video, local and LLM-context results, and your agent writes the answer itself. Answers gives a finished answer from Brave in one call and is needed for `brave_answers`.' },
    { h3: 'Did version 2 change anything?' },
    { p: 'Yes. Stdio became the default (use `--transport http` for HTTP), and image search stopped returning base64 image data, which Brave says slowed responses and used up context.' },
  ],
  related: ['brave-search-mcp'],
  sources: [
    { label: 'Brave Search MCP Server README (tools, configuration, installation, migration notes; version 2.2.0)', url: 'https://github.com/brave/brave-search-mcp-server' },
    { label: 'Brave Search API: plans and pricing', url: 'https://brave.com/search/api/' },
    { label: 'npm: @brave/brave-search-mcp-server', url: 'https://www.npmjs.com/package/@brave/brave-search-mcp-server' },
    { label: 'npm: @modelcontextprotocol/server-brave-search (marked "Package no longer supported")', url: 'https://www.npmjs.com/package/@modelcontextprotocol/server-brave-search' },
    { label: 'Claude Code docs: Connect Claude Code to tools via MCP (claude mcp add, scopes, .mcp.json variables)', url: 'https://code.claude.com/docs/en/mcp' },
    { label: 'Cursor docs: Model Context Protocol (mcp.json locations, ${env:} variables)', url: 'https://cursor.com/docs/context/mcp' },
    { label: 'VS Code docs: MCP configuration reference (Copilot mcp-config.json and .mcp.json)', url: 'https://code.visualstudio.com/docs/agents/reference/mcp-configuration' },
  ],
};

/* ------------------------------------------------------------------------------------------------------------------ */

const mcpContext: Guide = {
  slug: 'reduce-mcp-context-claude-code',
  title: 'How to stop MCP servers using up context in Claude Code (tool search, /context, fixes)',
  h1: 'How to stop MCP servers using up context in Claude Code',
  description: 'MCP servers eating your Claude Code context window? See what is using it with /context, make sure tool search is on, turn off unused servers, trim tools and big tool results.',
  published: DATE,
  updated: DATE,
  kind: 'Fix',
  intro: "Every MCP server you add to Claude Code can take up room in the context window, the working memory Claude has for your session. Less room means earlier compaction and less space for your code. Claude Code now keeps most of that cost down by default with a feature called tool search, but a few settings switch it off, and big tool results add up on their own. This guide shows how to see what is using your context and the fixes that make a difference. It was checked against Anthropic's Claude Code docs on 9 December 2026 (Claude Code 2.1.337).",
  blocks: [
    { h2: 'Quick answer', id: 'quick-answer' },
    { ol: [
      'Run `/context` in your session to see what is filling the window.',
      'Make sure tool search is on. It is by default; check you haven\'t set `ENABLE_TOOL_SEARCH=false` in your shell or `settings.json`.',
      'Turn off servers you aren\'t using right now: `/mcp disable <server>`, or toggle them in `/mcp`.',
      'Keep servers you only need in one project out of the user scope, so they don\'t load everywhere.',
      'Load fewer tools from big servers (for example GitHub toolsets), and ask tools for smaller results.',
      'For long sessions, use `/compact`, and hand big research jobs to a subagent.',
    ] },
    { freebie: true },

    { h2: 'What MCP actually puts in your context', id: 'what' },
    { ul: [
      '**At the start of a session (with tool search on, the default):** only the tool names and each server\'s instructions. The full tool definitions stay out until Claude needs a tool.',
      '**With tool search off:** every tool\'s full definition loads up front, for every connected server. This is where big setups get expensive.',
      '**Every time a tool runs:** its result goes into the conversation. A single large result can cost more than all the tool names put together.',
    ] },
    { p: 'Anthropic\'s docs say Claude Code has no fixed cap on how many tools a server can have; the practical limit is your context budget.' },

    { h2: 'Step 1: see what is using it', id: 'context' },
    { p: 'Type `/context` in a Claude Code session. It draws your context usage as a colored grid and gives suggestions for context-heavy tools, memory files that have grown too big, and capacity warnings. Use `/context all` to expand the full breakdown.' },
    { p: 'MCP tools marked `(deferred)` or `(loaded on-demand)` are behind tool search and cost very little until used. If you see full MCP tool definitions taking a big share instead, tool search is probably off. Go to Step 2.' },

    { h2: 'Step 2: make sure tool search is on', id: 'tool-search' },
    { p: 'Tool search is on by default. Claude Code turns it off, and loads every MCP tool up front, in these cases:' },
    { ul: [
      '`ENABLE_TOOL_SEARCH=false` is set in your shell or in the `env` block of a `settings.json` file.',
      '`CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS` is set. This keeps tool search off and `ENABLE_TOOL_SEARCH` can\'t override it.',
      'You use a model older than Claude Opus 4, Sonnet 4 and Haiku 4.5 (or older than the 4.5 models on Google Cloud\'s Agent Platform).',
      'Your Microsoft Foundry deployment is hosted on Azure, which rejects tool search.',
      'You denied the `ToolSearch` tool in your permissions, or left it out of `--tools`.',
    ] },
    { p: 'To check, look for these variables in your shell (`echo $ENABLE_TOOL_SEARCH`) and in `~/.claude/settings.json` and your project\'s `.claude/settings.json`. Removing `ENABLE_TOOL_SEARCH`, or setting it to `true`, brings back the default.' },
    { p: 'There is also a middle setting. `ENABLE_TOOL_SEARCH=auto` loads tools up front while their definitions total under 10% of the context window and switches to tool search above that. `auto:5` uses 5% instead.' },
    { code: j('# Default behaviour: tools deferred until needed', 'unset ENABLE_TOOL_SEARCH', '', '# Threshold mode: up front until tools reach 5% of the window', 'ENABLE_TOOL_SEARCH=auto:5 claude'), lang: 'bash' },

    { h2: 'Step 3: check for servers set to load everything', id: 'always-load' },
    { p: 'A server entry with `"alwaysLoad": true` loads all of that server\'s tools into context on every session, whatever the tool search setting. It is meant for a few tools Claude needs on every turn. If you copied it from an example and don\'t need it, remove it.' },
    { p: 'Some server authors mark individual tools to load up front. To keep every tool of a server behind tool search, set `"alwaysLoad": false` in that server\'s entry (Claude Code 2.1.287 or later):' },
    { code: j('{', '  "mcpServers": {', '    "github": {', '      "type": "http",', '      "url": "https://api.githubcopilot.com/mcp/",', '      "alwaysLoad": false', '    }', '  }', '}'), lang: 'json', caption: '.mcp.json (or the server\'s entry in ~/.claude.json)' },

    { h2: 'Step 4: turn off servers you aren\'t using', id: 'disable' },
    { p: 'Even with tool search, each connected server still adds its tool names and instructions. Turn off what you don\'t need for the task at hand:' },
    { code: j('/mcp                       # open the list and toggle servers on or off', '/mcp disable brave-search  # turn one off without opening the list', '/mcp enable brave-search   # turn it back on'), lang: 'text', caption: 'Inside a Claude Code session' },
    { p: 'A disabled server keeps its configuration. Claude Code remembers the choice per project (in `~/.claude.json`), so turning a server off in one project doesn\'t affect the others. To delete a server for good, run `claude mcp remove <name>` in your terminal.' },
    { h3: 'Use the right scope' },
    { p: 'Servers added with `--scope user` load in every project you open. A database server you only use for one app belongs in that project instead: the default local scope (just you) or `--scope project` (shared through `.mcp.json`). Run `claude mcp list` to see what you have.' },
    { h3: 'Start a session with only the servers you choose' },
    { p: 'For a focused session, `--strict-mcp-config` skips the servers in `.mcp.json`, `~/.claude.json` and plugins, and loads only the ones you pass:' },
    { code: 'claude --strict-mcp-config --mcp-config ./mcp.json', lang: 'bash' },

    { h2: 'Step 5: load fewer tools from big servers', id: 'fewer-tools' },
    { p: 'Many servers can switch groups of tools off on their side, which is the cleanest fix for a server with dozens of tools you never use:' },
    { ul: [
      '**GitHub MCP server:** pick only the toolsets you need, such as `repos,issues`. See [GitHub MCP toolsets](/guides/github-mcp-server-setup/).',
      '**Brave Search MCP server:** `--enabled-tools brave_web_search brave_llm_context` loads just those two. See [Brave Search MCP setup](/guides/brave-search-mcp-server-setup/).',
      '**Others:** check the server\'s README for flags like "toolsets", "enabled tools" or "read-only".',
    ] },
    { p: 'Anthropic\'s cost guide also suggests using command-line tools when they exist. Tools like `gh`, `aws`, `gcloud` and `sentry-cli` are more context-efficient than MCP servers because they don\'t add a tool listing at all, and Claude can run them directly.' },

    { h2: 'Step 6: keep big tool results in check', id: 'tool-results' },
    { p: 'Tool results are often the bigger cost. Claude Code\'s limits:' },
    { ul: [
      'It shows a warning when one MCP tool result is over 10,000 tokens.',
      'The default maximum is 25,000 tokens per result, set by `MAX_MCP_OUTPUT_TOKENS`.',
      'A text result over that limit, or longer than 50,000 characters, is saved to a file. The conversation gets the file path instead, and Claude reads the file only if it needs to.',
    ] },
    { p: 'Raising `MAX_MCP_OUTPUT_TOKENS` lets more of each result into your context, so only raise it when a tool truly needs to return more. To use less, ask for narrower results ("top 5 results", "only the error lines", "just the schema for the users table"), or use the tool\'s own limit or filter options.' },

    { h2: 'Step 7: long sessions', id: 'long-sessions' },
    { ul: [
      '`/compact` replaces the conversation so far with a summary. You can add focus instructions, such as `/compact keep the failing test output`.',
      'A subagent does its research in its own separate context window, so large reads stay out of yours; only its summary comes back.',
    ] },

    { h2: 'FAQ', id: 'faq' },
    { h3: 'Should I turn tool search off so Claude sees every tool?' },
    { p: 'Usually not. With tool search, Claude still sees the tool names and searches for a tool when a task needs it. If one server\'s tools are needed on nearly every turn, set `"alwaysLoad": true` on just that server rather than turning tool search off for all of them.' },
    { h3: 'How many MCP servers can I add?' },
    { p: 'Claude Code has no fixed per-server tool cap. The limit is how much context you are willing to spend, which is why tool search and turning off unused servers matter.' },
    { h3: 'Does disabling a server delete it?' },
    { p: 'No. A server toggled off in `/mcp` stays in your config and shows as disabled. `claude mcp remove` is the command that deletes it.' },
    { h3: 'My server is connected but Claude says the tool isn\'t there' },
    { p: 'That is a different problem from context. See [fix MCP error -32602](/guides/fix-mcp-error-32602-invalid-params/) for "Tool not found" and bad-argument errors, and [fix MCP error -32000](/guides/fix-mcp-error-32000-connection-closed/) for servers that drop.' },
  ],
  related: ['claude-code'],
  sources: [
    { label: 'Claude Code docs: MCP (tool search, alwaysLoad, disable a server, scopes, output limits)', url: 'https://code.claude.com/docs/en/mcp' },
    { label: 'Claude Code docs: Environment variables (ENABLE_TOOL_SEARCH, MAX_MCP_OUTPUT_TOKENS)', url: 'https://code.claude.com/docs/en/env-vars' },
    { label: 'Claude Code docs: Commands (/context, /mcp, /compact)', url: 'https://code.claude.com/docs/en/commands' },
    { label: 'Claude Code docs: Manage costs (reduce MCP server overhead)', url: 'https://code.claude.com/docs/en/costs' },
    { label: 'Claude Code docs: Explore the context window (what loads at startup, subagents, compaction)', url: 'https://code.claude.com/docs/en/context-window' },
    { label: 'Claude Code docs: CLI reference (--mcp-config, --strict-mcp-config)', url: 'https://code.claude.com/docs/en/cli-reference' },
  ],
};

/* ------------------------------------------------------------------------------------------------------------------ */

const error32602: Guide = {
  slug: 'fix-mcp-error-32602-invalid-params',
  title: 'Fix "MCP error -32602: Invalid params" (and -32601 Method not found)',
  h1: 'How to fix "MCP error -32602" (Invalid params)',
  description: 'What MCP error -32602 means, how to read "Input validation error: Invalid arguments for tool" and "Tool not found", fixes for null and string arguments, and what -32601 Method not found means.',
  published: DATE,
  updated: DATE,
  kind: 'Fix',
  intro: "\"MCP error -32602\" means an MCP server rejected what it was asked to do: the tool doesn't exist, or the arguments don't match what the tool expects. The server and the connection are usually fine. This guide explains the messages you see, what to do when it's someone else's server, and how to fix it in your own server code, including the optional-field problem that trips up a lot of servers. Every message below was reproduced on 9 December 2026 with the official MCP TypeScript SDK 1.32.2 (and compared with the Python SDK 2.3.0).",
  blocks: [
    { h2: 'Quick answer', id: 'quick-answer' },
    { ol: [
      'Read the end of the message. "at limit" or "at tags" names the argument that was wrong; "Tool X not found" means the tool name is wrong or out of date.',
      'Using someone else\'s server: reconnect it (or restart your app) so the tool list is fresh, update the server, and try the request again with clear values.',
      'Your own server: accept `null` for optional arguments, accept numbers sent as text, and describe limits in the schema (code below).',
      'Seeing -32601 "Method not found" instead? The server doesn\'t support that feature, for example prompts or resources. If its tools work, you can ignore it.',
    ] },
    { freebie: true },

    { h2: 'What -32602 and -32601 mean', id: 'what' },
    { p: 'MCP messages use JSON-RPC 2.0, which defines a few standard error codes:' },
    { ul: [
      '**-32602 Invalid params:** "Invalid method parameter(s)". The request reached the server, but what was sent with it was wrong.',
      '**-32601 Method not found:** "The method does not exist / is not available". The server doesn\'t offer what was asked for.',
    ] },
    { p: 'They are not connection problems. If the server crashed or disconnected, you would see [-32000 "Connection closed"](/guides/fix-mcp-error-32000-connection-closed/); if it was too slow, [-32001 "Request timed out"](/guides/fix-mcp-error-32001-request-timed-out/).' },

    { h2: 'The messages you will see', id: 'messages' },
    { p: 'These are the exact texts from a server built with the TypeScript SDK, which many MCP servers use:' },
    { ul: [
      '`MCP error -32602: Input validation error: Invalid arguments for tool add: Invalid input: expected number, received string at a`: the tool wanted a number and got text.',
      '`... expected number, received null at limit`: an optional argument was sent as `null` instead of being left out.',
      '`... expected array, received string at tags`: a list was sent as a string, such as `"[\\"a\\",\\"b\\"]"`.',
      '`... Too big: expected number to be <=50 at limit`: the value broke a limit in the schema.',
      '`MCP error -32602: Tool subtract not found`: no tool by that name.',
      '`MCP error -32601: Method not found`: for example `prompts/list` sent to a server that only has tools.',
    ] },
    { p: 'The TypeScript SDK sends the -32602 tool messages back as a tool result marked as an error, not as a crash. That matches the MCP spec, which says input validation errors should go back to the model so it can correct itself and retry. In Claude Code, Claude gets that text as the tool\'s error message, so it can correct the call and try again.' },
    { p: 'Servers built with the Python SDK word it differently. In our test, a bad number came back as `Error executing tool add: 1 validation error for addArguments`, an unknown tool as `Unknown tool: nope`, and the Python SDK accepted the text "1" for a number and `null` for an optional argument without complaint.' },

    { h2: 'If it\'s someone else\'s server', id: 'user-fixes' },
    { h3: '"Tool ... not found"' },
    { ul: [
      'The server may have renamed or removed the tool in an update, while your app still has the old list. Reconnect it: in Claude Code run `/mcp reconnect <server>` or restart the session; in other apps, restart the app.',
      'Check what the server really offers. The [MCP Inspector](/guides/how-to-use-mcp-inspector/) lists the tools without any app in the way: `npx @modelcontextprotocol/inspector --cli --method tools/list -- <your server command>`.',
    ] },
    { h3: '"Invalid arguments for tool"' },
    { ul: [
      'Try again with explicit values ("search for X, limit 5"). The model sees the error text too and can correct the call.',
      'Update the server. If your config pins a version (`package@1.2.3`), it stays on that version until you change it, so compare it with the version in the server\'s README.',
      'If the same argument fails every time, report it to the server\'s maintainers with the exact message. A message ending in "received null" is very likely the optional-field problem described below, which only the server can fix.',
    ] },

    { h2: 'If it\'s your own server', id: 'server-fixes' },
    { p: 'The fixes below are for TypeScript servers using Zod schemas, as in the SDK\'s examples. Each was tested with SDK 1.32.2 and Zod 4.' },
    { h3: 'Accept null for optional arguments' },
    { p: 'If a client sends `"limit": null` instead of leaving an optional argument out, `.optional()` rejects it, because it only allows "missing". `.nullish()` allows both:' },
    { code: j("import { z } from 'zod';", '', 'server.registerTool(', "  'search',", '  {', "    description: 'Search the docs',", '    inputSchema: {', '      query: z.string(),', '      limit: z.number().int().min(1).max(50).nullish()', "        .describe('How many results, 1 to 50'),", '    },', '  },', '  async ({ query, limit }) => {', '    const n = limit ?? 10; // default when missing or null', '    // ...', '  },', ');'), lang: 'text', caption: 'TypeScript' },
    { p: 'The schema your server advertises then says `"anyOf": [{"type": "integer", "minimum": 1, "maximum": 50}, {"type": "null"}]`, so clients and models can see that `null` is fine, and the `.describe()` text appears as the argument\'s description. In Python, `limit: int | None = None` does the same job.' },
    { h3: 'Accept numbers sent as text' },
    { p: '`z.coerce.number()` turns `"5"` into `5` before checking it. In our test, `"limit": "5"` passed and arrived as the number 5.' },
    { h3: 'Accept lists sent as a JSON string' },
    { p: 'If a client sends `"tags": "[\\"a\\",\\"b\\"]"`, parse it before checking:' },
    { code: j('const jsonList = <T extends z.ZodTypeAny>(inner: T) =>', '  z.preprocess((v) => {', "    if (typeof v === 'string') { try { return JSON.parse(v); } catch { return v; } }", '    return v;', '  }, inner);', '', '// tags: jsonList(z.array(z.string())).nullish()'), lang: 'text', caption: 'TypeScript' },
    { h3: 'Keep real limits, but explain them' },
    { p: 'Don\'t loosen a limit that protects your server. Say what the limit is in the description, as above, so the model gets it right the first time, and let the error message tell it what went wrong when it doesn\'t.' },
    { h3: 'Tool not found' },
    { p: 'Check the name the client sends against the name you registered (they are case-sensitive), and make sure the tool is registered on the server instance you connect. If your tool list changes while the server runs, clients need to fetch it again; the SDK\'s `McpServer` tells clients it can announce changes (its initialize reply included `"tools": {"listChanged": true}` in our test).' },
    { pack: 'agent-builder-pack', toolName: 'MCP server builders', why: 'Only relevant if you build your own servers: the pack has scaffolding prompts for MCP servers in TypeScript and Python, Claude Code skills for MCP work, and evals. You don\'t need it to fix an error in a server someone else wrote.' },

    { h2: 'Reproduce it yourself', id: 'reproduce' },
    { p: 'The MCP Inspector checks argument types before sending anything (it answered our bad value with "the tool\'s inputSchema declares it a number, and the value does not parse as one"), so it won\'t always show the server\'s own -32602. To see exactly what the server says, send it raw messages. On macOS or Linux, replace `node server.mjs` with your server\'s command:' },
    { code: j("printf '%s\\n' \\", "  '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"initialize\",\"params\":{\"protocolVersion\":\"2025-06-18\",\"capabilities\":{},\"clientInfo\":{\"name\":\"test\",\"version\":\"1\"}}}' \\", "  '{\"jsonrpc\":\"2.0\",\"method\":\"notifications/initialized\"}' \\", "  '{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"add\",\"arguments\":{\"a\":\"1\",\"b\":2}}}' \\", "  '{\"jsonrpc\":\"2.0\",\"id\":3,\"method\":\"prompts/list\"}' \\", '  | node server.mjs'), lang: 'bash' },
    { p: 'With our test server this printed the -32602 "expected number, received string at a" result for request 2 and `{"code":-32601,"message":"Method not found"}` for request 3.' },

    { h2: 'About -32601 Method not found', id: 'method-not-found' },
    { p: 'The server doesn\'t implement the method that was called. Most often it\'s `prompts/list` or `resources/list` sent to a server that only offers tools. That is harmless if the tools work. If it happens for `tools/list` or `tools/call`, the server doesn\'t offer tools at all, so check you are connected to the right server.' },

    { h2: 'FAQ', id: 'faq' },
    { h3: 'Is -32602 a problem with the server or with my app?' },
    { p: 'Usually neither is broken. The server is saying the request didn\'t match its schema. The fix is a clearer request, a fresh tool list, or a more forgiving schema in the server.' },
    { h3: 'Why would an optional argument arrive as null?' },
    { p: 'The message tells you that it did ("received null"), whatever the reason on the client side. A server that accepts null for optional fields avoids the error completely.' },
    { h3: 'Can I turn validation off?' },
    { p: 'You shouldn\'t: the MCP spec says servers must validate all tool inputs. Make the schema accept the shapes you are happy with instead.' },
  ],
  related: ['mcp-inspector', 'fastmcp'],
  sources: [
    { label: 'JSON-RPC 2.0 specification (error codes -32601 and -32602)', url: 'https://www.jsonrpc.org/specification' },
    { label: 'MCP specification: Tools (error handling: protocol errors vs tool execution errors; servers must validate inputs)', url: 'https://modelcontextprotocol.io/specification/latest/server/tools' },
    { label: 'MCP TypeScript SDK (McpServer input validation; version 1.32.2)', url: 'https://github.com/modelcontextprotocol/typescript-sdk' },
    { label: 'MCP Python SDK (version 2.3.0)', url: 'https://github.com/modelcontextprotocol/python-sdk' },
    { label: 'Zod docs: API (optional, nullish, coerce, preprocess, describe)', url: 'https://zod.dev/api' },
    { label: 'Claude Code docs: MCP (error results are passed to Claude; /mcp reconnect)', url: 'https://code.claude.com/docs/en/mcp' },
    { label: 'Inspector README (CLI mode)', url: 'https://github.com/modelcontextprotocol/inspector' },
  ],
};

export const SEARCH_GUIDES: Guide[] = [brave, mcpContext, error32602];
