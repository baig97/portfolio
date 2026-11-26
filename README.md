# Muhammad Abdullah Baig — portfolio

A static Astro portfolio with React and shadcn/ui components styled with Tailwind CSS.

## Local preview

Use Node.js 22.23.4 or later.

```sh
npm ci
npm run dev
```

To check and preview the production output:

```sh
npm run check
npm run build
npm run preview
```

## Design

The [portfolio design guide](design/design.md) covers the Studio Blue theme,
landing page, and case-study layouts.

## Content

Add an MDX file under `src/content/work` with the title, slug, summary, role,
order, cover, and image alt text. Keep slugs unique. Astro generates a case study
at `/work/<slug>/` and lists the projects in ascending order on the homepage and
work index. The cover in frontmatter is used for the project listing.

Compose the case study by placing sections in the MDX body. For example:

```mdx
import Figure from "@/components/case-study/Figure.astro";
import Prose from "@/components/case-study/Prose.astro";
import cover from "@/assets/work/lootmart.png";

<Figure image={cover} alt="LootMart brand artwork" />

<Prose>

## The project

Explain what you built and what happened.

</Prose>
```

Move the figure below the prose to change the reading order. The existing entries
also show how to insert a video, use its native dimensions, and place supporting
text beside it with `SplitMedia`.

The `blog` collection accepts Markdown in `src/content/blog` with `title`, `description`, and `publishedAt`. The first article release should add a blog index, article routes, and a navigation link.

## Deploy to Vercel

Import the repository into your Vercel Pro team. Select the **Astro** framework preset, use `npm run build` as the build command, and publish `dist`. Astro prerenders the pages, case studies, sitemap, and robots file. The output is served as static assets, and the contact form calls EmailJS from the browser.

Set `SITE_URL` to your preferred public HTTPS origin when you attach a custom domain. It drives canonical links, social previews, structured data, and sitemap URLs. Vercel builds otherwise use `VERCEL_PROJECT_PRODUCTION_URL` when system environment variables are exposed. Local builds default to `http://localhost:4321`.

Add the three [EmailJS settings](#message-delivery) to the Vercel build environment for contact delivery. [Astro’s Vercel deployment guide](https://docs.astro.build/en/guides/deploy/vercel/)

## Media

The Piko demo uses a sample catalog and cart. Its keyboard sounds are from
[mccreery on Freesound](https://freesound.org/people/mccreery/sounds/509171/)
under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

## Message delivery

Copy the three public EmailJS settings from `.env.example` into `.env.local` or the hosting build environment. Connect your Gmail service in EmailJS and set the template’s recipient to your inbox. Put `{{message}}` in the body and `{{subject}}` in the subject line. Include `{{page}}` in the body for context. Set the template’s Reply-To field to `{{reply_to}}` to reply to the visitor from Gmail. Restart the dev server or rebuild the static site after changing these settings.

## Related projects

Each work entry can specify an ordered `related` list. Each entry contains a destination `slug` and a short `hook` written for readers of the current case study. These links appear after the contact invitation.
