# hammadh.dev

Personal site of Hammadh Arquil — software engineer, designer, founder.
Astro + Tailwind v4 + content collections, deployed to Vercel.

## Stack

- **Astro 7**: static site, content collections, share picture and favicons made at build (satori + resvg)
- **Tailwind CSS v4** for the reset, plus plain scoped CSS. One light theme
- **Vercel**: hosting, Analytics, Speed Insights (installs with Yarn 4)

## Local development

```bash
yarn install
yarn dev          # http://localhost:4321
yarn build        # build to ./dist
yarn preview      # preview the build locally
yarn astro check  # type-check pages and components
```

## Repository layout

```
src/
  components/
    BaseHead.astro       Shared <head>: SEO, Open Graph, icons, JSON-LD
    Art.astro            One piece of design work, in the sizes a screen needs
    DesignSet.astro      One piece on /design: its art and its name
    TeamSets.astro       Four teams on /design, picked by their own word "Victory"
    Part.astro           One part of a page: heading left, text and pictures right
    Shot.astro           One product picture: a window, still or loop
    WorkEntry.astro      One product on the home page: icon, name, links, then its pictures
    Stage.astro          The coloured frame those pictures stand in
    BurrowWindow.astro   One Mac window, four recordings
    RequesterWindow.astro  The web app in one window, four screens
    PrayrWindow.astro    The web app and the phone in front of it, four screens
    Victories.astro      One result graphic, four teams
    Choices.astro        The text buttons that swap what a frame shows
  assets/design/         Design work, web copies
  assets/work/           Product screens on the home page
  content/
    blog/                Markdown posts (not on the site, see pages/_blog)
    projects/            MDX case studies
  content.config.ts      Collection loaders + schemas (zod)
  data/                  experience, design work
  lib/brand.ts           Logo mark + icon/PNG helpers used by the generated images
  layouts/Layout.astro   Every page: top bar, page, contact links
  pages/                 Home, design, resume, work/[slug], 404, generated images. A name that starts with _ (blog, uses, rss) is kept out of the build
  scripts/loops.ts       Plays product loops: on screen only, one at a time, with a pause button
  styles/global.css      Tokens, base, shared pieces, prose, print
public/
  images/icons/          Product icons
  images/work/           Stills for product pictures, with a 4:5 one for phones
  video/                 Product loops (H.264, muted)
```

## Adding a filmed picture

Give its `<Shot>` a `still` (and a 4:5 `phoneStill`), plus a `loop` if it moves. A `phoneStill` can
have its own `phoneLoop`; without one, phones keep the still. `startAt` is the second of the loop
that the still shows. Until there is a `still`, `astro dev` shows a grey slot with its ID, and a
build stops with an error that names the missing picture.

## Deployment

Deploys to Vercel as a static site on push to `main`. `vercel.json` redirects old
routes (`/about`, `/contact`, `/work`, `/now`) to the home page. Set the custom domain to
`hammadh.dev` in Vercel project settings.

---

© Hammadh Arquil
