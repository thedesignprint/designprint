#!/usr/bin/env node
// Writes every agent's manifest from plugin.config.json, so the name, version,
// descriptions and links can never drift apart between them.
//
//   node scripts/sync.mjs          write the manifests
//   node scripts/sync.mjs --check  fail if a manifest on disk is out of date
//
// Edit plugin.config.json (or skills/), never a generated manifest.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(readFileSync(resolve(root, "plugin.config.json"), "utf8"));
const check = process.argv.includes("--check");

const repoUrl = `https://github.com/${cfg.repo}`;
const { name, displayName, version, license, homepage, author, keywords } = cfg;

// What each host calls a hosted (streamable HTTP) MCP server.
const httpServer = { type: "http", url: cfg.mcpUrl };
// The Claude plugin keeps the address of its approved version: the directory's
// automated review refuses a plugin whose MCP server changed. The site gives
// Claude Code sign-in by link at that address too (frontend/next.config.ts).
const claudeServer = { type: "http", url: cfg.claudeMcpUrl };

// The listing details OpenAI's hosts (Codex, ChatGPT) show for a plugin.
const openaiInterface = {
  displayName,
  shortDescription: cfg.shortDescription,
  longDescription: cfg.longDescription,
  developerName: author.name,
  category: cfg.categories.codex,
  capabilities: ["Interactive", "Read", "Write"],
  websiteURL: homepage,
  supportURL: cfg.links.support,
  privacyPolicyURL: cfg.links.privacy,
  termsOfServiceURL: cfg.links.terms,
  defaultPrompt: cfg.prompts,
  brandColor: cfg.brandColor,
  brandColorDark: cfg.brandColorDark,
  composerIcon: "./assets/logo.png",
  logo: "./assets/logo.png",
};

const files = {
  // Open Agent Plugins format (agent-plugins.org): the shared entry point.
  // Skills are found in skills/, the MCP server in mcp.json, both by convention.
  "plugin.json": {
    $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
    name,
    version,
    description: cfg.description,
    author,
    homepage,
    repository: repoUrl,
    license,
    keywords,
    extensions: { "com.openai": { interface: openaiInterface } },
  },
  "mcp.json": {
    $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
    mcpServers: { [name]: { type: "streamable-http", url: cfg.mcpUrl } },
  },

  // Claude Code.
  ".claude-plugin/plugin.json": {
    name,
    displayName,
    version,
    description: cfg.description,
    author,
    homepage,
    repository: repoUrl,
    license,
    keywords,
    icon: "./assets/logo.png",
    documentationUrl: cfg.links.docs,
    supportUrl: cfg.links.support,
    privacyPolicyUrl: cfg.links.privacy,
    termsOfServiceUrl: cfg.links.terms,
    skills: "./skills/",
    mcpServers: "./agents/claude/.mcp.json",
  },
  "agents/claude/.mcp.json": { mcpServers: { [name]: claudeServer } },
  // A marketplace with this one plugin, so the repo can be added directly.
  // Copilot CLI and the ChatGPT desktop app read this file too.
  ".claude-plugin/marketplace.json": {
    $schema: "https://anthropic.com/claude-code/marketplace.schema.json",
    name,
    owner: { name: author.name, email: author.email },
    metadata: { description: cfg.tagline },
    plugins: [
      {
        name,
        source: "./",
        description: cfg.description,
        category: cfg.categories.claude,
        homepage,
      },
    ],
  },

  // Codex (and ChatGPT), for versions that read the older layout.
  ".codex-plugin/plugin.json": {
    name,
    version,
    description: cfg.description,
    author,
    homepage,
    repository: repoUrl,
    license,
    keywords,
    skills: "./skills/",
    mcpServers: "./agents/codex/.mcp.json",
    interface: openaiInterface,
  },
  "agents/codex/.mcp.json": { mcpServers: { [name]: httpServer } },

  // Cursor.
  ".cursor-plugin/plugin.json": {
    name,
    displayName,
    version,
    description: cfg.tagline,
    // Cursor's schema allows only a name and an email here.
    author: { name: author.name, email: author.email },
    homepage,
    repository: repoUrl,
    license,
    logo: "assets/logo.png",
    keywords,
    category: cfg.categories.cursor,
    tags: ["print", "business-cards", "design", "mcp"],
    skills: "./skills/",
    mcpServers: "./agents/cursor/mcp.json",
  },
  "agents/cursor/mcp.json": { mcpServers: { [name]: httpServer } },

  // An agent host that reads this manifest, and its MCP servers from
  // mcp_config.json at the root.
  ".antigravity-plugin/plugin.json": {
    $schema: "https://antigravity.google/schemas/v1/plugin.json",
    name,
    displayName,
    version,
    description: cfg.description,
    logo: "assets/logo.png",
    suggestedPrompts: cfg.prompts,
    keywords,
    author,
    homepage,
    repository: repoUrl,
    license,
  },
  "mcp_config.json": { mcpServers: { [name]: { serverUrl: cfg.mcpUrl } } },

  // An agent host that reads an extension manifest, with DESIGNPRINT.md as its
  // context file.
  "gemini-extension.json": {
    name,
    version,
    description: cfg.description,
    contextFileName: "DESIGNPRINT.md",
    mcpServers: { [name]: httpServer },
  },

  // The official MCP Registry listing for the hosted server.
  "server.json": {
    $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
    name: cfg.registry.name,
    title: displayName,
    description: cfg.registry.description,
    version: cfg.registry.version,
    websiteUrl: homepage,
    icons: [{ src: cfg.links.icon, mimeType: "image/png", sizes: ["512x512"] }],
    remotes: [{ type: "streamable-http", url: cfg.mcpUrl }],
  },
};

