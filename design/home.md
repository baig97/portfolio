# Landing page

[Portfolio design guide](design.md)

## Introduction and shopping demo

The opening pairs Abdullah’s portrait and introduction with a working example of conversational shopping. Give the visitor two direct actions, **View work** and **Contact on Upwork**. React Bits Waves draws a moving field of white lines over the blue background behind Piko. Fade the field toward the introduction so the portrait and type stay clear. A static gradient carries the composition when motion or WebGL is unavailable.

Piko opens with a shopper’s request and three shoes from the sample catalog. Each card uses its own image, store, product name, and price. Keep the conversation, result grid, and suggested reply visually distinct. Submitting the budget request appends a turn to the conversation. Piko replies, the price label changes, Vista Tempo leaves, and the remaining two cards move into place. The shopper can compare their prices or start over. Keep the chat history available as it grows and keep page scrolling under the visitor’s control.

## Selected work

The case studies share one reading position. The project selector stays still above the card. Scrolling forward brings the next sheet up over the previous one, and scrolling back reverses the handoff. Selecting a project jumps directly to its settled state. Each card has its own link to the full story.

- **Piko** pairs a shortlist comparison with beta adoption. The 150+ first-week users belong here.
- **LootMart** pairs the grocery bag from its original artwork with the four-month pilot. Keep its 200+ customers and roughly 20-minute deliveries together.
- **Visual Product Search** places the query photo and retrieved catalog image on either side of an arrow.
- **AI Video Editing** puts the original and edited frames side by side. The full case study contains the native 4:3 reel.

Use the available viewport height to decide whether the tallest card and selector fit. Support the same scroll experience on phones when they fit. Short windows, enlarged type, reduced motion, and JavaScript-free browsing get individually readable cards and native project anchors. In the pinned version, keep the active card’s case-study link accessible by keyboard.

## Capabilities and contact

After the last card releases, explain the three areas Abdullah works in. Use the React Bits Spotlight Card for pointer feedback on this quieter surface. Close with the direct Upwork invitation and a LinkedIn link.

The Mixpanel reference informed the fixed feature selector, change of scene within one frame, and clear boundary between the demonstration and evidence. The local portfolio uses project-specific imagery and ties the outcomes to named case studies. [Mixpanel homepage](https://mixpanel.com/home/)

[React Bits Waves](https://reactbits.dev/backgrounds/waves) · [React Bits Spotlight Card](https://reactbits.dev/components/spotlight-card)
