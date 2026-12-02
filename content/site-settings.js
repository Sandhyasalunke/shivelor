/* =====================================================================
   SHIVELOR — SITE SETTINGS
   ---------------------------------------------------------------------
   This file holds:
     1. Your contact details (WhatsApp, email, Instagram)
     2. The ready-made messages visitors send you
     3. All the text on the website

   Your collections and artworks are NOT here — they are in
   content/catalogue.js

   HOW TO EDIT SAFELY
   • Only change the words between the quote marks "like this".
   • Keep the quote marks and the comma at the end of each line.
   • If you need a quote mark inside your text, use ’ or “ ” instead of ".
   • After saving, refresh the website in your browser to see the change.
   • If the page goes blank, undo your last change — a comma or quote
     mark is probably missing. (See WEBSITE_UPDATE_GUIDE.md, section 9.)
   ===================================================================== */

window.SHIVELOR_SETTINGS = {

  /* ------------------------------------------------------------------
     1. YOUR CONTACT DETAILS
     ------------------------------------------------------------------ */
  contact: {
    // Your WhatsApp number, with country code. Example: "+91 98765 43210"
    // Spaces and the + sign are fine. Leave it as "" until you add it.
    whatsapp: "",

    // Your email address. Example: "hello@shivelor.com"
    email: "",

    // OPTIONAL — your Instagram username without the @. Example: "shivelor"
    // Leave it as "" and Instagram will not appear on the website.
    instagram: "",
  },

  /* ------------------------------------------------------------------
     2. READY-MADE MESSAGES
     When a visitor taps a WhatsApp or Email button, this text is already
     typed for them. {artwork} and {collection} are filled in automatically
     — keep those words in curly brackets exactly as they are.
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
    // OPTIONAL — if you have a logo image, put it in images/site/ and write
    // its path here, e.g. "images/site/logo.png". Leave "" to show the name.
    logoImage: "",
    tagline: "A little world of handmade creativity, thoughtful gifts, and artistic expressions made with love.",
    footerLabel: "Atelier & Boutique",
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
     5. HOMEPAGE TEXT  (index.html)
     ------------------------------------------------------------------ */
  home: {

    // The big section at the top of the homepage
    hero: {
      eyebrow: "Handmade with love",
      title: "Art that stays with you.",
      text: "Discover thoughtful handmade creations, artistic treasures, and meaningful gifts made with love.",
      primaryButton: "Explore Our Collections",
      secondaryButton: "Discover Our Story",
      highlights: [
        "Handcrafted in Small Batches",
        "Bespoke Personalization",
        "Authentic Provenance",
      ],
      // The large framed photo on the right
      image: "images/site/hero.jpg",
      // Which part of the photo to keep in view: "center", "top", "bottom",
      // "left", "right", or a mix such as "center top".
      imageFocus: "center",
      imageCaption: "Lippan & Mirror Artwork",
      imageTag: "Bespoke Craft",
      badgeLabel: "Atelier Certified",
      badgeText: "Devoted Craftsmanship",
    },

    // The collection cards section
    collections: {
      eyebrow: "Our Curated Realms",
      title: "Explore Our Creations",
      subtitle: "Every creation has a story.",
      exploreLabel: "Explore Collection",
      previewLabel: "Peek Preview", // used on "coming soon" collections
    },

    // The "More than just art" section (this is your About Us section)
    philosophy: {
      eyebrow: "Our Philosophy",
      title: "More than just art.",
      text: "Shivelor is a little world of handmade creativity, thoughtful gifts, and artistic expressions. Every creation is made with care, bringing beauty and meaning to your special moments.",
      quote: "“We believe true luxury resides in the human touch — the quiet hours spent kneading clay, placing mirrors by hand, and knotting silk ribbons.”",
      buttonLabel: "Commission a Piece",
      buttonLink: "contact.html#commissions",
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
      thankYou: "Thank you! Your email app is opening — just press Send to join.",
    },
  },

  /* ------------------------------------------------------------------
     6. COLLECTION PAGE TEXT  (collection.html — one page per collection)
     ------------------------------------------------------------------ */
  collectionPage: {
    breadcrumbHome: "Home",
    breadcrumbCollections: "Collections",
    pieceSingular: "piece",
    piecePlural: "pieces",
    askWhatsapp: "Ask on WhatsApp",
    askEmail: "Email Us",
    enquireButton: "Enquire",
    photoComingSoon: "Photograph coming soon",
    emptyTitle: "New pieces are being photographed.",
    emptyText: "Photos for this collection are on their way. Message us to see what is available right now — we would love to show you.",
    comingSoonTitle: "Something beautiful is in the making.",
    comingSoonText: "This collection is still in the atelier. Join the Collector’s Circle to see it first.",
    otherCollectionsTitle: "Explore other collections",
    notFoundTitle: "We couldn’t find that collection.",
    notFoundText: "It may have been renamed. Please choose one of our collections below.",
  },

  /* ------------------------------------------------------------------
     7. CONTACT PAGE TEXT  (contact.html)
     ------------------------------------------------------------------ */
  contactPage: {
    eyebrow: "Atelier Contact",
    title: "Let’s create something beautiful.",
    text: "Message us about a piece you love, ask what is available, or share an idea for something made just for you.",
    whatsappTitle: "WhatsApp",
    whatsappText: "The quickest way to reach us. Send a message or a photo of what you have in mind.",
    whatsappButton: "Chat on WhatsApp",
    emailTitle: "Email",
    emailText: "Prefer email? Write to us and we will reply personally.",
    emailButton: "Send an Email",
    notSetYet: "Coming soon",
    instagramText: "Follow the atelier on Instagram",
    commissionsEyebrow: "Bespoke Orders",
    commissionsTitle: "Custom commissions",
    commissionsText: "Crafting individual personalized artifacts on prior commission. Share your idea, the occasion and the space it is for, and we will guide you from there.",
    commissionsWhatsapp: "Start on WhatsApp",
    commissionsEmail: "Start by Email",
  },

  /* ------------------------------------------------------------------
     8. FOOTER (bottom of every page)
     ------------------------------------------------------------------ */
  footer: {
    quickLinksTitle: "Quick Links",
    collectionsTitle: "Artisan Collections",
    contactTitle: "Atelier Contact",
    bespokeTitle: "Bespoke Orders",
    bespokeText: "Crafting individual personalized artifacts on prior commission.",
    // {year} becomes the current year automatically
    copyright: "© {year} Shivelor. All rights reserved. Handcrafted with love & devotion.",
    // OPTIONAL links at the bottom right, for example when you have a
    // privacy policy page:  { label: "Privacy Policy", link: "privacy.html" },
    bottomLinks: [
    ],
  },
};
