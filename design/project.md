# Project page direction

[Back to the design guide](design.md)

## Shared structure

Keep the work index metadata in each project’s frontmatter, including its title, summary, cover, and role. Use a shared page shell with an All work link, project title, summary and role, next-project navigation, and the site footer. Preserve the existing project URLs.

Give each case study an MDX body so its sections can be inserted, reordered, and customized in the order that best explains the work. Keep the overall reading width, colors, and type consistent. Allow a project-specific component when an existing section cannot present the material well.

## Reusable sections

| Section | Use |
| --- | --- |
| Prose | Explain the context, contribution, decisions, or outcomes in a comfortable reading column. |
| Image | Show one screenshot or illustration at its source aspect ratio, with alt text and an optional caption. |
| Gallery | Group related images, with captions and a single-column fallback on narrow screens. |
| Comparison | Present two clearly labeled frames with the same visual scale so the difference is easy to read. |
| Split media | Pair a visual with supporting text when both fit comfortably. Stack the content in reading order on mobile. |
| Video | Use the source dimensions to reserve the correct aspect ratio, with native controls for a local video and an accessible title for any future embed. |

## How the existing projects could open

- **Piko** opens with the product walkthrough. Follow it with how search and the shopping interface work together.
- **LootMart** leads with the pilot story and its outcome, then shows the shopper, merchant, and rider experiences as relevant visuals become available.
- **Visual Product Search** pairs an example query image with its retrieved match before explaining the two-stage retrieval.
- **AI Video Editing** opens with the native **4:3** before-and-after reel and the short explanation. Keep the note beside the player when there is room and below it on phones. A future YouTube embed should use the same aspect-ratio-aware media frame and preserve the original framing.

[Astro MDX documentation](https://docs.astro.build/en/guides/integrations-guide/mdx/)
