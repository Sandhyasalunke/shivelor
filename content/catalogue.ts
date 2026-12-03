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
    cover: "b1.png",          // the photo on the "Blooming Bouquets" card
    coverFocus: "center 40%", // keeps the flowers in view on the card
    artworks: [
      // "trending: true" puts a bouquet in the homepage "Trending Bouquets" section.
      // Add size or price to any bouquet with   details: "...",

      // ── Trending (shown on the homepage, in this order) ──
      {
        title: "Pink Tulip Grand Bouquet",
        image: "b7.png",
        description: "A full bunch of soft pink tulips layered in blush wrapping.",
        trending: true,
      },
      {
        title: "Golden Sunflower Bouquet",
        image: "b3.png",
        description: "Bright sunflowers and little white daisies in warm latte wrapping.",
        trending: true,
      },
      {
        title: "Photo Memory Bouquet",
        image: "b9.png",
        description: "Pink lilies with your favourite printed photos tucked in between the blooms.",
        trending: true,
      },
      {
        title: "Midnight Burgundy Bouquet",
        image: "b21.png",
        description: "Deep burgundy lilies in black and gold wrapping, finished with a white bow.",
        trending: true,
      },
      {
        title: "Chocolate & Lily Bouquet",
        image: "b11.png",
        description: "White lilies, a little teddy and favourite chocolates, all in one bouquet.",
        trending: true,
      },
      {
        title: "Blue Plush Bouquet",
        image: "b4.png",
        description: "A cuddly plush friend among blue lilies and berries, wrapped in sky blue.",
        trending: true,
      },
      {
        title: "Velvet Sunflower Bouquet",
        image: "b16.png",
        description: "Large golden sunflowers with white blossoms in printed paper wrapping.",
        trending: true,
      },
      {
        title: "Superhero Plush Bouquet",
        image: "b13.png",
        description: "A superhero plush with bold red and blue blooms in navy wrapping.",
        trending: true,
      },

      // ── More bouquets (shown on the Blooming Bouquets page) ──
      {
        title: "Blush Tulip Bouquet",
        image: "b1.png",
        description: "Soft pink tulips in blush and ivory wrapping, tied with a satin ribbon.",
      },
      {
        title: "Lily & Sunflower Garden Bouquet",
        image: "b2.png",
        description: "Pink lilies, sunflowers and white daisies in a soft peach wrap.",
      },
      {
        title: "Sunflower & Daisy Bouquet",
        image: "b6.png",
        description: "Sunny sunflowers and daisies in ivory wrapping with a yellow satin bow.",
      },
      {
        title: "Red Tulips for Mum",
        image: "b5.png",
        description: "Deep red tulips in cream wrapping, with a note for Mum.",
      },
      {
        title: "Pink Tulips with Love Note",
        image: "b14.png",
        description: "Pink tulips in a pleated blush wrap with a short love note.",
      },
      {
        title: "Single Red Tulip",
        image: "b8.png",
        description: "One deep red tulip in a slim black wrap. Simple and elegant.",
      },
      {
        title: "Twin Photo Bouquets",
        image: "b10.png",
        description: "A pair of small bouquets filled with printed photos, in gingham blue and peach.",
      },
      {
        title: "Pastel Photo Bouquet",
        image: "b15.png",
        description: "Pastel lilies, roses and daisies with your printed photos.",
      },
      {
        title: "Pink Plush Bouquet",
        image: "b12.png",
        description: "A plush kitty among pink blooms and hearts, finished with pearls.",
      },
      {
        title: "Burgundy Lily Love Bouquet",
        image: "b17.png",
        description: "Burgundy lilies and tulips in ivory wrapping with a love note.",
      },
      {
        title: "Rustic Burgundy Bouquet",
        image: "b18.png",
        description: "Burgundy lilies and tulips with pearl centres in kraft wrapping.",
      },
      {
        title: "Birthday Burgundy Bouquet",
        image: "b20.png",
        description: "Burgundy tulips and lilies with a Happy Birthday card.",
      },
      {
        title: "Leopard Lily Bouquet",
        image: "b19.png",
        description: "A leopard-print lily, a soft tan tulip and a little heart, tied with gold ribbon.",
      },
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
    tag: "Sneak Preview",
    description: "New artistic explorations, seasonal holiday collections, and customized stationery pieces in the making.",
    cover: "cover.jpg",
    comingSoon: true, // shows "Peek Preview" instead of "Explore Collection"
    artworks: [
    ],
  },

];
