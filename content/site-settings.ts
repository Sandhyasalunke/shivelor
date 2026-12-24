/* =====================================================================
   SHIVELOR — SITE SETTINGS
   ---------------------------------------------------------------------
   This file holds:
     1. Your contact details (WhatsApp, email, Instagram)
     2. The ready-made messages visitors send you
     3. All the text on the website

   Your collections and artworks are NOT here. They are in
   content/catalogue.ts

   HOW TO EDIT SAFELY
   • Only change the words between the quote marks "like this".
   • Keep the quote marks and the comma at the end of each line.
   • If you need a quote mark inside your text, use ’ or “ ” instead of ".
   • VS Code underlines mistakes in red. Hover over the red line to see why.
   • Save the file and the website preview updates by itself.
   ===================================================================== */

import type { SiteSettings } from "@/lib/types";

export const settings: SiteSettings = {

  /* ------------------------------------------------------------------
     1. YOUR CONTACT DETAILS
     ------------------------------------------------------------------ */
  contact: {
    // Your WhatsApp number with country code, e.g. "+91 98765 43210"
    //   OR paste your WhatsApp link, e.g. "https://wa.me/919876543210"
    //   (a WhatsApp Business link like "https://wa.me/message/ABC123" also works).
    // Every WhatsApp button on the website will then open a chat with you.
    // Leave it as "" until you add it.
    whatsapp: "+91 81438 29415",

    // Your email address. Example: "hello@shivelor.com"
    email: "",

    // OPTIONAL: your Instagram username without the @. Example: "shivelor"
    // Leave it as "" and Instagram will not appear on the website.
    instagram: "",
  },

  /* ------------------------------------------------------------------
     2. READY-MADE MESSAGES
     When a visitor taps a WhatsApp or Email button, this text is already
     typed for them. {artwork} and {collection} are filled in automatically.
     Keep those words in curly brackets exactly as they are.
     ------------------------------------------------------------------ */
  messages: {
    general:      "Hello Shivelor! I’d love to know more about your handmade creations.",
    collection:   "Hello Shivelor! I’d love to know more about your {collection} collection.",
    artwork:      "Hello Shivelor! I’m interested in “{artwork}” from your {collection} collection. Could you share more details?",
    commission:   "Hello Shivelor! I’d like to discuss a custom commission.",
    emailSubject: "Enquiry from the Shivelor website",
  },

  /* ------------------------------------------------------------------
     3. BRAND
     ------------------------------------------------------------------ */
  brand: {
    name: "Shivelor",
    // OPTIONAL: if you have a logo image, put it in public/images/site/ and
    // write its path here, e.g. "images/site/logo.png". Leave "" to show the name.
    logoImage: "",
    tagline: "A little world of handmade creativity, thoughtful gifts, and artistic expressions made with love.",
    footerLabel: "Handmade Boutique",
    // What Google and link previews (WhatsApp, Instagram…) show for your site
    seoTitle: "Shivelor — Handmade Art & Thoughtful Gifts",
    seoDescription: "Shivelor is a little world of handmade creativity, thoughtful gifts and artistic expressions — every creation made with care and love.",
  },

  /* ------------------------------------------------------------------
     4. MENU LABELS (top of every page)
     ------------------------------------------------------------------ */
  navigation: {
    home: "Home",
    collections: "Collections",
    allCollections: "View all collections",
    commissions: "Commissions",
    about: "About Us",
    contact: "Contact",
  },

  /* ------------------------------------------------------------------
     5. HOMEPAGE TEXT
     ------------------------------------------------------------------ */
  home: {

    // The big section at the top of the homepage
    hero: {
      eyebrow: "Handmade with love",
      title: "Art that stays with you.",
      text: "Discover thoughtful handmade creations, artistic treasures, and meaningful gifts made with love.",
      primaryButton: "Explore Our Collections",
      secondaryButton: "",  // OPTIONAL italic link to the About section ("" = none)
      highlights: [
        "Handcrafted in Small Batches",
        "Bespoke Personalization",
        "Authentic Provenance",
      ],
      // The large framed photo on the right shows your bouquets.
      // It uses the Blooming Bouquets cover photo. If that photo isn't added
      // yet, it shows your first Trending bouquet instead.
      // To use a different photo, change this path, e.g. "images/site/hero.jpg"
      image: "images/collections/blooming-bouquets/home.png",
      // Which part of the photo to keep in view: "center", "top", "bottom",
      // "left", "right", or a mix such as "center top".
      imageFocus: "center",
      imageCaption: "Blooming Bouquets",
      imageTag: "Everlasting",
      // Where visitors go when they click the photo
      imageLink: "/collections/blooming-bouquets/",
      // OPTIONAL maroon tab on the photo. Leave both as "" for no tab.
      badgeLabel: "",
      badgeText: "",
    },

    // The collection cards section
    collections: {
      eyebrow: "Our Curated Realms",
      title: "Explore Our Creations",
      subtitle: "Every creation has a story.",
      exploreLabel: "Explore Collection",
      previewLabel: "Peek Preview", // used on "coming soon" collections
    },

    // The "Trending Bouquets" section.
    // It shows the bouquets you mark with  trending: true  in content/catalogue.ts
    // (if none are marked, it shows the first bouquets in the collection).
    trending: {
      show: true,                         // false = hide this section
      collectionId: "blooming-bouquets",  // which collection it takes pieces from
      maxItems: 8,                        // how many pieces to show at most
      eyebrow: "Trending Now",
      title: "Trending Bouquets",
      subtitle: "Everlasting blooms our collectors are loving this season.",
      badge: "",                          // OPTIONAL small maroon label on each card ("" = none)
      viewLabel: "View Bouquet",
      viewAllLabel: "View all bouquets",
      viewAllText: "Explore the full Blooming Bouquets collection",
    },

    // The "More than just art" section (this is your About Us section)
    philosophy: {
      eyebrow: "Our Philosophy",
      title: "More than just art.",
      text: "Shivelor is a little world of handmade creativity, thoughtful gifts, and artistic expressions. Every creation is made with care, bringing beauty and meaning to your special moments.",
      quote: "“We believe true luxury resides in the human touch — the quiet hours spent kneading clay, placing mirrors by hand, and knotting silk ribbons.”",
      buttonLabel: "Commission a Piece",
      buttonLink: "/contact/#commissions",
      image: "images/site/philosophy.jpg",
      imageFocus: "center",
      badgeLabel: "100% Handcrafted",
      badgeText: "Made with Care & Devotion",
    },

    // The dark "Collector's Circle" section
    collectorsCircle: {
      eyebrow: "Collector’s Circle",
      title: "Something beautiful is always in the making.",
      text: "New creations, new ideas, and more handmade treasures are coming soon. Join the Collector’s Circle for early access to seasonal releases.",
      placeholder: "Enter your email address",
      button: "Notify Me",
      finePrint: "Private invitations only. No digital spam, only handcrafted announcements.",
      // When a visitor presses "Notify Me", their email app opens a message
      // to YOUR email address with the text below. {email} is their address.
      emailSubject: "Join the Collector’s Circle",
      emailBody: "Hello Shivelor! Please add me to the Collector’s Circle for early access to new creations.\n\nMy email: {email}",
      thankYou: "Thank you! Your email app is opening. Just press Send to join.",
    },
  },

  /* ------------------------------------------------------------------
     6. COLLECTION PAGE TEXT (one page per collection)
     ------------------------------------------------------------------ */
  collectionPage: {
    askWhatsapp: "Ask on WhatsApp",  // shown only on collections that have no photos yet
    askEmail: "Email Us",
    enquireButton: "Enquire",
    makingTimeLabel: "Handmade to order · ships in", // followed by the making time, e.g. "2–3 days"
    photoComingSoon: "Photograph coming soon",
    emptyTitle: "New pieces are being photographed.",
    emptyText: "Photos for this collection are on their way. Message us to see what is available right now. We would love to show you.",
    otherCollectionsTitle: "Explore other collections",
    // The two small cards at the top of the Mini Blooms / Grand Blooms pages
    switchLabel: "Explore",       // under the name of the other card
  },

  /* ------------------------------------------------------------------
     7. CONTACT PAGE TEXT
     ------------------------------------------------------------------ */
  contactPage: {
    eyebrow: "Get in Touch",
    title: "Let’s create something beautiful.",
    text: "Message us about a piece you love, ask what is available, or share an idea for something made just for you.",
    whatsappTitle: "WhatsApp",
    whatsappText: "The quickest way to reach us. Send a message or a photo of what you have in mind.",
    whatsappButton: "Chat on WhatsApp",
    emailTitle: "Email",
    emailText: "Prefer email? Write to us and we will reply personally.",
    emailButton: "Send an Email",
    notSetYet: "Coming soon",
    instagramText: "Follow Shivelor on Instagram",
    commissionsEyebrow: "Bespoke Orders",
    commissionsTitle: "Custom commissions",
    commissionsText: "Crafting individual personalized artifacts on prior commission. Share your idea, the occasion and the space it is for, and we will guide you from there.",
    commissionsWhatsapp: "Start on WhatsApp",
    commissionsEmail: "Start by Email",
  },

  /* ------------------------------------------------------------------
     8. "PAGE NOT FOUND" PAGE
     ------------------------------------------------------------------ */
  cart: {
    title: "Your Cart",
    addButton: "Add to cart",
    inCartButton: "In cart · View",
    empty: "Your cart is empty.",
    browse: "Browse the collections",
    quantity: "Quantity",
    less: "One less",
    more: "One more",
    remove: "Remove",
    clear: "Empty the cart",
    summaryTitle: "Order summary",
    pieces: "Pieces ({count})",
    shipping: "Delivery",
    shippingNote: "Confirmed on WhatsApp",
    subtotal: "Total",
    makingTimeLabel: "Ships in",
    orderMakingTime: "Everything is handmade to order. Your parcel ships in",
    orderButton: "Order on WhatsApp",
    orderNote: "This opens WhatsApp with your order already typed. We confirm the delivery charge and share payment details there.",
    // The message that is typed for the customer in WhatsApp
    whatsappIntro: "Hello Shivelor! I would like to order:",
    whatsappOutro: "Please confirm the delivery charge and payment details.",
  },

  notFound: {
    title: "This page wandered off.",
    text: "The page you are looking for may have moved. Our collections are just a click away.",
    button: "Back to the homepage",
  },

  /* ------------------------------------------------------------------
     9. FOOTER (bottom of every page)
     ------------------------------------------------------------------ */
  footer: {
    quickLinksTitle: "Quick Links",
    collectionsTitle: "Artisan Collections",
    contactTitle: "Contact Us",
    // OPTIONAL small box under "Contact Us" in the footer. Leave both "" for no box.
    bespokeTitle: "",
    bespokeText: "",
    // {year} becomes the current year automatically
    copyright: "© {year} Shivelor. All rights reserved. Handcrafted with love & devotion.",
    // OPTIONAL links at the bottom right, for example when you have a
    // privacy policy page:  { label: "Privacy Policy", link: "/privacy/" },
    bottomLinks: [
    ],
  },
};