// Claude's plugin directory accepts only the files Claude Code reads (no other
// agents' manifests, no scripts, no SVG). claude/ holds exactly those, and is
// the path submitted to the directory. Never edit claude/ by hand.
const problems = [];

// The directory's automated review warns on manifest fields Claude Code does not
// read, so the claude/ manifest keeps only known fields (privacyPolicyUrl and
// icon are listing fields the directory reads).
{
  const { displayName: _d, documentationUrl: _doc, supportUrl: _s, termsOfServiceUrl: _t, ...claudeManifest } =
    files[".claude-plugin/plugin.json"];
  // The directory's policy check (2026-12) refuses text that names a settings
  // file and refuses email addresses, so the claude/ manifest names no file
  // (Claude Code finds the skills folder and the connector file at the plugin
  // root by itself) and the author has no email. The icon sits where the
  // directory looks for it.
  const { skills: _sk, mcpServers: _m, ...rest } = claudeManifest;
  const { email: _e, ...author } = rest.author;
  files["claude/.claude-plugin/plugin.json"] = { ...rest, author, icon: "./.claude-plugin/icon.png" };
}
files["claude/.mcp.json"] = files["agents/claude/.mcp.json"];
const copies = {
  "claude/.claude-plugin/icon.png": "assets/logo.png",
};

