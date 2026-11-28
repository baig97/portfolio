# Portfolio design guide

Studio Blue is the shared visual direction for Abdullah Baig’s portfolio. Use plain language and put the work in view early. Visitors should be able to understand what Abdullah builds, see an example, and find a way to get in touch.

## Page guides

- [Landing page](home.md) covers the introduction, selected work, contact, and the featured scroll effect.
- [Project pages](project.md) covers case-study structure and the sections each project can arrange.

Add a page guide here as the site grows. The page guides describe the Studio Blue implementation. Use them when updating the portfolio or adding work.

The project-root DESIGN.md records the shared Impeccable design context.

## Palette

The palette lives in [global.css](../src/styles/global.css). Use the semantic Tailwind and shadcn roles in components and the shared CSS variables in site-level rules.

| Color | Value | CSS variable | Use |
| --- | --- | --- | --- |
| Chalk | `#F4F6FA` | `--site-background` | Site canvas |
| Navy | `#17294A` | `--site-foreground` | Headlines and main text |
| Cobalt | `#2348CB` | `--site-primary` | Primary actions, links, and focus rings |
| Periwinkle | `#DCE5FF` | `--site-muted` | Tinted sections and media framing |
| White | `#FFFFFF` | `--site-surface` | Raised surfaces and text on Cobalt buttons |
| Slate | `#465574` | `--site-muted-foreground` | Secondary text and captions |
| Divider | `#CCD5E5` | `--site-border` | Dividers and supporting borders |
| Dark Navy | `#101A30` | `--site-video-background` | Video backdrop |

When changing the palette, also check the browser theme color and favicon. Keep the artwork’s own palette inside the media frame.

## Type and layout

Use Avenir Next for display type when available, with Geist and then system sans-serif as fallbacks. Use Geist for body copy, navigation, buttons, and captions. Use sentence case and let size and weight establish hierarchy. Keep body copy at a comfortable reading width of roughly 65–70 characters.

Use a centered content width up to 70rem with at least 20px side gutters on narrow screens. Use an 8px spacing rhythm with 4px increments for closely related elements. Allow wider gutters and more space between sections as the viewport grows. Use one heading per section and reserve wide layouts for media that benefits from the space.

Keep complete screenshots, comparison images, and videos at their source aspect ratios. Give images useful alt text and add visible captions when the surrounding copy does not explain what to look at.

## Motion

Keep navigation, headings, and controls stable. Animate changes in the shopping results when the visitor submits a prompt. On the homepage, let each full case-study card replace the previous one in a shared frame. Use brief color or underline feedback on links and buttons. Use native document scrolling. Pin the selected-work frame only while its cards fit the viewport, and release it after the last card.

Check React Bits for a matching effect first. Use Motion when a custom transition is needed. With reduced motion enabled or JavaScript unavailable, show the final layout and keep all text, links, and media controls available.

[Mixpanel motion reference](https://mixpanel.com/home/) · [React Bits component library](https://reactbits.dev/get-started/introduction)
