# Aaheli's Portfolio

A personal portfolio site for Aaheli, a communication design student in Delhi. It is part playground, part case-study archive.

**Live site:** https://aaheli-portfolio.vercel.app

## What's inside

- **Animated start screen** with a typed greeting
- **A glossy 3D metal cat head**, drawn with a WebGL ray-marching shader that reflects the live halftone dot field
- **Hover sounds** and small interaction sounds across the site
- **"My portfolio" section** with a koi and dot-grid background
- **Skills and Side Quests** sections
- **A small browser cat runner game**
- **About me** page
- **Three case-study pages** built from one template, driven by a single data file
- **Link-preview card and favicon** generated in code (Open Graph and Twitter Card metadata included)
- **Responsive** layout for phone and tablet
- **Respects `prefers-reduced-motion`**, so motion-heavy effects calm down for people who ask for it

## Tech stack

- [Next.js 16](https://nextjs.org/) with the App Router (plain JavaScript)
- React 19
- Plain CSS (`app/styles.css`, `app/project.css`), no UI library
- Canvas 2D and WebGL for the effects
- Fonts: Azeret Mono (body), Big Shoulders Display, and Fuuld (pixel headings, via Adobe Fonts)
- Hosted on Vercel

## Run it locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev        # development server at http://localhost:3000
```

Other commands:

```bash
npm run dev -- -p 3000 -H 127.0.0.1   # bind to a specific port and host
npm run build                         # production build
npm start                             # serve the production build
```

## Project structure

| Path | What it holds |
| --- | --- |
| `app/` | Pages (`page.js`, `about/`, `projects/[id]/`), layout, global and project CSS, and the generated OG image, icons |
| `components/` | React components for the start screen, menu, game, sounds and page sections |
| `lib/` | Canvas and WebGL effects (`cat.js`, `halftone.js`, `koi.js`, ...), audio helpers, and `projects.js` (case-study content) |
| `public/` | Images, sounds and video used on the site |
| `assets/fonts/` | Font files used to draw the generated preview image |

## Deployment

The site is deployed on [Vercel](https://vercel.com/). Every push to the `main` branch triggers a new production deployment automatically.

## Credits and licensing

- The code in this repository is the author's own portfolio code.
- Film and game content, images and sounds belong to their respective makers and owners. They are shown here as case-study material.
- Fonts:
  - Azeret Mono, Big Shoulders Display and Silkscreen are licensed under the SIL Open Font License.
  - Inter is licensed under the SIL Open Font License.
  - Fuuld is licensed through the author's Adobe Fonts account.
- All rights reserved. No open-source licence is granted for the code or the content. Please ask before reusing anything.