// The Claude copy of the skill: the connector ships inside the plugin, so the
// curl fallback is left out. The directory's policy check refuses shell
// commands that fetch from the network and commands that name a file the
// plugin ships (assets/logo.png), so no such text may appear in claude/.
const claudeSkill = (() => {
  let text = readFileSync(resolve(root, "skills", name, "SKILL.md"), "utf8");
  const swap = (from, to) => {
    if (!text.includes(from)) problems.push(`claude skill: expected text not found: ${from.slice(0, 60)}`);
    text = text.replace(from, to);
  };
  swap("Works through the Designprint MCP tools; the user signs in to Designprint once.", "Works through the Designprint tools that come with this plugin; the user signs in to Designprint once.");
  text = text.replace(/\*\*If the Designprint tools are connected\*\*[\s\S]*?(?=Set `channel`)/, () =>
    "The Designprint tools come with this plugin (tools named `design_business_cards` and so on). Call them directly. The first time, a tool answers with a sign-in link and a short code instead of results: open the link in the user's browser if you can, otherwise give it to them as a link to click; tell them in one short line to sign in and press Connect; then call `wait_for_sign_in`, and when it says they are signed in, repeat the call. Never ask the user to type anything from the sign-in page into the chat. Each tool's input schema lists its current inputs; read it when you are unsure of a field. Do not guess.\n\n");
  // No web addresses anywhere in the Claude skill (policy check, 2026-12).
  text = text.replace(/- A logo must be an https link\.[^\n]*\n  `curl -s --data-binary[^\n]*\n/, () =>
    "- A logo must be a public https link. If the user only has a file, ask them for a public link to their logo.\n");
  text = text.replace(/\n  homepage: [^\n]*/, () => "");
  text = text.replace(/<link href="https:\/\/fonts[^\n]*\n/, () => "");
  text = text.replace(/To send HTML over HTTPS[\s\S]*?```bash[\s\S]*?```\n\n/, () => "");
  swap("Set `channel` to the name of the agent you are running in, for example `claude-code`, `codex` or `cursor`.", "Set `channel` to the name of the app you are running in, for example `claude` or `claude-code`.");
  text = text.replace(/\nFull reference for every input[^\n]*\n/, () => "");
  // The policy check refuses any text change in a plugin whose text has a code
  // block (2026-12-13), so the example page is said in words.
  text = text.replace(/```html\n[\s\S]*?\n```\n/, () =>
    "The page: `html` and `body` with no margin and no padding, set to the finished width and height in inches (for example 5in by 7in); inside them one sheet of that same size with its background, `overflow: hidden` and `position: relative`; and inside the sheet a safe area set 0.35in in from every edge, which holds every text and logo.\n");
  if (/curl|```|logo\.png|npx|wget/.test(text)) problems.push("claude skill still contains a code block, a shell command or the logo file name.");
  if (/password|\$\{|&#/.test(text)) problems.push("claude skill still contains a word or sign the policy check flags.");
  if (/https?:\/\/|www\.|thedesignprint\.com|\.json|API key/.test(text)) problems.push("claude skill still contains a web address, a file name or 'API key'.");
  return text;
})();
// The Claude plugin directory shows this README as the listing's description,
// so it is written for the person deciding whether to add Designprint: what
// they can ask for, how ordering works, and what the plugin contains and sends.
const texts = {
  [`claude/skills/${name}/SKILL.md`]: claudeSkill,
  "claude/README.md": `# ${displayName}

Design business cards in a conversation with Claude, with your own details already on them, and have them printed and delivered.

## What you can ask for

- "I need business cards for my plumbing company." Claude shows you a few designs from ${displayName}'s own library of ${cfg.librarySize}, each with your name and details already on it. Pick the one you like.
- "Change my title to Owner and take the photo off the back." Every change is made on the card you picked.
- "Show me something more modern." Claude shows other designs, again with your details on them.
- "Print 250 of these." Claude gives you one link to order your card. There you choose the paper, how many and the shipping, see the price and pay.
- "Make cards for everyone on my team." One design, everyone's own details, one order sent to one address.
- "Send me my card as a PDF." Claude gives you a PDF or a picture of your card.
- "Order my cards again." Claude finds your last orders and gives you a link to order the same cards.

## How ordering works

You sign in to ${displayName} once, the first time Claude uses it; your designs and orders are kept in your account. Every card comes back as a picture in the chat, with a link to change anything in the ${displayName} editor and a link to order it. Nothing is printed and nothing is charged until you pay. Afterwards you can ask Claude whether your order went through.

${displayName} makes business cards only. We deliver to the US, Canada, the UK, Europe, Australia and New Zealand.

## What this plugin contains

- One skill that tells Claude how to design and order business cards.
- One connector to the ${displayName} server.

It runs nothing on your computer. The ${displayName} server receives only what you give for your cards (the details to put on them) and knows which ${displayName} account you signed in with. Nothing is sent anywhere else.
`,
};

// Limits the hosts enforce. Checked here so a bad edit fails before it ships.
const limit = (label, text, max) => {
  if (text.length > max) problems.push(`${label} is ${text.length} characters; the limit is ${max}.`);
};
limit("registry.description", cfg.registry.description, 100);
limit("shortDescription", cfg.shortDescription, 64);
limit("description", cfg.description, 4000);
if (cfg.prompts.length > 3) problems.push("prompts: at most 3 are allowed.");
if (!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(name)) problems.push("name must be lowercase letters, digits and hyphens.");

const skillPath = resolve(root, "skills", name, "SKILL.md");
if (!existsSync(skillPath)) {
  problems.push(`skills/${name}/SKILL.md is missing.`);
} else {
  const front = /^---\n([\s\S]*?)\n---\n/.exec(readFileSync(skillPath, "utf8"));
  const field = (key) => {
    const line = front ? front[1].split("\n").find((l) => l.startsWith(`${key}:`)) : undefined;
    if (!line) return "";
    const raw = line.slice(key.length + 1).trim();
    return raw.startsWith('"') ? JSON.parse(raw) : raw;
  };
  if (field("name") !== name) problems.push("SKILL.md: name must match its folder name.");
  const description = field("description");
  if (!description) problems.push("SKILL.md: description is missing.");
  limit("SKILL.md description", description, 1024);
  if (/[<>]/.test(description)) problems.push("SKILL.md description must not contain < or >.");
}

// The size of the business card library is the one count the texts may say, in
// exactly the words of cfg.librarySize, once in each text. Every other count of
// templates or designs (another wording of the same number, a search's count,
// a page count) stays out.
{
  const words = cfg.librarySize;
  if (words !== "6,000+ business card templates") problems.push("librarySize must read exactly: 6,000+ business card templates");
  const escaped = words.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+");
  const said = new RegExp(`(?<![\\w,.+])${escaped}\\b`, "g");
  const otherCount = /\b\d[\d,]*\+?\s+(?:[\w-]+\s+){0,2}?(?:templates|designs|layouts)\b|\b(?:thousands|hundreds)\s+of\s+(?:[\w-]+\s+){0,2}?(?:templates|designs|layouts)\b/i;
  const read = (path) => (existsSync(resolve(root, path)) ? readFileSync(resolve(root, path), "utf8") : "");
  const once = {
    "skills SKILL.md": read(`skills/${name}/SKILL.md`),
    "README.md": read("README.md"),
    "DESIGNPRINT.md": read("DESIGNPRINT.md"),
    "description": cfg.description,
    "longDescription": cfg.longDescription,
    "claude/README.md": texts["claude/README.md"],
    "claude skill": claudeSkill,
  };
  const never = {
    tagline: cfg.tagline,
    shortDescription: cfg.shortDescription,
    "registry.description": cfg.registry.description,
    "prompts": cfg.prompts.join("\n"),
    "AGENTS.md": read("AGENTS.md"),
  };
  for (const [label, text] of Object.entries(once)) {
    const n = (text.match(said) || []).length;
    if (n !== 1) problems.push(`${label} says "${words}" ${n} times; it must say it once.`);
  }
  for (const [label, text] of Object.entries({ ...once, ...never })) {
    const m = otherCount.exec(text.replace(said, ""));
    if (m) problems.push(`${label} holds a count other than "${words}": ${m[0]}`);
  }
}

const outputs = Object.entries(files).map(([path, value]) => [path, Buffer.from(JSON.stringify(value, null, 2) + "\n")]);
for (const [path, source] of Object.entries(copies)) {
  if (existsSync(resolve(root, source))) outputs.push([path, readFileSync(resolve(root, source))]);
}
for (const [path, text] of Object.entries(texts)) outputs.push([path, Buffer.from(text)]);

let stale = 0;
for (const [path, next] of outputs) {
  const target = resolve(root, path);
  const current = existsSync(target) ? readFileSync(target) : null;
  if (current && current.equals(next)) continue;
  if (check) {
    stale += 1;
    console.error(`out of date: ${path}`);
  } else {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, next);
    console.log(`wrote ${path}`);
  }
}

for (const problem of problems) console.error(`problem: ${problem}`);
if (stale) console.error("Run `node scripts/sync.mjs` and commit the result.");
if (problems.length || stale) process.exit(1);
console.log(check ? "All manifests are up to date." : "Done.");
