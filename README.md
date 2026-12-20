<p align="center">
  <a href="https://thedesignprint.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/wordmark-dark.png">
      <img src="assets/wordmark-light.png" alt="designprint" width="320">
    </picture>
  </a>
</p>

<p align="center">Business cards, designed and printed, from your agent.</p>

<p align="center">
  <a href="https://github.com/thedesignprint/designprint/releases"><img src="https://img.shields.io/github/v/release/thedesignprint/designprint?label=version" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <a href="https://thedesignprint.com/mcp"><img src="https://img.shields.io/badge/MCP-thedesignprint.com%2Fmcp-0E1B2C" alt="MCP server"></a>
</p>

Design business cards from **Claude**, **ChatGPT** or your coding agent. We print them and deliver them to your door.

- **Designs with your details already on them.** Your agent shows you a few designs from Designprint's own library of 6,000+ business card templates, made by designers, each with your name and details on it. Pick one.
- **Every change stays on your card.** Ask for other words, a photo taken off or another look, and the card you picked changes.
- **Edit, download or order.** Every card comes with a link to change it in the Designprint editor and a link to order it. Ask for a PDF or a picture of it any time.
- **For one person or a whole team.** One design, everyone's own details, one order sent to one address.
- **Order again.** Ask your agent for your orders and order the same cards again from one link.
- Sign in once; your designs and orders are kept in your account. No API key needed.
- We deliver to the US, Canada, the UK, Europe, Australia and New Zealand. Designprint makes business cards only.

## Use it in Claude

<a href="https://claude.ai/plugins/id/4c1148c5-ddf7-4862-93ee-1604d0ce1301%40anthropic-plugin-directory"><img src="https://img.shields.io/badge/Add_to_Claude-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Add to Claude" height="36"></a>

Works on claude.ai, the Claude desktop app and Claude mobile.

1. Click **Add to Claude** above. It opens Designprint in Claude's plugin directory.
2. Click **Add**, then **Connect**, and sign in to Designprint.
3. In a chat, ask: *"Design business cards for my bakery."*

Adding it by hand: **Settings → Connectors → Add custom connector**, name it `Designprint` and paste `https://thedesignprint.com/mcp`.

## Use it in ChatGPT

<a href="https://chatgpt.com/#settings/Connectors"><img src="https://img.shields.io/badge/Open_ChatGPT_settings-000000?style=for-the-badge&logo=openai&logoColor=white" alt="Open ChatGPT settings" height="36"></a>

1. Click **Open ChatGPT settings** above, or open **Settings → Apps & Connectors** in ChatGPT.
2. Under **Advanced settings**, turn on **Developer mode**.
3. Click **Create**, name it `Designprint`, paste `https://thedesignprint.com/mcp` and save.
4. In a new chat, pick Designprint from the **+** menu and ask: *"Make business cards for me."*

## Coding agents

**Claude Code**

```
/plugin marketplace add thedesignprint/designprint
/plugin install designprint@designprint
```

**Codex**

```
codex plugin marketplace add thedesignprint/designprint
codex plugin add designprint@designprint
```

**Cursor**

[<img src="https://cursor.com/deeplink/mcp-install-dark.svg" alt="Add Designprint to Cursor" height="32">](https://cursor.com/en/install-mcp?name=designprint&config=eyJ1cmwiOiJodHRwczovL3RoZWRlc2lnbnByaW50LmNvbS9tY3AifQ==)

**Copilot, Grok and any other agent**

Add a connector or MCP server with this address: `https://thedesignprint.com/mcp`

## Tools

| Tool | What it does |
| --- | --- |
| `design_business_cards` | Shows a few designs with the user's details on them, makes the one they pick and makes every change on it. A made design comes with `url` (the editor), `order_url` (the order page), `picture_url` and `picture_back_url` (its pictures). |
| `design_business_cards_for_team` | Puts everyone's own details on the design they picked and returns one team link (`team_url`), where they check every card and order them all at once. |
| `download_design` | Makes the card's files: a PDF of every side at its exact size (`pdf_url`), or a picture of each side (`png_url`, `png_back_url`). |
| `check_order` | Says whether an order was paid. With no link, it lists the user's latest orders, each with a link to order the same cards again (`order_again_url`). |

The live tool list on the server is always the source of truth.

## Try it

- "Design business cards for my plumbing company."
- "Show me something more modern."
- "Take the photo off the back and print 250."
- "Send me my card as a PDF."
- "Make cards for everyone on my team."

## Privacy

Designs are made from what you share in the chat: the name and details to put on your card. Payment and shipping details are entered on the Designprint order page, not in the chat. See the [privacy policy](https://thedesignprint.com/privacy).

## Links

- Website: https://thedesignprint.com
- Instructions for agents: https://thedesignprint.com/skill.md
- Support and questions: https://thedesignprint.com/contact
- Security: see [SECURITY.md](SECURITY.md)
- [Privacy](https://thedesignprint.com/privacy), [terms](https://thedesignprint.com/terms), [refunds](https://thedesignprint.com/refund-policy)

## License

MIT for the files in this repository. The Designprint service has its own [terms](https://thedesignprint.com/terms).
