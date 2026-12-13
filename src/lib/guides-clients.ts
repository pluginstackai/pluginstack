/**
 * Client setup guides for VS Code and Claude Desktop (/guides/<slug>/). Same data shape and rules as guides.ts: every
 * command, path, setting and config snippet must match the sources linked in `sources` (checked on `updated`).
 * Imported into GUIDES in guides.ts.
 */
import type { Guide } from './guides.ts';

/** Join lines into a code-block string (keeps the config snippets readable in source). */
const j = (...lines: string[]) => lines.join('\n');

const DATE = '2026-10-28';

/* ------------------------------------------------------------------------------------------------------------------ */

const vscode: Guide = {
  slug: 'add-mcp-server-to-vs-code',
  title: 'How to add an MCP server to VS Code (mcp-config.json, .mcp.json and fixes)',
  h1: 'How to add an MCP server to VS Code',
  description: 'Add an MCP server to VS Code for GitHub Copilot: the new config files (~/.copilot/mcp-config.json and .mcp.json), guided setup, API keys from environment variables, moving off .vscode/mcp.json, and fixes.',
  published: DATE, updated: '2026-12-09',
  intro: 'VS Code\'s agent can call tools from MCP (Model Context Protocol) servers, for example to drive a browser, read current library docs or query GitHub. Where VS Code stores those servers has changed. New sessions use the Copilot harness, which reads `~/.copilot/mcp-config.json` (just you) and `.mcp.json` at the workspace root (shared). The older `.vscode/mcp.json` and user-profile `mcp.json` belong to the Local harness, which Microsoft says is deprecated and will be removed in February 2027. This guide shows how to add a server in the current files, how to move old servers over, and what to check when the agent can\'t see a server. It is based on Microsoft\'s VS Code documentation and release notes (checked 9 December 2026).',
  quickAnswer: 'To add an MCP server to VS Code, open the Command Palette and run MCP: Add Server (or Chat: Open Customizations, then MCP Servers, then Add Server), pick HTTP if you have a URL or Command (stdio) if you have a command, and give it a server ID. Save it to Copilot Global (`~/.copilot/mcp-config.json`) for just you, or to `.mcp.json` at the workspace root to share it with your team. Then ask the agent to use the server for a small task to confirm it really ran.',
  blocks: [
    { h2: 'Quick answer', id: 'quick-answer' },
    { ol: [
      'With **Copilot** selected in the chat session, open the Command Palette (**Ctrl+Shift+P**, or **Cmd+Shift+P** on macOS) and run **Chat: Open Customizations**. Select **MCP Servers**, then **Add Server** (**+**) in the **User** group. **MCP: Add Server** starts the same guided flow.',
      'Pick **HTTP (HTTP or Server-Sent Events)** if the publisher gave you a URL, or **Command (stdio)** if they gave you a command such as `npx -y @playwright/mcp@latest`.',
      'Give it a unique server ID, such as `playwright`.',
      'Choose where to save it: **Global**, then **Copilot Global**, for just you (saved in `~/.copilot/mcp-config.json`), or workspace-root `.mcp.json` to share it with your team.',
      'Review any trust or sign-in prompts, then ask the agent to use the server for a small task and expand the tool call to confirm it really ran.',
    ] },
    { p: 'Microsoft\'s docs stress the last step: saving a config is not proof the session can use the server. The connection works when a tool from that server is called and returns real output.' },

    { freebie: true },

    { h2: 'Which config file VS Code uses now', id: 'files' },
    { p: 'VS Code now has two agent harnesses, the engine that runs a chat session. The Copilot harness has been the default for new sessions since VS Code 1.143. In the 1.146 release notes (11 November 2026), Microsoft says the older Local harness is deprecated and will be removed in February 2027. Each harness reads MCP servers from different files:' },
    { ul: [
      '**Copilot harness (current):** `~/.copilot/mcp-config.json` for your own servers in every workspace, or `$COPILOT_HOME/mcp-config.json` if you set `COPILOT_HOME`. To share servers with teammates, use `.mcp.json` at the workspace root. Both use a top-level `mcpServers` object, the same shape Cursor and Claude Desktop use, and the Copilot harness reads them directly.',
      '**Local harness (deprecated):** `.vscode/mcp.json` in a workspace, or the `mcp.json` in your VS Code user profile. These use a top-level `servers` object. Microsoft\'s docs say not to use them for new Copilot setups. The Copilot harness doesn\'t read these files directly; VS Code can forward some of their servers to it, but not ones that need `${input:...}` or `${command:...}` values.',
    ] },
    { note: 'Check the top-level key when you copy a config. A `servers` block belongs in `.vscode/mcp.json`; `mcpServers` belongs in `.mcp.json` and `mcp-config.json`.' },

    { h2: 'Option 1: guided setup (Add Server)', id: 'add-server' },
    { p: 'The steps in the quick answer write the file for you. A few extras are worth knowing:' },
    { ul: [
      '**From a package name:** run **MCP: Add Server** and choose **NPM Package**, **Pip Package** or **Docker Image** when available, then enter a name like `@playwright/mcp`. Model assistance generates the config, so review the command, publisher and credential requirements before accepting it.',
      '**From another app:** **Add from another application...** in the same flow imports servers you already configured elsewhere, such as Claude Desktop or Cursor.',
      '**Shared with a team:** the workspace-root `.mcp.json` destination is offered in the guided flow when the experimental `chat.mcp.workspaceRootConfig.enabled` setting is on. Existing `.mcp.json` files still work when it is off, so you can also create the file by hand.',
    ] },

    { h2: 'Option 2: find a server in the Customization Marketplace', id: 'gallery' },
    { ol: [
      'Run **Chat: Open Customizations** from the Command Palette and select **Browse**.',
      'Select **GitHub Feed** from the source menu and search by name or with `@type:mcp`.',
      'Review the publisher, server capabilities and setup requirements, then select **Install** when available.',
    ] },
    { p: 'The Customization Marketplace is in preview, and GitHub Feed is experimental and depends on your organization\'s policy. If you can\'t install from it, add the publisher\'s URL or command instead. You can also run **MCP: Browse MCP Servers** to open server discovery.' },

    { h2: 'Option 3: write the config yourself', id: 'config' },
    { h3: 'Copilot config (.mcp.json or ~/.copilot/mcp-config.json)' },
    { p: 'A local server started with a command, here the [Playwright MCP server](/plugins/playwright-mcp/) (its repository says it needs Node.js 20 or newer). Full setup: [how to set up the Playwright MCP server](/guides/playwright-mcp-server-setup/):' },
    { code: j('{', '  "mcpServers": {', '    "playwright": {', '      "type": "stdio",', '      "command": "npx",', '      "args": ["-y", "@playwright/mcp@latest"],', '      "tools": ["*"]', '    }', '  }', '}'), lang: 'json', caption: '.mcp.json (workspace root) or ~/.copilot/mcp-config.json' },
    { p: '`"tools": ["*"]` makes all of the server\'s tools available. List specific tool names instead to limit them. A remote server only needs its URL. This is the [Context7](/plugins/context7/) endpoint from Microsoft\'s example; check the publisher\'s docs for sign-in and limits (for Context7, see [how to set up Context7 MCP](/guides/context7-mcp-setup/)). For the official GitHub server, including OAuth vs a personal access token, see [how to set up the GitHub MCP server](/guides/github-mcp-server-setup/):' },
    { code: j('{', '  "mcpServers": {', '    "context7": {', '      "type": "http",', '      "url": "https://mcp.context7.com/mcp",', '      "tools": ["*"]', '    }', '  }', '}'), lang: 'json' },
    { p: 'For `type`, use `stdio` for a command, `http` for Streamable HTTP, or `sse` for an older SSE endpoint. Microsoft says to prefer HTTP when the server supports it, and its migration guide says SSE is deprecated. Don\'t copy editor-only fields such as `inputs`, `envFile`, `dev` or `sandboxEnabled` into these files.' },

    { h3: 'Old VS Code format (.vscode/mcp.json)' },
    { p: 'You may still see this format in older tutorials and in server READMEs. It belongs to the deprecated Local harness, so use it only to maintain an existing setup:' },
    { code: j('{', '  "servers": {', '    "playwright": {', '      "type": "stdio",', '      "command": "npx",', '      "args": ["-y", "@playwright/mcp@latest"]', '    }', '  }', '}'), lang: 'json', caption: '.vscode/mcp.json (old format)' },
    { p: 'These files appear as read-only JSON in the Agent Customizations editor, so edit the source file instead. The commands that open them (**MCP: Open User Configuration**, **MCP: Open Workspace Folder MCP Configuration**) open these old files, and `code --add-mcp` adds servers to the old user-profile format, not to the Copilot files:' },
    { code: 'code --add-mcp \'{"name":"playwright","type":"stdio","command":"npx","args":["-y","@playwright/mcp@latest"]}\'', lang: 'bash', caption: 'Adds the server to your VS Code user profile (old VS Code format)' },

    { h2: 'Move servers from .vscode/mcp.json', id: 'migrate' },
    { p: 'VS Code has a migration list (experimental) that moves compatible servers to the Copilot files:' },
    { ul: [
      'Workspace `.vscode/mcp.json` servers go to `.mcp.json` at the workspace root.',
      'User-profile `mcp.json` servers go to `~/.copilot/mcp-config.json` (or `$COPILOT_HOME/mcp-config.json`).',
    ] },
    { p: 'To open it: in the Chat view or Agents window, select **Copilot** as the session target, run **Chat: Open Customizations** from the Command Palette, and select **Migrations**.' },
    { ol: [
      'Expand the **MCP Servers** group for the workspace or your profile.',
      'Select the servers you want to migrate.',
      'Review the source, destination, and any properties the new format can\'t keep.',
      'Select **Migrate**.',
      'Open the destination file and test the server in a Copilot session.',
    ] },
    { p: 'VS Code writes and checks each new entry before removing it from the old file. Servers it can\'t move appear under **Needs manual review**. Some things need a look afterwards:' },
    { ul: [
      'Password inputs, `envFile`, `${command:...}` and `cwd` don\'t migrate automatically. Replace a password prompt with an environment-variable reference (see below).',
      '`${env:NAME}` references become `${NAME}`.',
      'Development mode (`dev`) and per-server sandbox settings are removed.',
      'Whether a server is disabled isn\'t stored in the Copilot files, so check that each server is enabled or disabled as you expect.',
    ] },
    { p: 'The automatic migration removes a server from its old file once the new entry is written and checked, so test the server in a Copilot session afterwards.' },

    { h2: 'API keys and environment variables', id: 'secrets' },
    { p: 'In the Copilot files, reference an environment variable as `${NAME}`, or `${NAME:-default}` for a non-secret default. Use the braces: VS Code\'s client treats a bare `$NAME` as plain text. It works in `command`, `args` and `env` for stdio servers, and in header values for HTTP servers. Set the variable in the environment of the machine that runs the server.' },
    { p: 'Example with the [Brave Search](/plugins/brave-search-mcp/) server (full setup: [Brave Search MCP server setup](/guides/brave-search-mcp-server-setup/)):' },
    { code: j('{', '  "mcpServers": {', '    "brave-search": {', '      "type": "stdio",', '      "command": "npx",', '      "args": ["-y", "@brave/brave-search-mcp-server"],', '      "env": {', '        "BRAVE_API_KEY": "${BRAVE_API_KEY}"', '      },', '      "tools": ["*"]', '    }', '  }', '}'), lang: 'json', caption: '~/.copilot/mcp-config.json' },
    { p: 'The Copilot files don\'t support the old `${input:...}` password prompts or `envFile`. Microsoft\'s advice is to use environment-variable references instead, if that meets your security needs. A server that uses OAuth can ask you to sign in instead; use **Authenticate** in the server\'s actions when it appears. One catch: the form for workspace-root `.mcp.json` rejects `${...}` expressions, so use **Other Properties** in that form to edit the source JSON.' },
    { note: 'Never put a real key in a file you commit. A personal config file is not a secret store either.' },

    { h2: 'Reuse servers from Claude Desktop or Cursor', id: 'discovery' },
    { p: 'The `chat.mcp.discovery.enabled` setting lets VS Code\'s editor pick up servers configured in other apps: Claude Desktop (`claude_desktop_config.json`), Cursor (`~/.cursor/mcp.json` and a workspace `.cursor/mcp.json`), Windsurf and GitHub Copilot CLI (`~/.copilot/mcp-config.json`). Copilot CLI discovery is on by default; the others are off until you enable them. Copilot harness sessions read the GitHub Copilot CLI file (`~/.copilot/mcp-config.json`) on their own, whatever this setting says. You can also import servers with **MCP: Add Server** and **Add from another application...**. Setting up Claude Desktop too? See [how to add an MCP server to Claude Desktop](/guides/add-mcp-server-to-claude-desktop/).' },

    { h2: 'Start, stop and check a server', id: 'manage' },
    { ul: [
      'Run **Chat: Open Customizations**, select **MCP Servers**, and pick a server to edit it. Use its toggle to enable or disable it, or its **...** menu for actions such as **Start Server**, **Stop Server**, **Authenticate**, **Show Output** and **Uninstall**.',
      'Or run **MCP: List Servers**, pick the server, and choose an available action.',
      '**Disable** is not the same as **Stop**: stopping only ends the current run, and a later request can start the server again. A disabled server stays unavailable until you enable it. Disabling doesn\'t change a shared config file.',
    ] },
    { p: 'To test, give the agent a small, harmless task and name the server, for example "Use the Playwright MCP server to open https://example.com and report the page title. Do not change files." Then expand the tool call in the chat and confirm it came from your server and returned the expected result.' },

    { h2: 'Troubleshooting', id: 'troubleshooting' },
    { ul: [
      '**The server doesn\'t appear:** check which harness the session uses, which file the server is in, and that the top-level key matches the file (`mcpServers` in `.mcp.json` and `mcp-config.json`, `servers` in `.vscode/mcp.json`). A server in the old files reaches a Copilot session only if VS Code can forward it.',
      '**A stdio server won\'t start:** open **Show Output** for the server. Check the command, its arguments, and whether the runtime is installed and on `PATH` where the server runs. Run the same command in a terminal to see the real error. On Windows, see [Fix "spawn npx ENOENT"](/guides/fix-spawn-npx-enoent-windows-mcp/); for a server that starts and then exits, see [MCP error -32000](/guides/fix-mcp-error-32000-connection-closed/).',
      '**Workspace servers never start:** workspace `.vscode/mcp.json` and `.mcp.json` follow Workspace Trust, so they don\'t run in Restricted Mode. Review the config before you trust a repository; stdio servers run code on your machine.',
      '**A Docker server exits straight away:** don\'t use `-d`. The container must stay in the foreground so VS Code can talk to it over stdio.',
      '**An HTTP server won\'t connect or sign in:** check the URL and your network, then follow the publisher\'s sign-in steps. In a company, an administrator may limit which MCP servers are allowed, and local config can\'t override that.',
      '**The server runs but the agent never calls it:** check it is enabled and its tools are available in the session, then name the server explicitly in your prompt.',
      '**It works locally but not in a remote session or dev container:** the Copilot user file on your own computer isn\'t sent to a remote host. Put the server in the remote workspace\'s `.mcp.json` or in the Copilot user config on the machine where the harness runs, and install its runtime and credentials there.',
    ] },

    { pack: 'agent-builder-pack', toolName: 'VS Code', why: 'This guide is about connecting servers other people built. If you want to build your own MCP server, the pack has Cursor and Claude Code rules, 2 Claude Code skills, 10 scaffolding prompts for TypeScript or Python, and 12 eval prompt templates. You don\'t need it just to add servers.' },

    { h2: 'FAQ', id: 'faq' },
    { h3: 'Should I use .vscode/mcp.json or .mcp.json?' },
    { p: 'For a new setup, use the Copilot files: `~/.copilot/mcp-config.json` for yourself, or `.mcp.json` at the workspace root to share with a team. Microsoft says not to use `.vscode/mcp.json` or profile `mcp.json` for new Copilot setups, because they belong to the Local harness, which will be removed in February 2027.' },
    { h3: 'Will my servers in .vscode/mcp.json stop working?' },
    { p: 'Microsoft says the Local harness will be removed in February 2027. Until then, VS Code can forward eligible servers from the old files to Copilot sessions, but not servers that need `${input:...}` or `${command:...}` values. Moving them with the migration list puts them in the files the Copilot harness reads directly.' },
    { h3: 'Can I sandbox a server?' },
    { p: 'The per-server sandbox (`sandboxEnabled` and `sandbox`) is part of the old VS Code format, works only on macOS and Linux, and doesn\'t carry over to the Copilot files. The Copilot harness has its own session-level sandbox, set with `chat.agent.sandbox.mcpServers`. Local stdio servers run in it only when local sandboxing and MCP server sandboxing are turned on.' },
    { h3: 'Is it the same setup as Cursor?' },
    { p: 'The Copilot files use the same `mcpServers` shape as Cursor\'s `mcp.json`, but the file locations differ. See [how to add an MCP server to Cursor](/guides/add-mcp-server-to-cursor/).' },
  ],
  related: ['playwright-mcp', 'context7', 'github-mcp-server', 'brave-search-mcp', 'mcp-inspector'],
  sources: [
    { label: 'VS Code docs: Add MCP servers in VS Code', url: 'https://code.visualstudio.com/docs/agent-customization/mcp-servers' },
    { label: 'VS Code docs: MCP configuration reference', url: 'https://code.visualstudio.com/docs/agents/reference/mcp-configuration' },
    { label: 'VS Code docs: Manage and troubleshoot MCP servers', url: 'https://code.visualstudio.com/docs/agents/run/manage-mcp-servers' },
    { label: 'VS Code docs: Migrate customizations to the Copilot harness', url: 'https://code.visualstudio.com/docs/agent-customization/migrate-customizations' },
    { label: 'VS Code 1.146 release notes: Copilot harness and deprecation of the Local harness', url: 'https://code.visualstudio.com/updates/v1_146#_copilot-harness-and-deprecation-of-the-local-harness' },
    { label: 'Playwright MCP repository (requirements)', url: 'https://github.com/microsoft/playwright-mcp' },
    { label: 'Brave Search MCP server repository', url: 'https://github.com/brave/brave-search-mcp-server' },
  ],
};

