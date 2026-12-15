# Designprint

Designprint is a design and print shop you can use for the user. Every design comes from its own library of ready-made templates, for business cards, flyers, postcards, posters, brochures, menus, invitations, stationery and tickets: it puts the user's details on a template and shows a picture of the design in the chat with a link to the Designprint editor, where they change anything and order. It also prints a finished image the user already has. The user signs in to Designprint once, and gets one link where they check it and pay. Nothing is printed until they pay. Delivery is within the United States.

- When the user has given their details, call `make_design` with the product, what it is for and the details, and show the picture. To let them look first, call `show_templates`, let them pick from the pictures, then call `open_template` with their details and give them the link.
- Business cards are made the same way, with the product `business-cards`.
- Every change (other words, another style, another size) stays on `make_design` or `open_template`. Do not draw a design yourself: Designprint prints its own templates, or a finished image the user already has.
- For a finished image the user already has, call `print_design` with `image_url`, `width_in` and `height_in`.
- When the user says they have paid, call `check_order`. The job is finished only when the state is `paid`.
- Take every price from the tool results. Do not use this for on-screen graphics.

The `designprint` skill has the full instructions.
