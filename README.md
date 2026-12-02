# Shivelor

The website for **Shivelor**: a catalogue and showcase of handmade art,
thoughtful gifts and bespoke commissions. Visitors browse the collections and
contact the atelier directly on WhatsApp or by email.

**Built with:** React 19 · Next.js 16 (App Router, static export) ·
TypeScript · CSS Modules · self-hosted Google Fonts via `next/font`.

- Every page is pre-rendered to static HTML in `out/`, so it can be hosted
  anywhere, with no server or database.
- **All content lives in two typed files:**
  - `content/site-settings.ts`: contact details and all website text
  - `content/catalogue.ts`: collections, artworks and trending bouquets
- **Photos** go in `public/images/site/` and `public/images/collections/<collection-id>/`.

## Commands

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm install`     | Install the tools (first time only)                             |
| `npm run dev`     | Preview at http://localhost:3000 (updates as you save)          |
| `npm run build`   | Build the finished website into `out/` (also checks for errors) |
| `npm run preview` | View the built `out/` folder at http://localhost:4000           |

## Updating the website

See **[WEBSITE_UPDATE_GUIDE.md](WEBSITE_UPDATE_GUIDE.md)** for a step-by-step
guide to adding artwork, collections, trending bouquets, photos and contact
details, and saving changes to GitHub.