/* ------------------------------------------------------------------------------------------------------------------ */

const claudeDesktop: Guide = {
  slug: 'add-mcp-server-to-claude-desktop',
  title: 'How to add an MCP server to Claude Desktop (claude_desktop_config.json, extensions, connectors)',
  h1: 'How to add an MCP server to Claude Desktop',
  description: 'Three ways to add an MCP server to Claude Desktop: desktop extensions, claude_desktop_config.json and custom connectors. File paths, a working example, logs and fixes.',
  published: DATE, updated: DATE,
  intro: 'Claude Desktop can use MCP (Model Context Protocol) servers in three ways, and picking the right one saves most of the trouble: one-click **desktop extensions**, local servers you list in **claude_desktop_config.json**, and remote servers added as **custom connectors**. This guide explains when to use each, with the exact paths, a working config and the log files to read when a server will not connect. It is based on Anthropic\'s help center and the official MCP documentation (checked 28 October 2026).',
  quickAnswer: 'How you add an MCP server to Claude Desktop depends on the server. If it is in Anthropic\'s directory, install it as a desktop extension from Settings. If you have a command to run locally, add it under `mcpServers` in `claude_desktop_config.json` and fully quit and reopen Claude Desktop. If you have an https URL for a hosted server, add it as a custom connector under Customize > Connectors instead of putting it in the config file.',
  blocks: [
    { h2: 'Quick answer', id: 'quick-answer' },
    { ul: [
      '**The server is in Anthropic\'s directory:** go to **Settings > Desktop app**, click **Manage** next to Extensions, then **Browse extensions** and **Install**. No JSON and no Node.js install needed.',
      '**You have a command to run locally** (such as `npx -y @modelcontextprotocol/server-filesystem ...`): add it under `mcpServers` in `claude_desktop_config.json`, save, then quit Claude Desktop completely and reopen it.',
      '**You have an https URL for a hosted server:** add it as a custom connector under **Customize > Connectors**, **+ Add**, **Add custom connector**. Don\'t put it in the config file.',
    ] },
    { p: 'To check what is connected, click the **+** button at the bottom of the chat box and open **Connectors**. Each connected server is listed with its tools.' },

    { freebie: true },

    { h2: 'Option 1: desktop extensions', id: 'extensions' },
    { p: 'Desktop extensions are local MCP servers packaged as `.mcpb` files that install like browser extensions. Claude Desktop ships its own Node.js runtime for them, so you don\'t need Node installed, and fields marked sensitive (such as API keys) are stored in your operating system\'s keychain.' },
    { ol: [
      'Open **Settings > Desktop app** and click **Manage** next to Extensions (in the older settings layout: **Settings > Extensions**).',
      'Click **Browse extensions**, pick an Anthropic-reviewed extension and click **Install**.',
      'Fill in any settings it asks for, such as an API key or a folder.',
    ] },
    { p: 'To install an `.mcpb` file someone sent you: on the same page open **Advanced settings**, find the **Extension Developer** section and click **Install Extension...**. Only install files from people you trust. On Team and Enterprise plans an owner can restrict which extensions are allowed.' },

    { h2: 'Option 2: claude_desktop_config.json', id: 'config' },
    { p: 'For any local server that is not packaged as an extension, list it in the config file. Open it from the Claude menu in your system menu bar (not the settings inside the chat window): **Settings...**, then the **Developer** tab, then **Edit Config**. That creates the file if it doesn\'t exist. You can also open it directly:' },
    { ul: [
      '**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`',
      '**Windows:** `%APPDATA%\\Claude\\claude_desktop_config.json`',
      '**Linux:** `~/.config/Claude/claude_desktop_config.json` (or under `$XDG_CONFIG_HOME/Claude/` if that is set; this location is from VS Code\'s documentation, which reads the same file)',
    ] },
    { p: 'This example adds the official [Filesystem server](/plugins/filesystem-mcp/) with access to two folders. Replace the placeholders with absolute paths to those folders on your computer:' },
    { code: j('{', '  "mcpServers": {', '    "filesystem": {', '      "command": "npx",', '      "args": [', '        "-y",', '        "@modelcontextprotocol/server-filesystem",', '        "<absolute-path-to-Desktop>",', '        "<absolute-path-to-Downloads>"', '      ]', '    }', '  }', '}'), lang: 'json', caption: 'macOS' },
    { code: j('{', '  "mcpServers": {', '    "filesystem": {', '      "command": "npx",', '      "args": [', '        "-y",', '        "@modelcontextprotocol/server-filesystem",', '        "C:\\\\Users\\\\username\\\\Desktop",', '        "C:\\\\Users\\\\username\\\\Downloads"', '      ]', '    }', '  }', '}'), lang: 'json', caption: 'Windows (backslashes doubled inside JSON strings)' },
    { p: 'Then quit Claude Desktop fully (not just close the window) and start it again. Servers in this file need their runtime on your machine. From v2 the official TypeScript reference servers, Filesystem included, need Node.js 24 or newer ([what changed](/guides/mcp-reference-servers-v2-whats-changed/)).' },
    { h3: 'Adding more servers and API keys' },
    { p: 'Each server is another entry inside `mcpServers`. Put keys in an `env` object. This uses the [Brave Search](/plugins/brave-search-mcp/) server\'s package and variable name:' },
    { code: j('{', '  "mcpServers": {', '    "filesystem": {', '      "command": "npx",', '      "args": ["-y", "@modelcontextprotocol/server-filesystem", "<absolute-path-to-Desktop>"]', '    },', '    "brave-search": {', '      "command": "npx",', '      "args": ["-y", "@brave/brave-search-mcp-server", "--transport", "stdio"],', '      "env": { "BRAVE_API_KEY": "YOUR_API_KEY_HERE" }', '    }', '  }', '}'), lang: 'json' },
    { p: 'The key sits in the file as plain text, so keep it private. If the server is also available as a desktop extension, that is the safer way to store a key.' },

    { h2: 'Option 3: remote servers as custom connectors', id: 'connectors' },
    { p: 'Hosted servers with an https URL are added to your Claude account rather than to the config file. On Pro and Max: **Customize > Connectors**, **+ Add**, **Add custom connector**, enter a name and the server URL, review the detected sign-in settings, and click **Add**. On Team and Enterprise, an owner adds the connector under **Organization settings > Connectors** first, then each member clicks **Connect**. Free plans can have one custom connector.' },
    { p: 'Two things surprise people. First, Claude connects to a custom connector from Anthropic\'s cloud, not from your computer, so a server on localhost, a VPN or a private network won\'t work unless it is reachable from Anthropic\'s IP ranges. Second, the reverse also holds: servers in `claude_desktop_config.json` run on your machine and aren\'t available in Cowork or on claude.ai. Turn connectors on or off per chat from the **+** button, then **Connectors**.' },

    { h2: 'Check that it works', id: 'check' },
    { ol: [
      'Click **+** at the bottom of the chat box and open **Connectors**. Your server should be listed; open it to see its tools.',
      'Ask for something only that server can do, for example "List the files on my Desktop" for the Filesystem server.',
      'Claude asks before it runs a tool. Read what it wants to do before you approve, and only choose **Allow always** for tools you trust.',
    ] },
    { p: 'Connection status and logs for local servers are also on the Extensions page under **Local MCP servers** (in the older layout, **Settings > Developer**).' },

    { h2: 'Read the logs', id: 'logs' },
    { ul: [
      '**macOS:** `~/Library/Logs/Claude`',
      '**Windows:** `%APPDATA%\\Claude\\logs`',
      '`mcp.log` has general connection messages and failures. `mcp-server-<name>.log` has everything that server printed to stderr, which often includes normal logging, not only errors.',
    ] },
    { code: 'tail -n 20 -f ~/Library/Logs/Claude/mcp*.log', lang: 'bash', caption: 'macOS: show recent MCP logs and follow new lines' },
    { code: 'type "%APPDATA%\\Claude\\logs\\mcp*.log"', lang: 'text', caption: 'Windows (Command Prompt): show recent MCP logs' },

    { h2: 'Troubleshooting', id: 'troubleshooting' },
    { ul: [
      '**The server doesn\'t show up:** quit and reopen Claude Desktop completely, then check the file is valid JSON (a missing comma or an unescaped Windows backslash breaks the whole file) and that every path is absolute.',
      '**It shows up but fails to connect:** run the same command in a terminal, for example `npx -y @modelcontextprotocol/server-filesystem $HOME/Desktop`, and read the error. Then check `mcp-server-<name>.log`. A server that starts and exits at once is covered in [MCP error -32000 "Connection closed"](/guides/fix-mcp-error-32000-connection-closed/).',
      '**Windows: ENOENT error** with `${APPDATA}` in the log: the MCP docs suggest adding `"APPDATA": "C:\\\\Users\\\\<you>\\\\AppData\\\\Roaming\\\\"` to the server\'s `env`, and making sure npm is installed globally (`%APPDATA%\\npm` should exist; if not, run `npm install -g npm`). More fixes in [Fix "spawn npx ENOENT" on Windows](/guides/fix-spawn-npx-enoent-windows-mcp/).',
      '**An extension is installed but its tools are missing:** restart Claude Desktop, then open the extension\'s settings and fill in any required fields, such as the API key or folder.',
      '**A remote URL in the config file does nothing:** add hosted servers as custom connectors (Option 3) instead.',
      '**Research doesn\'t use your server:** Anthropic notes that advanced Research can\'t call tools from local MCP servers.',
    ] },

    { pack: 'agent-builder-pack', toolName: 'Claude Desktop', why: 'Only relevant if you want to build your own MCP server rather than add existing ones: the pack has scaffolding prompts for MCP servers in TypeScript and Python, Claude Code skills for MCP work and eval prompts. You don\'t need it to follow this guide.' },

    { h2: 'FAQ', id: 'faq' },
    { h3: 'Can Claude Code use the servers I set up in Claude Desktop?' },
    { p: 'Yes. `claude mcp add-from-claude-desktop` imports them (on macOS and WSL). See [the best MCP servers for Claude Code](/guides/best-mcp-servers-for-claude-code/).' },
    { h3: 'Can VS Code use them?' },
    { p: 'Yes, if you turn on Claude Desktop as a discovery source in the `chat.mcp.discovery.enabled` setting. See [how to add an MCP server to VS Code](/guides/add-mcp-server-to-vs-code/).' },
    { h3: 'Extension or config file: which should I use?' },
    { p: 'Use an extension when one exists: it installs with a click, brings its own Node.js and keeps keys in your keychain. Use the config file for servers that aren\'t packaged as extensions or when you need a specific command or version.' },
  ],
  related: ['filesystem-mcp', 'brave-search-mcp', 'memory-mcp', 'fetch-mcp', 'mcp-inspector'],
  sources: [
    { label: 'MCP docs: Connect to local MCP servers', url: 'https://modelcontextprotocol.io/docs/develop/connect-local-servers' },
    { label: 'MCP docs: Connect to remote MCP servers', url: 'https://modelcontextprotocol.io/docs/develop/connect-remote-servers' },
    { label: 'Claude Help Center: Getting started with local MCP servers on Claude Desktop', url: 'https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop' },
    { label: 'Claude Help Center: Get started with custom connectors using remote MCP', url: 'https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp' },
    { label: 'VS Code docs: MCP configuration reference (Claude Desktop config locations)', url: 'https://code.visualstudio.com/docs/agents/reference/mcp-configuration' },
    { label: 'Claude Code docs: MCP (add-from-claude-desktop)', url: 'https://code.claude.com/docs/en/mcp' },
  ],
};

export const CLIENT_GUIDES: Guide[] = [vscode, claudeDesktop];
