# AGENTS.md

This repository distributes Designprint to AI agents. Designprint designs and prints business cards: an agent shows a person a few designs with their details on them, makes every change on the one they pick, and gives them one link to order. The repository holds one skill and a set of small manifest files, one per agent host, that all point at the hosted MCP server at `https://thedesignprint.com/mcp`. The server itself lives elsewhere; nothing here runs.

## How it is put together

- `plugin.config.json` is the single source for the name, version, descriptions and links.
- `node scripts/sync.mjs` writes every manifest from it. Never edit a generated manifest by hand.
- `skills/designprint/SKILL.md` is the instruction file agents load. It is written by hand.

Generated files:

| File | Read by |
| --- | --- |
| `plugin.json`, `mcp.json` | The open Agent Plugins format: GitHub Copilot CLI, Codex and other hosts that support it |
| `.claude-plugin/plugin.json`, `agents/claude/.mcp.json` | Claude Code |
| `.claude-plugin/marketplace.json` | Claude Code, Codex and Copilot CLI, as a one-plugin marketplace |
| `.codex-plugin/plugin.json`, `agents/codex/.mcp.json` | Codex versions that read the older layout |
| `.cursor-plugin/plugin.json`, `agents/cursor/mcp.json` | Cursor |
| `claude/` | Claude's plugin directory (see below) |
| `gemini-extension.json` (with `DESIGNPRINT.md`), `mcp_config.json` and the remaining manifest folder at the root | Other agent hosts, each in its own format; `scripts/sync.mjs` shows which file each one reads |
| `server.json` | The official MCP Registry listing |

## Rules

- Keep the skill true to the live service. The tool list on the server is the source of truth: `tools/list` on `https://thedesignprint.com/mcp`. Do not describe a tool, an input or an answer field that the live server does not have.
- Designprint makes business cards only. Name no other product in any text here.
- Do not put prices in any file. Prices come from the tool results and the order page.
- Do not state how many tools or templates there are, and do not list template names. Both change on the server; point at the live list.
- Keep every path inside this folder. Hosts copy the plugin into their own cache, so a path outside it breaks.
- Do not move `skills/`, `agents/`, `assets/` or any manifest.

## The Claude plugin directory

`claude/` is the folder Claude's plugin directory lists. `scripts/sync.mjs` writes it; never edit it by hand. A push to `main` can publish a new version there by itself after an automated check, so push only a version that is ready. The check refuses:

- a change to the connector address: `claude/` keeps `https://thedesignprint.com/mcp` exactly;
- a skill or README in `claude/` with a code block, a shell command, a web address, an email address, the name of a settings file, or words such as "password".

`scripts/sync.mjs` fails on the ones it can see in the Claude copy of the skill.

## Releasing a change

1. Edit `plugin.config.json` or the skill. Raise `version` for any change a user should receive.
2. Run `node scripts/sync.mjs`.
3. Run `node scripts/sync.mjs --check`, `claude plugin validate . --strict` and `claude plugin validate claude --strict`.
4. Commit, tag `v<version>` and push the tag.

Raise `registry.version` only when the registry listing itself changes (its name, description, icon or address), then publish `server.json` with `mcp-publisher publish`.
