# Designprint

Print real, physical pieces from a conversation with Claude and have them shipped to you: business cards, flyers, postcards, posters, brochures, menus, invitations, stationery and tickets.

## What you can ask for

- "I need business cards for my bakery." Claude shows ready-made templates with pictures. The one you pick opens in an editor with your own details already on it.
- "Make me a business card: Sam Lee, baker, 555-010-0199." Claude makes a two-sided card from your details right in the chat and shows you both sides.
- "Design a flyer for our Saturday market and print it." Claude designs it, and Designprint prints that design at the exact size you give.
- "Print this poster at 18 x 24 inches." A finished design, or an image at a public link, is printed as it is.

## How ordering works

Every request comes back with a proof you can look at, the price and one link. On that link you check the proof, choose the paper, quantity and shipping, and pay as a guest. There is no account to create and no sign-in. Nothing is printed and nothing is charged until you pay. Afterwards you can ask Claude whether your order went through.

Delivery is within the United States. Designprint is for physical print, not for on-screen graphics such as social posts or slides.

## What this plugin contains

- One skill that tells Claude how to prepare a print order.
- One connector to the Designprint server at https://thedesignprint.com/mcp.

It has no scripts and no hooks, so it runs nothing on your computer. The Designprint server receives only what you give for the order: the details to print on a card, or the design to print. When the connector is not connected, the skill has Claude call the same server over HTTPS. Nothing is sent anywhere else.

## In Claude Code

```
/plugin install designprint --marketplace thedesignprint/designprint
```

## Links

- Website: https://thedesignprint.com
- Help: https://thedesignprint.com/contact
- Privacy: https://thedesignprint.com/terms#privacy
- Terms: https://thedesignprint.com/terms
- Source: https://github.com/thedesignprint/designprint
