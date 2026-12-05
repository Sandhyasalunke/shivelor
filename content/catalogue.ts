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
   • trending     add  trending: 1,  (2, 3…) to show it in the homepage
                  "Trending" section in that place (used for bouquets)

   Blooming Bouquets is split into Mini Blooms and Grand Blooms.
   See the note inside that collection below.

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

    // The bouquets are split into TWO smaller collections, each with its own page:
    //   Mini Blooms  (small bouquets)  →  /collections/blooming-bouquets/mini-blooms/
    //   Grand Blooms (large bouquets)  →  /collections/blooming-bouquets/grand-blooms/
    //
    // TO ADD A BOUQUET
    //   1. Save its photo in  public/images/collections/blooming-bouquets/
    //   2. Copy one bouquet  { ... },  below, paste it into Mini Blooms OR
    //      Grand Blooms (never both), then change the words.
    // TO MOVE A BOUQUET to the other list: cut its whole  { ... },  and paste it there.
    //
    // "trending: 1" … "trending: 8" puts a bouquet in the homepage
    // "Trending Bouquets" section, in that order (1 = first).
    // Add size or price to any bouquet with   details: "...",
    subcollections: [

      /* ── MINI BLOOMS: small bouquets ── */
      {
        id: "mini-blooms",
        name: "Mini Blooms",
        tag: "Small bouquets",
        description: "Small handmade bouquets with just a few blooms. Sweet, simple gifts for any day.",
        cover: "b22.png",          // the photo on the Mini Blooms card
        artworks: [
          {
            title: "Velvet Sunflower Bouquet",
            image: "b16.png",
            description: "Large golden sunflowers with white blossoms in printed paper wrapping.",
            trending: 7,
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
            title: "Birthday Burgundy Bouquet",
            image: "b20.png",
            description: "Burgundy tulips and lilies with a Happy Birthday card.",
          },
          {
            title: "Leopard Lily Bouquet",
            image: "b19.png",
            description: "A leopard-print lily, a soft tan tulip and a little heart, tied with gold ribbon.",
          },
          {
            title: "I ♥ U Bouquets",
            image: "b22.png",
            description: "Two sweet bouquets that spell I ♥ U, one in lavender and one in pink.",
          },
          {
            title: "Golden Lily with Sun Card",
            image: "b30.png",
            description: "A single yellow and lavender lily with gold curls, in white wrapping with a little sun card and a yellow ribbon.",
          },
          {
            title: "Lavender Tulip Trio",
            image: "b35.png",
            description: "Three lavender tulips in white wrapping with a purple satin bow.",
          },
          {
            title: "Single Pink Tulip",
            image: "b36.png",
            description: "One soft pink tulip in clear wrapping, tied with a red gingham bow.",
          },
          {
            title: "Rose & Sunflower LOVE Pair",
            image: "b37.png",
            description: "A burgundy rose and a sunflower, each in its own “LOVE” wrapping.",
          },
          {
            title: "Blue Blossom Bouquet",
            image: "b38.png",
            description: "A cluster of little blue blossoms in sky blue and navy wrapping with a teal ribbon.",
          },
          {
            title: "Lilac Blossom Bouquet",
            image: "b39.png",
            description: "A cluster of lilac blossoms in gold-edged blush wrapping with a big pink bow.",
          },
          {
            title: "Pink Lily & Tulip Posy",
            image: "b40.png",
            description: "A pink lily and a tulip bud with curly green stems, in blush wrapping with a gold bow.",
          },
          {
            title: "Single Purple Lily",
            image: "b41.png",
            description: "One purple lily in white wrapping with a soft white bow.",
          },
          {
            title: "Single Sunflower in Cream",
            image: "b42.png",
            description: "One golden sunflower with a green sprig, in cream wrapping with a white satin bow.",
          },
          {
            title: "Yellow Tulip & Lily Bouquet",
            image: "b43.png",
            description: "Yellow tulips, a yellow lily and little daisies in kraft wrapping, with a “Favorite Flowers” card.",
          },
          {
            title: "Orange Lily Bouquet",
            image: "b44.png",
            description: "Two orange lilies with green leaves, in white wrapping with a cream ribbon.",
          },
          {
            title: "Kraft Sunflower Bouquet",
            image: "b45.png",
            description: "One sunflower with a green sprig and little daisies in kraft wrapping, with a “Favorite Flowers” card.",
          },
          {
            title: "Yellow Tulip Trio",
            image: "b46.png",
            description: "Three yellow tulips in blush pink wrapping with a yellow satin bow.",
          },
          {
            title: "Pink & Red Lily Pair",
            image: "b47.png",
            description: "Two little bouquets: a pink lily with a tulip, and a red lily in black wrapping.",
          },
          {
            title: "Coral Lily & Tulip Bouquet",
            image: "b48.png",
            description: "A coral lily, a pink tulip and two daisies in blush wrapping with a pink bow.",
          },
          {
            title: "Rustic Burgundy Bouquet",
            image: "b18.png",
            description: "Burgundy lilies and tulips with pearl centres in kraft wrapping.",
          },
          {
            title: "Crimson Lily Bouquet in Black",
            image: "b34.png",
            description: "Crimson lilies edged in white, with little white roses, in black and gold wrapping.",
          },
          {
            title: "Pink Lily & White Tulip Bouquet",
            image: "b50.png",
            description: "A pink lily and a white tulip with little pink buds and white blossoms, in blush wrapping with a white organza bow.",
          },
          {
            title: "Single Pink Lily",
            image: "b51.png",
            description: "One pink lily in blush wrapping, tied with a shimmering organza bow.",
          },
        ],
      },

      /* ── GRAND BLOOMS: large bouquets ── */
      {
        id: "grand-blooms",
        name: "Grand Blooms",
        tag: "Large bouquets",
        description: "Large handmade bouquets, full of blooms and lovingly wrapped. Made for the big moments.",
        cover: "b23.png",          // the photo on the Grand Blooms card
        artworks: [
          {
            title: "Pink Tulip Grand Bouquet",
            image: "b7.png",
            description: "A full bunch of soft pink tulips layered in blush wrapping.",
            trending: 1,
          },
          {
            title: "Golden Sunflower Bouquet",
            image: "b3.png",
            description: "Bright sunflowers and little white daisies in warm latte wrapping.",
            trending: 2,
          },
          {
            title: "Photo Memory Bouquet",
            image: "b9.png",
            description: "Pink lilies with your favourite printed photos tucked in between the blooms.",
            trending: 3,
          },
          {
            title: "Midnight Burgundy Bouquet",
            image: "b21.png",
            description: "Deep burgundy lilies in black and gold wrapping, finished with a white bow.",
            trending: 4,
          },
          {
            title: "Chocolate & Lily Bouquet",
            image: "b11.png",
            description: "White lilies, a little teddy and favourite chocolates, all in one bouquet.",
            trending: 5,
          },
          {
            title: "Blue Plush Bouquet",
            image: "b4.png",
            description: "A cuddly plush friend among blue lilies and berries, wrapped in sky blue.",
            trending: 6,
          },
          {
            title: "Superhero Plush Bouquet",
            image: "b13.png",
            description: "A superhero plush with bold red and blue blooms in navy wrapping.",
            trending: 8,
          },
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
            title: "Peach Lily & Tulip Grand Bouquet",
            image: "b23.png",
            description: "Peach lilies and tulips with tiny white blossoms, in gold-edged peach wrapping and a pink ribbon bow.",
          },
          {
            title: "Navy & Yellow Lily Bouquet",
            image: "b24.png",
            description: "Yellow and navy lilies with little white blossoms, in navy and yellow wrapping with a small card.",
          },
          {
            title: "Burgundy & Sky Blue Bouquet",
            image: "b25.png",
            description: "Burgundy lilies and sky blue daisies in two-tone wrapping, with a small card.",
          },
          {
            title: "Midnight Blue Lily Bouquet",
            image: "b27.png",
            description: "Blue and white lilies with blue blossom sprays in black wrapping, tied with a navy bow.",
          },
          {
            title: "Orange Sunflower Love Bouquet",
            image: "b28.png",
            description: "Orange sunflowers and little white daisies in white wrapping, with a “You are my LOVE” card and orange ribbons.",
          },
          {
            title: "Sunshine Sunflower Bouquet",
            image: "b29.png",
            description: "A full bunch of yellow sunflowers with white daisies, in cream and gold-edged wrapping.",
          },
          {
            title: "Pink Tulips with Love Note",
            image: "b14.png",
            description: "Pink tulips in a pleated blush wrap with a short love note.",
          },
          {
            title: "Soft Pink Lily Bouquet",
            image: "b26.png",
            description: "Pink lilies with tiny blossoms and green sprigs, in sheer grey wrapping with a shimmering ribbon.",
          },
          {
            title: "Leopard Print Grand Bouquet",
            image: "b31.png",
            description: "A full bunch of leopard-print lilies in taupe wrapping, with a small card.",
          },
          {
            title: "Lavender Glow Bouquet",
            image: "b32.png",
            description: "A yellow lily with tiny glowing lights, lilac blossoms and a purple tulip, in lavender wrapping.",
          },
          {
            title: "Black & White Lily Bouquet",
            image: "b33.png",
            description: "Black and white lilies and tulips with tiny white blossoms, in black wrapping with a sheer ribbon.",
          },
          {
            title: "Plum & White Lily Bouquet",
            image: "b49.png",
            description: "Plum lilies and white lilies with plum markings, in blush wrapping with soft ruffled edges.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "little-keepsakes",
    name: "Little Keepsakes",
    tag: "Personalized",
    description: "Handmade keychains, photo frames, pocket mirrors and little charms. Small tokens of love to carry with you every day.",
    cover: "k7.png",          // the photo on the "Little Keepsakes" card
    coverFocus: "center 57%", // keeps the three flowers in view on the card
    artworks: [
      // Add size or price to any piece with   details: "...",

      // ── Flower keychains ──
      {
        title: "Flower Keychain Trio",
        image: "k7.png",
        description: "A pastel lily, a sunny sunflower and a bright pink lily, each on its own key ring.",
      },
      {
        title: "Daisy Keychain",
        image: "k3.png",
        description: "A white daisy with a sunny yellow centre, on a silver key ring.",
      },
      {
        title: "Pink Lily Keychain",
        image: "k8.png",
        description: "A pink lily with deep rose edges and tiny white stamens.",
      },
      {
        title: "Blush Lily Keychain",
        image: "k6.png",
        description: "A cream lily with soft pink tips on every petal.",
      },
      {
        title: "Blue Lily Keychain",
        image: "k5.png",
        description: "A royal blue lily with soft white edges.",
      },
      {
        title: "Evil Eye Flower Keychain",
        image: "k4.png",
        description: "A royal blue flower with an evil eye at its centre, for luck and protection.",
      },
      {
        title: "Burgundy Blossom Keychain",
        image: "k18.png",
        description: "A deep burgundy flower with a single pearl at its centre, on a silver key ring.",
      },
      {
        title: "Bluebell Pearl Charm",
        image: "k17.png",
        description: "Blue bellflowers on a green stem, tied with a gingham bow, on a pearl strap.",
      },
      {
        title: "Burgundy Posy Pearl Charm",
        image: "k19.png",
        description: "A little cluster of burgundy flowers with pearls and a white satin bow, on a pearl strap.",
      },
      {
        title: "Burgundy Tulip Pearl Charm",
        image: "k25.png",
        description: "Two burgundy tulips on long green stems, with a white ribbon bow and a pearl strap.",
      },
      {
        title: "Pink Blossom Pearl Charm",
        image: "k23.png",
        description: "Two soft pink blossoms with golden centres on green stems, on a pearl strap.",
      },
      {
        title: "Lilac Blossom Bow Charm",
        image: "k24.png",
        description: "Lilac flowers with pearl centres, finished with a purple satin bow.",
      },

      // ── Cute keychains & charms ──
      {
        title: "Cherry Keychain",
        image: "k2.png",
        description: "Two red cherries on a curly green stem, on a gold key ring.",
      },
      {
        title: "Happy Cloud Keychain",
        image: "k13.png",
        description: "A soft pink cloud with a little smiling face, on a ball chain.",
      },
      {
        title: "Moon & Star Keychains",
        image: "k16.png",
        description: "A sky blue moon and a golden star. A sweet pair to share with someone special.",
      },
      {
        title: "Moon & Clouds Pearl Charm",
        image: "k14.png",
        description: "A blue crescent moon resting on white clouds, dotted with pearls and tied with a satin bow.",
      },
      {
        title: "Spider Web Heart Keychain",
        image: "k1.png",
        description: "A black spider web with a deep red heart caught in the middle.",
      },
      {
        title: "Red Strawberry Keychain",
        image: "k20.png",
        description: "A plump red strawberry dotted with pearls, on a gold key ring.",
      },
      {
        title: "Pink Strawberry Pearl Charm",
        image: "k21.png",
        description: "A blush pink strawberry with a green top and little pearls, on a pearl strap.",
      },
      {
        title: "Strawberry & Tulip Keychains",
        image: "k28.png",
        description: "A pink strawberry and a bunch of pink tulips with a satin bow, each on its own gold key ring.",
      },
      {
        title: "Bunny Buddies Keychains",
        image: "k29.png",
        description: "Two little white bunnies in pink hats, with rosy cheeks. A sweet pair to share.",
      },
      {
        title: "Lilac Bunny Keychain",
        image: "k22.png",
        description: "A round lilac and white bunny with button eyes, on a pearl strap.",
      },
      {
        title: "Pink Butterfly Keychain",
        image: "k30.jpg",
        description: "A pink butterfly with black and white wing tips and a sparkly pink heart, on a gold key ring.",
      },
      {
        title: "Football Jersey Keychain",
        image: "k31.jpg",
        description: "A sky blue and white striped football jersey with the number 10, under a little black and white football.",
      },
      {
        title: "Superhero & Football Keychain",
        image: "k32.jpg",
        description: "A red superhero mask bead and a little football, knotted on a dark brown cord.",
      },

      // ── Keychain pairs to share ──
      {
        title: "Avocado Pair Keychains",
        image: "k33.jpg",
        description: "Two smiling avocado halves, one with the seed and one without. A sweet pair to share with your other half.",
      },
      {
        title: "Moon & Sun Keychains",
        image: "k34.jpg",
        description: "A silver crescent moon with little craters and a golden swirled sun. A pair to share.",
      },
      {
        title: "You & Me Puzzle Keychains",
        image: "k35.jpg",
        description: "Two puzzle pieces that fit together: a green \"You\" and a white flowery \"Me\". One for you, one for them.",
      },
      {
        title: "Bat Keychains",
        image: "k36.jpg",
        description: "A pair of bat-shaped keychains, one in soft lilac and one in glossy black.",
      },

      // ── Bead & bag charms ──
      {
        title: "Cherry & Strawberry Bead Charms",
        image: "k37.jpg",
        description: "Two pastel bead charms with cherries, a strawberry and a little flower, finished with lace ribbon.",
      },
      {
        title: "Fruit & Flower Charm Set",
        image: "k38.jpg",
        description: "Bag charms with hand-painted watermelon, kiwi, apple, strawberries, flowers and a ladybird, plus a little yellow duck keychain.",
      },
      {
        title: "Tropical Fruit & Shell Charm",
        image: "k39.jpg",
        description: "Watermelon, orange, strawberry, mango, flowers, a pink starfish and a seashell, all on one silver clip.",
      },
      {
        title: "Sweet Treats Charm",
        image: "k40.jpg",
        description: "A cherry cupcake, an ice cream cone, two sprinkle donuts, a macaron and a pink bow, on a silver clip.",
      },
      {
        title: "Coffee Bear Bead Charm",
        image: "k41.jpg",
        description: "Chocolate brown beads: a heart, a donut, a little bear, a coffee cup and a flower, on a gold clip.",
      },
      {
        title: "Blue Ghost & Evil Eye Charm",
        image: "k42.jpg",
        description: "Blue and white painted beads with an evil eye, a little ghost and a flowery heart, finished with lace.",
      },
      {
        title: "Ocean Manta Ray Charm",
        image: "k43.jpg",
        description: "A starry blue manta ray, a seashell and a little life ring, with brown suede tassels on a gold clasp.",
      },
      {
        title: "Book Lover Charm",
        image: "k44.jpg",
        description: "Pink beads with a heart, a little book and a \"Books\" tag, tied with pink ribbon and lace.",
      },
      {
        title: "Personalized Sis Charm",
        image: "k45.jpg",
        description: "Pink beads with a \"Sis\" heart, a name tag and a tiny book, with white lace. A sweet gift for your sister.",
      },
      {
        title: "Slay Letter Charm",
        image: "k46.jpg",
        description: "The word \"SLAY\" in red letters, with a white star and a pink heart, on a key ring.",
      },
      {
        title: "Animal Print Heart Keychains",
        image: "k47.jpg",
        description: "Three glossy hearts in zebra, giraffe and cow print, with suede tassels and gold rings.",
      },
      {
        title: "Wild Hearts Bag Charm",
        image: "k48.jpg",
        description: "Five glossy hearts in leopard, cheetah, zebra and tiger print, on red cord with a burgundy suede tassel.",
      },
      {
        title: "Peppermint Candy Bag Charm",
        image: "k49.jpg",
        description: "Red and white peppermint swirl beads with a red heart and a burgundy suede tassel, on a silver clip.",
      },

      // ── Photo frame keychain ──
      {
        title: "Yellow Bow Photo Frame Keychain",
        image: "k27.png",
        description: "A little photo frame with a sunny yellow border and white bows, on a gold key ring.",
      },

      // ── Pocket mirrors ──
      {
        title: "Cherry Pocket Mirror",
        image: "k12.png",
        description: "A round mirror in a pink braided frame, with red cherries and a little pearl.",
      },
      {
        title: "Blue Cherry Mirror Charm",
        image: "k11.png",
        description: "A round mirror in a braided sky blue frame with blue cherries, on a silver chain.",
      },
      {
        title: "Tulip Pocket Mirror",
        image: "k10.png",
        description: "A round mirror in soft pink, topped with a tulip bud and green leaves.",
      },
      {
        title: "Daisy Pocket Mirror",
        image: "k9.png",
        description: "A round mirror framed by white daisy petals and green leaves, on a ball chain.",
      },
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
