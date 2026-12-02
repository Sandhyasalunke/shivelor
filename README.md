# Shivelor

The website for **Shivelor**: a catalogue and showcase of handmade art,
thoughtful gifts and bespoke commissions. Visitors browse the collections and
contact the atelier directly on WhatsApp or by email.

- **Plain HTML, CSS and JavaScript.** No build step, no framework, no database.
- **All content lives in two files:**
  - `content/site-settings.js`: contact details and all website text
  - `content/catalogue.js`: collections and artworks
- **Photos** go in `images/site/` and `images/collections/<collection-id>/`.

## Preview

Double-click `index.html`, or run `python3 -m http.server 8000` in this folder
and open http://localhost:8000.

## Updating the website

See **[WEBSITE_UPDATE_GUIDE.md](WEBSITE_UPDATE_GUIDE.md)** for a step-by-step
guide to adding artwork, collections, photos and contact details, and saving
changes to GitHub.
