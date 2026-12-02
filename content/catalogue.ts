/* =====================================================================
   SHIVELOR — CATALOGUE  (your collections and artworks)
   ---------------------------------------------------------------------
   Every collection below appears:
     • as a card on the homepage ("Explore Our Creations"),
     • in the Collections menu and in the footer,
     • as its own page:  /collections/<its id>/

   The ORDER here is the order on the website.

   WHERE THE PHOTOS GO
   Each collection has its own photo folder:
       public/images/collections/<id>/
   For example, Lippan Art photos go in:
       public/images/collections/lippan-art/

   For "cover" and "image" below, write ONLY the file name, e.g.
       image: "peacock-mandala.jpg",
   and the website looks for it inside that collection's folder.
   File names must match EXACTLY, capital letters too (.JPG ≠ .jpg).

   ONE ARTWORK LOOKS LIKE THIS (copy, paste, then change the words):

       {
         title: "Peacock Mandala",
         image: "peacock-mandala.jpg",
         description: "Clay relief with hand-set mirrors.",
         details: "18 inch · Clay & mirror on MDF",
       },

   • title        the artwork name (required)
   • image        the photo file name (required)
   • description  a sentence or two (optional)
   • details      size, materials, price etc. (optional)
   • trending     add  trending: true,  to show it in the homepage
                  "Trending" section (used for bouquets)

   Full step-by-step help: WEBSITE_UPDATE_GUIDE.md
   ===================================================================== */

import type { Collection } from "@/lib/types";

export const catalogue: Collection[] = [

  /* ------------------------------------------------------------------ */
  {
    id: "lippan-art",
    name: "Lippan Art",
    tag: "Mural Art",
    description: "Traditional clay relief & convex mirror work radiating sacred geometry and artisanal warmth.",
    cover: "cover.jpg",
    artworks: [
      // ▼ EXAMPLES: replace these with your real Lippan artworks ▼
      {
        title: "Example Lippan Piece 1",
        image: "example-1.jpg",
        description: "Replace this with a short description of the artwork.",
        details: "Size · Materials",
      },
      {
        title: "Example Lippan Piece 2",
        image: "example-2.jpg",
        description: "Replace this with a short description of the artwork.",
        details: "Size · Materials",
      },
      {
        title: "Example Lippan Piece 3",
        image: "example-3.jpg",
        description: "Replace this with a short description of the artwork.",
        details: "Size · Materials",
      },
      // ▲ EXAMPLES END ▲
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "blooming-bouquets",
    name: "Blooming Bouquets",
    tag: "Everlasting",
    description: "Handmade botanical arrangements crafted from spun yarn, delicate origami papers, and dried florals that never fade.",
    cover: "cover.jpg",
    artworks: [
      // ▼ EXAMPLES: replace these with your real bouquets ▼
      // "trending: true" puts a bouquet in the homepage "Trending Bouquets" section.
      {
        title: "Example Bouquet 1",
        image: "example-1.jpg",
        description: "Replace this with a short description of the bouquet.",
        details: "Size · Materials",
        trending: true,
      },
      {
        title: "Example Bouquet 2",
        image: "example-2.jpg",
        description: "Replace this with a short description of the bouquet.",
        details: "Size · Materials",
        trending: true,
      },
      {
        title: "Example Bouquet 3",
        image: "example-3.jpg",
        description: "Replace this with a short description of the bouquet.",
        details: "Size · Materials",
        trending: true,
      },
      {
        title: "Example Bouquet 4",
        image: "example-4.jpg",
        description: "Replace this with a short description of the bouquet.",
        details: "Size · Materials",
        trending: true,
      },
      // ▲ EXAMPLES END ▲
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "little-keepsakes",
    name: "Little Keepsakes",
    tag: "Personalized",
    description: "Artisan resin tags, personalized monogrammed charms, and miniature handmade tokens of affection.",
    cover: "cover.jpg",
    artworks: [
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gifts-for-him",
    name: "Gifts for Him",
    tag: "Curated Box",
    description: "Understated handcrafted leatherette valets, bespoke desk artifacts, and personalized tailored surprises.",
    cover: "cover.jpg",
    artworks: [
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gifts-for-her",
    name: "Gifts for Her",
    tag: "Thoughtful Gift",
    description: "Delicate trinket dishes, hand-embellished memory hampers, and scented handcrafted treasures.",
    cover: "cover.jpg",
    artworks: [
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "art-and-paintings",
    name: "Art & Paintings",
    tag: "Original Fine Art",
    description: "Original textured acrylic canvases, heritage Indian folk motifs, and framed expressive works.",
    cover: "cover.jpg",
    artworks: [
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "creative-projects",
    name: "Creative Projects",
    tag: "Custom Craft",
    description: "Intricate architectural dioramas, 3D science models, and bespoke conceptual exhibits made with precision and care.",
    cover: "cover.jpg",
    artworks: [
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "coming-soon",
    name: "Coming Soon",
    tag: "Atelier Preview",
    description: "New artistic explorations, seasonal holiday collections, and customized stationery atelier pieces in the making.",
    cover: "cover.jpg",
    comingSoon: true, // shows "Peek Preview" instead of "Explore Collection"
    artworks: [
    ],
  },

];
