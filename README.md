<p align="center">
  <a href="https://thedesignprint.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/wordmark-dark.png">
      <img src="assets/wordmark-light.png" alt="designprint" width="320">
    </picture>
  </a>
</p>

<p align="center">The design and print shop for your agent.</p>

<p align="center">
  <a href="https://github.com/thedesignprint/designprint/releases"><img src="https://img.shields.io/github/v/release/thedesignprint/designprint?label=version" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <a href="https://thedesignprint.com/mcp"><img src="https://img.shields.io/badge/MCP-thedesignprint.com%2Fmcp-0E1B2C" alt="MCP server"></a>
</p>

Design and print from **Claude**, **ChatGPT** or any AI assistant. We print it and ship it to your door.

- **Templates from our own library** for business cards, flyers, postcards, posters, brochures, menus, invitations, stationery and tickets. They load right in your chat, and you see the one you pick with your details on it before you open it in the editor.
- **Or have your agent design one.** Anything made in the chat, or your own image, is printed at the exact size you ask for.
- **One link** to check the proof and pay. Nothing is printed until you pay.
- Sign in once; your designs and orders are kept in your account. No API key needed.
- Ships within the United States.

## Use it in Claude

<a href="https://claude.ai/plugins/id/4c1148c5-ddf7-4862-93ee-1604d0ce1301%40anthropic-plugin-directory"><img src="https://img.shields.io/badge/Add_to_Claude-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Add to Claude" height="36"></a>

Works on claude.ai, the Claude desktop app and Claude mobile.

1. Click **Add to Claude** above. It opens Designprint in Claude's plugin directory.
2. Click **Add**, then **Connect**.
3. In a chat, ask for what you want printed: *"Show me flyer templates for my bakery."*

Adding it by hand: **Settings → Connectors → Add custom connector**, name it `Designprint` and paste `https://thedesignprint.com/mcp`.

## Use it in ChatGPT

<a href="https://chatgpt.com/#settings/Connectors"><img src="https://img.shields.io/badge/Open_ChatGPT_settings-000000?style=for-the-badge&logo=openai&logoColor=white" alt="Open ChatGPT settings" height="36"></a>

1. Click **Open ChatGPT settings** above, or open **Settings → Apps & Connectors** in ChatGPT.
2. Under **Advanced settings**, turn on **Developer mode**.
3. Click **Create**, name it `Designprint`, paste `https://thedesignprint.com/mcp` and save.
4. In a new chat, pick Designprint from the **+** menu and ask: *"Make business cards for me."*

## Other apps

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

**Any other AI assistant**

Add a connector or MCP server with this address: `https://thedesignprint.com/mcp`

## Tools

| Tool | What it does |
| --- | --- |
| `show_templates` | Shows print templates to choose from for a product and purpose |
| `open_template` | Puts the user's details on the chosen template: a picture of the design in the chat and a link to the editor |
| `print_design` | Prints a design the user already has: a file, an image or HTML made in the chat |
| `show_card_designs` | Shows business card designs to choose from |
| `create_business_card` | Designs business cards from details in the chat and returns a link to order |
| `update_business_card` | Changes a business card |
| `get_business_card` | Looks at a business card |
| `check_order` | Checks whether an order was paid and returns its status page |

## Privacy

Designs are made from what you share in the chat, such as the name and details on a business card. Payment and shipping details are entered on the Designprint checkout page, not in the chat. See the [privacy policy](https://thedesignprint.com/privacy).

## Try it

- "Show me flyer templates for my bakery."
- "Design a poster for our Saturday market and print 20."
- "Make business cards for me: Sam Lee, baker, (555) 010-0199."

## Links

- Website: https://thedesignprint.com
- Instructions for agents: https://thedesignprint.com/skill.md
- Support and questions: https://thedesignprint.com/contact
- Security: see [SECURITY.md](SECURITY.md)
- [Privacy](https://thedesignprint.com/privacy), [terms](https://thedesignprint.com/terms), [refunds](https://thedesignprint.com/refund-policy)

## License

MIT for the files in this repository. The Designprint service has its own [terms](https://thedesignprint.com/terms).
