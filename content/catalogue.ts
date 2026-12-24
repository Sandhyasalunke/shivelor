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
   • price        the price in rupees, numbers only, e.g.   price: 350,
                  (no ₹ sign, no quotes, no comma inside the number)
   • makingTime   how long this one piece takes to make, e.g.
                  makingTime: "4–5 days",   Only needed when it differs
                  from the collection's own makingTime (set at the top of
                  each collection).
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
    makingTime: "2–3 days", // how long a piece takes to make before it ships
    name: "Lippan Art",
    tag: "Mural Art",
    description: "Traditional clay relief & convex mirror work radiating sacred geometry and artisanal warmth.",
    cover: "shivelor_14_red_lotus_mandala.jpeg", // the photo on the "Lippan Art" card
    coverFocus: "center 42%", // keeps the whole round mandala in view on the card
    artworks: [
      // Add size or price to any piece with   details: "...",

      // ── Mandalas & mirror work ──
      {
        title: "Red Lotus Mandala",
        image: "shivelor_14_red_lotus_mandala.jpeg",
        description: "A ring of pink lotuses with mirror centres around a lattice of white petals, on rich red.",
      },
      {
        title: "White & Pink Lotus Mandala",
        image: "shivelor_06_white_pink_mandala.jpeg",
        description: "Layers of white lace-like patterns and mirrors, ringed by pink lotus buds.",
      },
      {
        title: "White Mirror Arch",
        image: "shivelor_26_white_arched_lippan.jpeg",
        description: "An all-white arch covered in fine raised patterns and tiny round mirrors. Calm and elegant.",
      },
      {
        title: "Lotus Garland Mandala",
        image: "shivelor_07_lotus_ring_mandala.jpeg",
        description: "A garland of pink lotuses circling gold swirls and fine mirror work on white.",
      },
      {
        title: "Half Mandala, Half Lotus",
        image: "shivelor_05_split_lippan_lotus.jpeg",
        description: "One round panel, two moods: a red and turquoise mirror mandala meets red lotuses on soft peach.",
      },
      {
        title: "Terracotta Mirror Mandala",
        image: "shivelor_10_terracotta_peacock_frame.jpeg",
        description: "A terracotta panel with a mirror mandala at its heart, little peacocks around it and mirror borders.",
      },
      {
        title: "Maroon Mandala Diptych",
        image: "shivelor_17_maroon_diptych_mandala.jpeg",
        description: "A gold and mirror mandala shared across two deep maroon panels, with tiny mirror suns in the corners.",
      },

      // ── Peacocks, elephants & cows ──
      {
        title: "Royal Peacock Round",
        image: "shivelor_08_peacock_round_lippan.jpeg",
        description: "A peacock with a sweeping gold and green tail under a scalloped arch, ringed with mirrors and a navy border.",
      },
      {
        title: "Peacock Arch Panel",
        image: "shivelor_09_tall_peacock_arch.jpeg",
        description: "A tall arched panel with a blue peacock, a pink lotus and a long tail of green feathers.",
      },
      {
        title: "Golden Peacock Panel",
        image: "shivelor_24_yellow_blue_peacock_panel.jpeg",
        description: "A peacock in a sunny yellow circle, its tail curling into red, teal and green feathers, on royal blue.",
      },
      {
        title: "Palace Peacocks",
        image: "shivelor_13_courtyard_peacocks.jpeg",
        description: "Two peacocks meet by a lotus pond under three palace domes, framed with a mirror border.",
      },
      {
        title: "Sunshine Peacock Triptych",
        image: "shivelor_16_yellow_peacock_triptych.jpeg",
        description: "A set of three: twin peacocks among pink lotuses, with bright half mandalas above and below.",
      },
      {
        title: "Royal Elephant Round",
        image: "shivelor_21_elephant_mandala_round.jpeg",
        description: "A white elephant in a bright mirror-work saddle cloth on deep maroon, ringed with mirrors.",
      },
      {
        title: "Elephant & Lotus Triptych",
        image: "shivelor_12_elephant_lotus_triptych.jpeg",
        description: "A set of three: two navy elephants under pink arches, either side of a panel of pink lotuses.",
      },
      {
        title: "Lotus Cow Round",
        image: "shivelor_22_cow_lotus_round.jpeg",
        description: "A decorated cow among pink lotuses on soft peach, inside a blue and mirror border.",
      },

      // ── Divine & Buddha ──
      {
        title: "Shrinathji Wall Panel",
        image: "shivelor_11_shrinathji_relief.jpeg",
        description: "Shrinathji with his arm raised, a pink lotus garland and two cows, inside a lotus vine border.",
      },
      {
        title: "Durga Maa & Sacred Symbols",
        image: "shivelor_23_durga_symbols_mandala.jpeg",
        description: "Durga Maa at the centre, circled by sacred symbols: lotus, Om, swastik, fish, shankh, diya, folded hands, trishul and kalash.",
      },
      {
        title: "Chakra, Namam & Shankh Plaques",
        image: "shivelor_01_trinity_plaques.jpeg",
        description: "Three arched maroon plaques with the sacred chakra, namam and shankh in raised gold.",
      },
      {
        title: "Plum & Gold Buddha",
        image: "shivelor_02_plum_buddha_mandala.jpeg",
        description: "A calm Buddha face and white lotus drawn in raised gold on plum, with a gold crackle edge.",
      },
      {
        title: "Buddha in the Lotus Pond",
        image: "shivelor_19_terracotta_buddha_lotus.jpeg",
        description: "A peaceful Buddha among pink lotuses, inside a carved gold border on terracotta.",
      },
      {
        title: "Bronze Buddha Triptych",
        image: "shivelor_18_bronze_buddha_triptych.jpeg",
        description: "A set of three: a serene Buddha face between two panels of bronze spirals.",
      },

      // ── Florals, trees & sets ──
      {
        title: "Blue Lotus Arch",
        image: "shivelor_04_blue_lotus_arch.jpeg",
        description: "White lotus vines with mirror leaves rise inside a blue arch, in a textured white frame.",
      },
      {
        title: "Teal Lotus Square",
        image: "shivelor_27_teal_lotus_square.jpeg",
        description: "A gold lotus inside a ring of pink petals, on soft teal with gold swirls in the corners.",
      },
      {
        title: "Golden Tree of Life",
        image: "shivelor_15_yellow_tree_arch.jpeg",
        description: "A tree full of tiny mirror leaves on mustard yellow, in a dark wooden arch frame.",
      },
      {
        title: "Nothing Is Random Lotus Plaque",
        image: "shivelor_03_green_lotus_script.jpeg",
        description: "Pink lotuses beside a Sanskrit line in gold: there is a cosmic reason for everything; nothing is random.",
      },
      {
        title: "Pink Bells Triptych",
        image: "shivelor_20_pink_bell_triptych.jpeg",
        description: "A set of three white panels with pink mandalas and hanging gold bells, framed in red.",
      },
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
        makingTime: "2 days", // how long a piece takes to make before it ships
        name: "Mini Blooms",
        tag: "Small bouquets",
        description: "Small handmade bouquets with just a few blooms. Sweet, simple gifts for any day.",
        cover: "b22.png",          // the photo on the Mini Blooms card
        artworks: [
          {
            title: "Velvet Sunflower Bouquet",
            price: 550,
            image: "b16.png",
            description: "Large golden sunflowers with white blossoms in printed paper wrapping.",
            trending: 7,
          },
          {
            title: "Sunflower & Daisy Bouquet",
            price: 650,
            image: "b6.png",
            description: "Sunny sunflowers and daisies in ivory wrapping with a yellow satin bow.",
          },
          {
            title: "Red Tulips for Mum",
            price: 650,
            image: "b5.png",
            description: "Deep red tulips in cream wrapping, with a note for Mum.",
          },
          {
            title: "Single Red Tulip",
            price: 99,
            image: "b8.png",
            description: "One deep red tulip in a slim black wrap. Simple and elegant.",
          },
          {
            title: "Twin Photo Bouquets",
            price: 950,
            image: "b10.png",
            description: "A pair of small bouquets filled with printed photos, in gingham blue and peach.",
          },
          {
            title: "Birthday Burgundy Bouquet",
            price: 400,
            image: "b20.png",
            description: "Burgundy tulips and lilies with a Happy Birthday card.",
          },
          {
            title: "Leopard Lily Bouquet",
            price: 350,
            image: "b19.png",
            description: "A leopard-print lily, a soft tan tulip and a little heart, tied with gold ribbon.",
          },
          {
            title: "I ♥ U Bouquets",
            price: 350,
            image: "b22.png",
            description: "Two sweet bouquets that spell I ♥ U, one in lavender and one in pink.",
          },
          {
            title: "Golden Lily with Sun Card",
            price: 200,
            image: "b30.png",
            description: "A single yellow and lavender lily with gold curls, in white wrapping with a little sun card and a yellow ribbon.",
          },
          {
            title: "Lavender Tulip Trio",
            price: 150,
            image: "b35.png",
            description: "Three lavender tulips in white wrapping with a purple satin bow.",
          },
          {
            title: "Single Pink Tulip",
            price: 70,
            image: "b36.png",
            description: "One soft pink tulip in clear wrapping, tied with a red gingham bow.",
          },
          {
            title: "Rose & Sunflower LOVE Pair",
            price: 350,
            image: "b37.png",
            description: "A burgundy rose and a sunflower, each in its own “LOVE” wrapping.",
          },
          {
            title: "Blue Blossom Bouquet",
            price: 399,
            image: "b38.png",
            description: "A cluster of little blue blossoms in sky blue and navy wrapping with a teal ribbon.",
          },
          {
            title: "Lilac Blossom Bouquet",
            price: 399,
            image: "b39.png",
            description: "A cluster of lilac blossoms in gold-edged blush wrapping with a big pink bow.",
          },
          {
            title: "Pink Lily & Tulip Posy",
            price: 400,
            image: "b40.png",
            description: "A pink lily and a tulip bud with curly green stems, in blush wrapping with a gold bow.",
          },
          {
            title: "Single Purple Lily",
            price: 150,
            image: "b41.png",
            description: "One purple lily in white wrapping with a soft white bow.",
          },
          {
            title: "Single Sunflower in Cream",
            price: 250,
            image: "b42.png",
            description: "One golden sunflower with a green sprig, in cream wrapping with a white satin bow.",
          },
          {
            title: "Yellow Tulip & Lily Bouquet",
            price: 350,
            image: "b43.png",
            description: "Yellow tulips, a yellow lily and little daisies in kraft wrapping, with a “Favorite Flowers” card.",
          },
          {
            title: "Orange Lily Bouquet",
            price: 300,
            image: "b44.png",
            description: "Two orange lilies with green leaves, in white wrapping with a cream ribbon.",
          },
          {
            title: "Kraft Sunflower Bouquet",
            price: 300,
            image: "b45.png",
            description: "One sunflower with a green sprig and little daisies in kraft wrapping, with a “Favorite Flowers” card.",
          },
          {
            title: "Yellow Tulip Trio",
            price: 350,
            image: "b46.png",
            description: "Three yellow tulips in blush pink wrapping with a yellow satin bow.",
          },
          {
            title: "Pink & Red Lily Pair",
            price: 400,
            image: "b47.png",
            description: "Two little bouquets: a pink lily with a tulip, and a red lily in black wrapping.",
          },
          {
            title: "Coral Lily & Tulip Bouquet",
            price: 350,
            image: "b48.png",
            description: "A coral lily, a pink tulip and two daisies in blush wrapping with a pink bow.",
          },
          {
            title: "Rustic Burgundy Bouquet",
            price: 400,
            image: "b18.png",
            description: "Burgundy lilies and tulips with pearl centres in kraft wrapping.",
          },
          {
            title: "Crimson Lily Bouquet in Black",
            price: 400,
            image: "b34.png",
            description: "Crimson lilies edged in white, with little white roses, in black and gold wrapping.",
          },
          {
            title: "Pink Lily & White Tulip Bouquet",
            price: 350,
            image: "b50.png",
            description: "A pink lily and a white tulip with little pink buds and white blossoms, in blush wrapping with a white organza bow.",
          },
          {
            title: "Single Pink Lily",
            price: 200,
            image: "b51.png",
            description: "One pink lily in blush wrapping, tied with a shimmering organza bow.",
          },
        ],
      },

      /* ── GRAND BLOOMS: large bouquets ── */
      {
        id: "grand-blooms",
        makingTime: "2–3 days", // how long a piece takes to make before it ships
        name: "Grand Blooms",
        tag: "Large bouquets",
        description: "Large handmade bouquets, full of blooms and lovingly wrapped. Made for the big moments.",
        cover: "b23.png",          // the photo on the Grand Blooms card
        artworks: [
          {
            title: "Pink Tulip Grand Bouquet",
            price: 1200,
            image: "b7.png",
            description: "A full bunch of soft pink tulips layered in blush wrapping.",
            trending: 1,
          },
          {
            title: "Golden Sunflower Bouquet",
            price: 1300,
            image: "b3.png",
            description: "Bright sunflowers and little white daisies in warm latte wrapping.",
            trending: 2,
          },
          {
            title: "Photo Memory Bouquet",
            price: 700,
            image: "b9.png",
            description: "Pink lilies with your favourite printed photos tucked in between the blooms.",
            trending: 3,
          },
          {
            title: "Midnight Burgundy Bouquet",
            price: 600,
            image: "b21.png",
            description: "Deep burgundy lilies in black and gold wrapping, finished with a white bow.",
            trending: 4,
          },
          {
            title: "Chocolate & Lily Bouquet",
            price: 1800,
            image: "b11.png",
            description: "White lilies, a little teddy and favourite chocolates, all in one bouquet.",
            trending: 5,
          },
          {
            title: "Blue Plush Bouquet",
            price: 1500,
            image: "b4.png",
            description: "A cuddly plush friend among blue lilies and berries, wrapped in sky blue.",
            trending: 6,
          },
          {
            title: "Superhero Plush Bouquet",
            price: 1100,
            image: "b13.png",
            description: "A superhero plush with bold red and blue blooms in navy wrapping.",
            trending: 8,
          },
          {
            title: "Blush Tulip Bouquet",
            price: 800,
            image: "b1.png",
            description: "Soft pink tulips in blush and ivory wrapping, tied with a satin ribbon.",
          },
          {
            title: "Lily & Sunflower Garden Bouquet",
            price: 800,
            image: "b2.png",
            description: "Pink lilies, sunflowers and white daisies in a soft peach wrap.",
          },
          {
            title: "Pastel Photo Bouquet",
            price: 999,
            image: "b15.png",
            description: "Pastel lilies, roses and daisies with your printed photos.",
          },
          {
            title: "Pink Plush Bouquet",
            price: 1800,
            image: "b12.png",
            description: "A plush kitty among pink blooms and hearts, finished with pearls.",
          },
          {
            title: "Burgundy Lily Love Bouquet",
            price: 999,
            image: "b17.png",
            description: "Burgundy lilies and tulips in ivory wrapping with a love note.",
          },
          {
            title: "Peach Lily & Tulip Grand Bouquet",
            price: 1500,
            image: "b23.png",
            description: "Peach lilies and tulips with tiny white blossoms, in gold-edged peach wrapping and a pink ribbon bow.",
          },
          {
            title: "Navy & Yellow Lily Bouquet",
            price: 1300,
            image: "b24.png",
            description: "Yellow and navy lilies with little white blossoms, in navy and yellow wrapping with a small card.",
          },
          {
            title: "Burgundy & Sky Blue Bouquet",
            price: 1100,
            image: "b25.png",
            description: "Burgundy lilies and sky blue daisies in two-tone wrapping, with a small card.",
          },
          {
            title: "Midnight Blue Lily Bouquet",
            price: 700,
            image: "b27.png",
            description: "Blue and white lilies with blue blossom sprays in black wrapping, tied with a navy bow.",
          },
          {
            title: "Orange Sunflower Love Bouquet",
            price: 1200,
            image: "b28.png",
            description: "Orange sunflowers and little white daisies in white wrapping, with a “You are my LOVE” card and orange ribbons.",
          },
          {
            title: "Sunshine Sunflower Bouquet",
            price: 1200,
            image: "b29.png",
            description: "A full bunch of yellow sunflowers with white daisies, in cream and gold-edged wrapping.",
          },
          {
            title: "Pink Tulips with Love Note",
            price: 700,
            image: "b14.png",
            description: "Pink tulips in a pleated blush wrap with a short love note.",
          },
          {
            title: "Soft Pink Lily Bouquet",
            price: 800,
            image: "b26.png",
            description: "Pink lilies with tiny blossoms and green sprigs, in sheer grey wrapping with a shimmering ribbon.",
          },
          {
            title: "Leopard Print Grand Bouquet",
            price: 999,
            image: "b31.png",
            description: "A full bunch of leopard-print lilies in taupe wrapping, with a small card.",
          },
          {
            title: "Lavender Glow Bouquet",
            price: 600,
            image: "b32.png",
            description: "A yellow lily with tiny glowing lights, lilac blossoms and a purple tulip, in lavender wrapping.",
          },
          {
            title: "Black & White Lily Bouquet",
            price: 700,
            image: "b33.png",
            description: "Black and white lilies and tulips with tiny white blossoms, in black wrapping with a sheer ribbon.",
          },
          {
            title: "Plum & White Lily Bouquet",
            price: 750,
            image: "b49.png",
            description: "Plum lilies and white lilies with plum markings, in blush wrapping with soft ruffled edges.",
          },
          {
            title: "Pink Hearts & Blossoms Bouquet",
            price: 550,
            image: "shivelor_47_pink_heart_chenille_bouquet.jpeg",
            description: "Soft, fuzzy red hearts and pink blossoms, wrapped in sheer pink ribbon.",
          },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "little-keepsakes",
    makingTime: "1 day", // how long a piece takes to make before it ships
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
        price: 350,
        image: "k7.png",
        description: "A pastel lily, a sunny sunflower and a bright pink lily, each on its own key ring.",
      },
      {
        title: "Daisy Keychain",
        price: 70,
        image: "k3.png",
        description: "A white daisy with a sunny yellow centre, on a silver key ring.",
      },
      {
        title: "Pink Lily Keychain",
        price: 70,
        image: "k8.png",
        description: "A pink lily with deep rose edges and tiny white stamens.",
      },
      {
        title: "Blush Lily Keychain",
        price: 130,
        image: "k6.png",
        description: "A cream lily with soft pink tips on every petal.",
      },
      {
        title: "Blue Lily Keychain",
        price: 70,
        image: "k5.png",
        description: "A royal blue lily with soft white edges.",
      },
      {
        title: "Evil Eye Flower Keychain",
        price: 130,
        image: "k4.png",
        description: "A royal blue flower with an evil eye at its centre, for luck and protection.",
      },
      {
        title: "Burgundy Blossom Keychain",
        price: 50,
        image: "k18.png",
        description: "A deep burgundy flower with a single pearl at its centre, on a silver key ring.",
      },
      {
        title: "Bluebell Pearl Charm",
        price: 150,
        image: "k17.png",
        description: "Blue bellflowers on a green stem, tied with a gingham bow, on a pearl strap.",
      },
      {
        title: "Burgundy Posy Pearl Charm",
        price: 120,
        image: "k19.png",
        description: "A little cluster of burgundy flowers with pearls and a white satin bow, on a pearl strap.",
      },
      {
        title: "Burgundy Tulip Pearl Charm",
        price: 100,
        image: "k25.png",
        description: "Two burgundy tulips on long green stems, with a white ribbon bow and a pearl strap.",
      },
      {
        title: "Pink Blossom Pearl Charm",
        price: 100,
        image: "k23.png",
        description: "Two soft pink blossoms with golden centres on green stems, on a pearl strap.",
      },
      {
        title: "Lilac Blossom Bow Charm",
        price: 200,
        image: "k24.png",
        description: "Lilac flowers with pearl centres, finished with a purple satin bow.",
      },

      // ── Cute keychains & charms ──
      {
        title: "Cherry Keychain",
        price: 50,
        image: "k2.png",
        description: "Two red cherries on a curly green stem, on a gold key ring.",
      },
      {
        title: "Happy Cloud Keychain",
        price: 50,
        image: "k13.png",
        description: "A soft pink cloud with a little smiling face, on a ball chain.",
      },
      {
        title: "Moon & Star Keychains",
        price: 100,
        image: "k16.png",
        description: "A sky blue moon and a golden star. A sweet pair to share with someone special.",
      },
      {
        title: "Moon & Clouds Pearl Charm",
        price: 60,
        image: "k14.png",
        description: "A blue crescent moon resting on white clouds, dotted with pearls and tied with a satin bow.",
      },
      {
        title: "Spider Web Heart Keychain",
        price: 50,
        image: "k1.png",
        description: "A black spider web with a deep red heart caught in the middle.",
      },
      {
        title: "Red Strawberry Keychain",
        price: 50,
        image: "k20.png",
        description: "A plump red strawberry dotted with pearls, on a gold key ring.",
      },
      {
        title: "Pink Strawberry Pearl Charm",
        price: 70,
        image: "k21.png",
        description: "A blush pink strawberry with a green top and little pearls, on a pearl strap.",
      },
      {
        title: "Strawberry & Tulip Keychains",
        price: 299,
        image: "k28.png",
        description: "A pink strawberry and a bunch of pink tulips with a satin bow, each on its own gold key ring.",
      },
      {
        title: "Bunny Buddies Keychains",
        price: 250,
        image: "k29.png",
        description: "Two little white bunnies in pink hats, with rosy cheeks. A sweet pair to share.",
      },
      {
        title: "Lilac Bunny Keychain",
        price: 60,
        image: "k22.png",
        description: "A round lilac and white bunny with button eyes, on a pearl strap.",
      },
      {
        title: "Pink Butterfly Keychain",
        price: 250,
        image: "k30.jpg",
        description: "A pink butterfly with black and white wing tips and a sparkly pink heart, on a gold key ring.",
      },
      {
        title: "Football Jersey Keychain",
        price: 200,
        image: "k31.jpg",
        description: "A sky blue and white striped football jersey with the number 10, under a little black and white football.",
      },
      {
        title: "Superhero & Football Keychain",
        price: 300,
        image: "k32.jpg",
        description: "A red superhero mask bead and a little football, knotted on a dark brown cord.",
      },

      // ── Keychain pairs to share ──
      {
        title: "Avocado Pair Keychains",
        price: 100,
        image: "k33.jpg",
        description: "Two smiling avocado halves, one with the seed and one without. A sweet pair to share with your other half.",
      },
      {
        title: "Moon & Sun Keychains",
        price: 150,
        image: "k34.jpg",
        description: "A silver crescent moon with little craters and a golden swirled sun. A pair to share.",
      },
      {
        title: "You & Me Puzzle Keychains",
        price: 150,
        image: "k35.jpg",
        description: "Two puzzle pieces that fit together: a green \"You\" and a white flowery \"Me\". One for you, one for them.",
      },
      {
        title: "Bat Keychains",
        price: 150,
        image: "k36.jpg",
        description: "A pair of bat-shaped keychains, one in soft lilac and one in glossy black.",
      },

      // ── Bead & bag charms ──
      {
        title: "Cherry & Strawberry Bead Charms",
        price: 350,
        image: "k37.jpg",
        description: "Two pastel bead charms with cherries, a strawberry and a little flower, finished with lace ribbon.",
      },
      {
        title: "Fruit & Flower Charm Set",
        price: 550,
        image: "k38.jpg",
        description: "Bag charms with hand-painted watermelon, kiwi, apple, strawberries, flowers and a ladybird, plus a little yellow duck keychain.",
      },
      {
        title: "Tropical Fruit & Shell Charm",
        price: 299,
        image: "k39.jpg",
        description: "Watermelon, orange, strawberry, mango, flowers, a pink starfish and a seashell, all on one silver clip.",
      },
      {
        title: "Sweet Treats Charm",
        price: 120,
        image: "k40.jpg",
        description: "A cherry cupcake, an ice cream cone, two sprinkle donuts, a macaron and a pink bow, on a silver clip.",
      },
      {
        title: "Coffee Bear Bead Charm",
        price: 250,
        image: "k41.jpg",
        description: "Chocolate brown beads: a heart, a donut, a little bear, a coffee cup and a flower, on a gold clip.",
      },
      {
        title: "Blue Ghost & Evil Eye Charm",
        price: 250,
        image: "k42.jpg",
        description: "Blue and white painted beads with an evil eye, a little ghost and a flowery heart, finished with lace.",
      },
      {
        title: "Ocean Manta Ray Charm",
        price: 300,
        image: "k43.jpg",
        description: "A starry blue manta ray, a seashell and a little life ring, with brown suede tassels on a gold clasp.",
      },
      {
        title: "Book Lover Charm",
        price: 299,
        image: "k44.jpg",
        description: "Pink beads with a heart, a little book and a \"Books\" tag, tied with pink ribbon and lace.",
      },
      {
        title: "Personalized Sis Charm",
        price: 299,
        image: "k45.jpg",
        description: "Pink beads with a \"Sis\" heart, a name tag and a tiny book, with white lace. A sweet gift for your sister.",
      },
      {
        title: "Slay Letter Charm",
        price: 200,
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
        price: 250,
        image: "k48.jpg",
        description: "Five glossy hearts in leopard, cheetah, zebra and tiger print, on red cord with a burgundy suede tassel.",
      },
      {
        title: "Peppermint Candy Bag Charm",
        price: 250,
        image: "k49.jpg",
        description: "Red and white peppermint swirl beads with a red heart and a burgundy suede tassel, on a silver clip.",
      },

      // ── Photo frame keychain ──
      {
        title: "Yellow Bow Photo Frame Keychain",
        price: 150,
        image: "k27.png",
        description: "A little photo frame with a sunny yellow border and white bows, on a gold key ring.",
      },

      // ── Pocket mirrors ──
      {
        title: "Cherry Pocket Mirror",
        price: 60,
        image: "k12.png",
        description: "A round mirror in a pink braided frame, with red cherries and a little pearl.",
      },
      {
        title: "Blue Cherry Mirror Charm",
        price: 60,
        image: "k11.png",
        description: "A round mirror in a braided sky blue frame with blue cherries, on a silver chain.",
      },
      {
        title: "Tulip Pocket Mirror",
        price: 60,
        image: "k10.png",
        description: "A round mirror in soft pink, topped with a tulip bud and green leaves.",
      },
      {
        title: "Daisy Pocket Mirror",
        price: 150,
        image: "k9.png",
        description: "A round mirror framed by white daisy petals and green leaves, on a ball chain.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: "wearables",
    makingTime: "1 day", // how long a piece takes to make before it ships
    name: "Wearables",
    tag: "Handmade Accessories",
    description: "Handmade hair accessories and pretty pieces to wear, crafted by hand to add a little charm to every day.",
    // Photos go in  public/images/collections/wearables/
    cover: "shivelor_34_monarch_butterfly_hairpin.jpeg", // the photo on the "Wearables" card
    artworks: [
      // Add size or price to any piece with   details: "...",

      // ── Fuzzy flower clips ──
      {
        title: "Sunflower Claw Clip",
        image: "shivelor_54_yellow_sunflower_claw_clip.jpeg",
        description: "A bright, fuzzy sunflower with a deep brown centre, on a claw clip.",
      },
      {
        title: "Pink Gerbera Hair Clip",
        image: "shivelor_53_pink_gerbera_chenille_clip.jpeg",
        description: "A big, soft pink gerbera with a lilac and yellow centre and a tiny pearl.",
      },
      {
        title: "Lavender Flower Claw Clip",
        image: "shivelor_52_lavender_flower_claw_clip.jpeg",
        description: "Three fuzzy lavender flowers with pearl centres and green leaves, on a claw clip.",
      },
      {
        title: "Pink Blossom Hair Clip",
        image: "shivelor_55_pink_blossom_chenille_clip.jpeg",
        description: "Soft pink blossoms with pearl-tipped stamens, tucked between green leaves.",
      },

      // ── Clips with pearl drops ──
      {
        title: "Pink Lotus Pearl Clip",
        image: "shivelor_49_pink_lotus_pearl_clip.jpeg",
        description: "A soft pink lotus clip with pearl strings ending in two little lotus buds.",
      },
      {
        title: "Blue Flower Pearl Clip",
        image: "shivelor_50_blue_flower_pearl_clip.jpeg",
        description: "A fuzzy blue flower clip with pearl strings and two small blue blossoms dangling below.",
      },
      {
        title: "Pink Butterfly Pearl Clip",
        image: "shivelor_42_pink_butterfly_pearl_clip.jpeg",
        description: "A fuzzy pink butterfly clip with pearl strings and two pink blossoms dangling below.",
      },
      {
        title: "Sunflower Chain Clip",
        image: "shivelor_43_sunflower_chain_clip.jpeg",
        description: "A sunny sunflower clip with two tiny sunflowers hanging on fine gold chains.",
      },
      {
        title: "Blue Daisy Tassel Clip",
        image: "shivelor_41_blue_daisy_tassel_clip.jpeg",
        description: "A sky-blue daisy with a sunny centre, and pearl strings ending in little yellow tassels.",
      },
      {
        title: "Red Rose Cowrie Hair Clips",
        image: "shivelor_48_red_rose_cowrie_hairpin.jpeg",
        description: "Two crochet red roses joined by a pearl string and a strand of cowrie shells and tiny gold bells.",
      },

      // ── Headbands & flower crowns ──
      {
        title: "Pink Bunny Ears Headband",
        image: "shivelor_56_pink_bunny_ear_headband.jpeg",
        description: "Tall pink bunny ears with a row of pearl-centred pink flowers.",
      },
      {
        title: "Pink Pearl Flower Headband",
        image: "shivelor_46_pink_pearl_flower_headband.jpeg",
        description: "A white headband with a cluster of pink blossoms, each with a pearl centre, and green leaves.",
      },
      {
        title: "Pink & Sunflower Headbands",
        image: "shivelor_57_flower_headbands_duo.jpeg",
        description: "Pearl-centred pink blossoms and little sunflowers on soft flower headbands.",
      },
      {
        title: "Pink Blossom Flower Crown",
        image: "shivelor_39_chenille_flower_crown.jpeg",
        description: "Soft, fuzzy pink and white blossoms on a green vine, tied with a sheer white ribbon and pearls.",
      },

      // ── Gift sets ──
      {
        title: "Purple Blossom Gift Set",
        image: "shivelor_44_purple_chenille_gift_set.jpeg",
        description: "A matching lilac set: a big daisy clip, a flower headband, two small flower clips and a tulip keychain.",
      },
      {
        title: "Matching Headband & Clip Sets",
        image: "shivelor_45_chenille_custom_sets_flatlay.jpeg",
        description: "Headbands with matching clips in lots of colours: sunflowers, bows, bunny ears, butterflies and more.",
      },

      // ── Hair pins ──
      {
        title: "Sakura Hair Pin",
        image: "shivelor_30_sakura_hairpin.jpeg",
        description: "A pink cherry blossom slide with a matching pin, finished with a tiny pearl and charm.",
      },
      {
        title: "Sage Green Flower Hair Pin",
        image: "shivelor_58_sage_green_flower_hairpin.jpeg",
        description: "A sage green flower slide with a matching pin and a little silver chain.",
      },
      {
        title: "Blue Ring & Sunflower Hair Pins",
        image: "shivelor_51_blue_sunflower_hairpins_duo.jpeg",
        description: "Two fuzzy hair pins: a blue and white ring with tiny white flowers on a pearl string, and a sunny sunflower.",
      },
      {
        title: "Leopard & Gingham Hair Pins",
        image: "shivelor_35_clay_hairpins_pair.jpeg",
        description: "A playful pair: a leopard-print dome and a checked flower ring dotted with tiny orange blooms.",
      },

      // ── Butterflies, moths & feathers ──
      {
        title: "Monarch Butterfly Hair Pin",
        image: "shivelor_34_monarch_butterfly_hairpin.jpeg",
        description: "An orange and black monarch butterfly on a warm brown pin.",
      },
      {
        title: "Luna Moth Hair Pin",
        image: "shivelor_33_luna_moth_hairpin.jpeg",
        description: "A soft green luna moth with long trailing wings, on a dark pin.",
      },
      {
        title: "Blue Butterfly Claw Clip",
        image: "shivelor_40_blue_chenille_butterfly_clip.jpeg",
        description: "A fuzzy blue and black butterfly on a claw clip.",
      },
      {
        title: "Peacock Feather Hair Pin",
        image: "shivelor_31_peacock_feather_hairpin.jpeg",
        description: "A green peacock feather with a deep blue eye, and a string of blue and green beads at the end of the pin.",
      },

      // ── Bold & gothic ──
      {
        title: "Black Bat Hair Pin",
        image: "shivelor_59_black_bat_hairpin.jpeg",
        description: "A glossy black bat with a matching black pin.",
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
    makingTime: "4–5 days", // how long a piece takes to make before it ships
    name: "Creative Projects",
    tag: "Custom Craft",
    description: "Intricate architectural dioramas, 3D science models, and bespoke conceptual exhibits made with precision and care.",
    // Photos go in  public/images/collections/creative-projects/
    cover: "shivelor_63_animal_glasses_trays_set.jpeg", // the photo on the "Creative Projects" card
    artworks: [
      // Add size or price to any piece with   details: "...",

      // ── Glasses trays and holders ──
      {
        title: "Animal Glasses Trays",
        image: "shivelor_63_animal_glasses_trays_set.jpeg",
        description: "Glossy animal-face trays to rest your glasses on: fox, koala, bears, cats, frog and bunny.",
      },
      {
        title: "Tiger & Bear Glasses Trays",
        image: "shivelor_70_cat_bear_glasses_trays.jpeg",
        description: "A striped orange tiger and a brown bear, each a little tray that keeps your glasses safe.",
      },
      {
        title: "Bear Pen & Glasses Holder",
        image: "shivelor_71_ceramic_bear_pen_holder.jpeg",
        description: "A soft blue bear pot that holds your pens and wears your glasses on its nose.",
      },

      // ── Jewellery stands ──
      {
        title: "Ballerina Jewellery Stand",
        image: "shivelor_68_ballerina_jewelry_stand.jpeg",
        description: "A black ballerina in mid-pose, with arms and leg stretched out to hold chains and bangles.",
      },
      {
        title: "Sage Tree Jewellery Stand",
        image: "shivelor_69_sage_tree_jewelry_stand.jpeg",
        description: "A sage green tree with branches for necklaces and a round tray below for rings.",
      },

      // ── Fun for desk and home ──
      {
        title: "Black Cat Earbud Holder",
        image: "shivelor_67_black_cat_earbud_holder.jpeg",
        description: "A cheeky black cat with yellow eyes, holding one earbud up in each paw.",
      },
      {
        title: "Little People Succulent Planters",
        image: "shivelor_65_people_succulent_planters.jpeg",
        description: "White planters shaped like little people who sit, lounge and dangle their legs off the shelf.",
      },
      {
        title: "Pastel Blob Wall Shelves",
        image: "shivelor_73_pastel_blob_wall_shelves.jpeg",
        description: "Playful blob-shaped wall shelves in soft pastels, perfect for showing off tiny treasures.",
      },

      // ── Mirrors and jute craft ──
      {
        title: "Pink Hearts Clay Mirror",
        image: "shivelor_74_pink_hearts_clay_mirror.jpeg",
        description: "A mirror framed all the way round with handmade clay hearts in shades of pink.",
      },
      {
        title: "Jute Spiral Mirror",
        image: "shivelor_75_gold_jute_spiral_mirror.jpeg",
        description: "A wall mirror bordered with coiled jute spirals, big and small, with a soft golden shine.",
      },
      {
        title: "Jute Rope Round Tray",
        image: "shivelor_76_jute_rope_round_tray.jpeg",
        description: "A round tray wound from jute rope, with a border of open rope rings.",
      },

      // ── Clay games ──
      {
        title: "Soot & Flame Tic-Tac-Toe",
        image: "shivelor_77_ghibli_clay_tic_tac_toe.jpeg",
        description: "A grey clay tic-tac-toe board with fuzzy black soot pieces and little flames, plus a lidded bowl to store them.",
      },
      {
        title: "Forest Friend Tic-Tac-Toe",
        image: "shivelor_78_cat_clay_tic_tac_toe.jpeg",
        description: "A grey forest friend tray with a tic-tac-toe grid on its tummy, played with soot pieces and green leaves.",
      },

      // ── Home decor ──
      {
        title: "Little Hearts Candle Holder",
        image: "shivelor_79_white_hearts_candle_holder.jpeg",
        description: "A cream candle holder with a loop handle, dotted with tiny red hearts.",
      },
      {
        title: "Wavy Wall Vase",
        image: "shivelor_80_cream_wavy_wall_vase.jpeg",
        description: "A cream wall pocket with soft wavy edges, made to hold a few stems.",
      },
      {
        title: "Black & Gold Figurine Trio",
        image: "shivelor_81_black_gold_trio_figurines.jpeg",
        description: "Three tall, slender figures in matte black, hand-detailed with gold patterns.",
      },
      {
        title: "Painted Geometric Bottles",
        image: "shivelor_82_terracotta_geometric_bottles.jpeg",
        description: "Glass bottles hand-painted with bold lines and curves in terracotta, cream and blush.",
      },

      // ── Planters and garden friends ──
      {
        title: "Green Snake Planter",
        image: "shivelor_88_green_snake_planter.jpeg",
        description: "A green snake with detailed scales, coiled around to make a pot for your plant.",
      },
      {
        title: "Sage Turtle Planter",
        image: "shivelor_89_sage_turtle_planter.jpeg",
        description: "A sage green clay turtle that carries a small plant in its shell.",
      },
      {
        title: "Frog & Lotus Leaf Incense Holder",
        image: "shivelor_90_frog_lotus_incense_holder.jpeg",
        description: "A thoughtful little frog sitting on a green lotus leaf, holding your incense stick.",
      },

      // ── Miniatures ──
      {
        title: "Miniature Music Instruments",
        image: "shivelor_85_miniature_instruments_diorama.jpeg",
        description: "A miniature set of Indian instruments: harmonium, tabla, sitar, dholak, damru and more.",
      },
      {
        title: "Miniature Music Instruments on Yellow",
        image: "shivelor_91_yellow_instruments_diorama.jpeg",
        description: "Miniature Indian instruments on a bright yellow base: veena, tabla, shehnai, mridangam and more.",
      },
      {
        title: "Maroon & Black Miniature Kitchen Set",
        image: "shivelor_92_maroon_black_clay_kitchen_set.jpeg",
        description: "A miniature traditional kitchen set in maroon and black with fine white patterns: chakla-belan, grinding stones, soop and more.",
      },
      {
        title: "Yellow Miniature Kitchen Set",
        image: "shivelor_93_yellow_wooden_kitchen_set.jpeg",
        description: "A miniature traditional kitchen set in sunny yellow, hand-painted with white flowers.",
      },

      // ── Wedding keepsakes ──
      {
        title: "Miniature Wedding Thali Set",
        image: "shivelor_94_miniature_wedding_thali_set.jpeg",
        description: "Six miniature wedding thalis with tiny clothes, sarees, bangles, bananas and haldi-kumkum bowls.",
      },
      {
        title: "Shubh Vivah Wedding Soop",
        image: "shivelor_95_yellow_shubh_vivah_soop.jpeg",
        description: "A yellow bamboo soop painted with the wedding knot and \"Shubh Vivah\", edged in gold lace.",
      },
      {
        title: "Red Lotus Wedding Soop",
        image: "shivelor_96_red_lotus_wedding_soop.jpeg",
        description: "A red bamboo soop painted with the wedding knot and a white lotus border, edged in gold lace.",
      },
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
