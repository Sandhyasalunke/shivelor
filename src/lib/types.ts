/* =====================================================================
   The "shape" of your content files.
   Because of these types, VS Code underlines mistakes in
   content/catalogue.ts and content/site-settings.ts in red, and suggests
   the right field names as you type.
   ===================================================================== */

/** One artwork inside a collection. */
export type Artwork = {
  /** The artwork's name, e.g. "Peacock Mandala". */
  title: string;
  /** Photo file name inside public/images/collections/<collection id>/, e.g. "peacock-mandala.jpg". */
  image: string;
  /** A sentence or two about the piece (optional). */
  description?: string;
  /** Short facts: size, materials, price… (optional). */
  details?: string;
  /** Price in rupees, numbers only, e.g. 350. Leave out while the price is not decided. */
  price?: number;
  /** How long this piece takes to make, e.g. "4–5 days". Leave out to use the collection's time. */
  makingTime?: string;
  /** Show this piece in the homepage "Trending" section: true, or a number (1, 2, 3…) for its place there. */
  trending?: boolean | number;
};

/** A smaller collection inside a collection, e.g. "Mini Blooms" inside Blooming Bouquets.
    It gets its own page; its photos stay in the main collection's folder. */
export type Subcollection = {
  /** Lowercase-with-hyphens name, used in the page address, e.g. "mini-blooms". */
  id: string;
  /** The name visitors see. */
  name: string;
  /** Small label above the name on its card, e.g. "Small bouquets" (optional). */
  tag?: string;
  /** A sentence on its card (optional). */
  description?: string;
  /** Photo on its card (default: its first artwork photo). */
  cover?: string;
  /** Which part of the card photo stays visible: "center", "top"… */
  coverFocus?: string;
  /** How long its pieces take to make, e.g. "2 days". Leave out to use the main collection's time. */
  makingTime?: string;
  /** The artworks in it, in display order. */
  artworks: Artwork[];
};

/** One collection (category), e.g. Lippan Art. */
export type Collection = {
  /** Lowercase-with-hyphens name. Must match the photo folder name. */
  id: string;
  /** The name visitors see. */
  name: string;
  /** Small label on the card photo, e.g. "Mural Art". */
  tag?: string;
  /** Shown on the homepage card and at the top of the collection page. */
  description?: string;
  /** Cover photo file name (default "cover.jpg"). */
  cover?: string;
  /** Which part of the cover photo stays visible: "center", "top", "center top"… */
  coverFocus?: string;
  /** true = card shows "Peek Preview" and the page invites people to the Collector's Circle. */
  comingSoon?: boolean;
  /** true = hide this collection everywhere without deleting it. */
  hidden?: boolean;
  /** How long pieces in this collection take to make, e.g. "2–3 days". */
  makingTime?: string;
  /** The artworks in this collection, in display order.
      (Leave this out when the collection has subcollections: their artworks go inside them.) */
  artworks?: Artwork[];
  /** OPTIONAL: split the collection into smaller ones, each with its own page. */
  subcollections?: Subcollection[];
};

export type SiteSettings = {
  contact: {
    whatsapp: string;
    email: string;
    instagram: string;
  };
  messages: {
    general: string;
    collection: string;
    artwork: string;
    commission: string;
    emailSubject: string;
  };
  brand: {
    name: string;
    logoImage: string;
    tagline: string;
    footerLabel: string;
    seoTitle: string;
    seoDescription: string;
  };
  navigation: {
    home: string;
    collections: string;
    allCollections: string;
    commissions: string;
    about: string;
    contact: string;
  };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      text: string;
      primaryButton: string;
      secondaryButton: string;
      highlights: string[];
      image: string;
      imageFocus: string;
      imageCaption: string;
      imageTag: string;
      imageLink: string;
      badgeLabel: string;
      badgeText: string;
    };
    collections: {
      eyebrow: string;
      title: string;
      subtitle: string;
      exploreLabel: string;
      previewLabel: string;
    };
    trending: {
      show: boolean;
      collectionId: string;
      maxItems: number;
      eyebrow: string;
      title: string;
      subtitle: string;
      badge: string;
      viewLabel: string;
      viewAllLabel: string;
      viewAllText: string;
    };
    philosophy: {
      eyebrow: string;
      title: string;
      text: string;
      quote: string;
      buttonLabel: string;
      buttonLink: string;
      image: string;
      imageFocus: string;
      badgeLabel: string;
      badgeText: string;
    };
    collectorsCircle: {
      eyebrow: string;
      title: string;
      text: string;
      placeholder: string;
      button: string;
      finePrint: string;
      emailSubject: string;
      emailBody: string;
      thankYou: string;
    };
  };
  collectionPage: {
    askWhatsapp: string;
    askEmail: string;
    enquireButton: string;
    makingTimeLabel: string;
    photoComingSoon: string;
    emptyTitle: string;
    emptyText: string;
    otherCollectionsTitle: string;
    switchLabel: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    text: string;
    whatsappTitle: string;
    whatsappText: string;
    whatsappButton: string;
    emailTitle: string;
    emailText: string;
    emailButton: string;
    notSetYet: string;
    instagramText: string;
    commissionsEyebrow: string;
    commissionsTitle: string;
    commissionsText: string;
    commissionsWhatsapp: string;
    commissionsEmail: string;
  };
  cart: {
    title: string;
    addButton: string;
    inCartButton: string;
    empty: string;
    browse: string;
    quantity: string;
    less: string;
    more: string;
    remove: string;
    clear: string;
    summaryTitle: string;
    pieces: string;
    shipping: string;
    shippingNote: string;
    subtotal: string;
    makingTimeLabel: string;
    orderMakingTime: string;
    orderButton: string;
    orderNote: string;
    whatsappIntro: string;
    whatsappOutro: string;
  };
  notFound: {
    title: string;
    text: string;
    button: string;
  };
  footer: {
    quickLinksTitle: string;
    collectionsTitle: string;
    contactTitle: string;
    bespokeTitle: string;
    bespokeText: string;
    copyright: string;
    bottomLinks: { label: string; link: string }[];
  };
};

/* ---------- Data prepared by the website (you don't write these) ---------- */

/** A photo after checking whether the file really exists. */
export type Img = {
  /** Web address of the photo, or null if the file is missing. */
  src: string | null;
  /** Where the photo should be saved (shown in placeholders while previewing). */
  expected: string;
};

export type ResolvedArtwork = {
  slug: string;
  /** The piece's id in the shopping cart: "<collection id>/<slug>". */
  cartId: string;
  title: string;
  description: string;
  details: string;
  /** Price in rupees; null = no price given yet. */
  price: number | null;
  /** Making time for this piece ("" = none given): its own, else its subcollection's, else its collection's. */
  makingTime: string;
  trending: boolean;
  /** Place in the Trending section (1 = first); 0 = no number given. */
  trendingOrder: number;
  /** Link that opens this piece on its page, e.g. /collections/lippan-art/#peacock-mandala */
  href: string;
  image: Img;
};

export type ResolvedSubcollection = {
  id: string;
  name: string;
  tag: string;
  description: string;
  cover: Img;
  coverFocus: string;
  href: string;
  artworks: ResolvedArtwork[];
};

export type ResolvedCollection = {
  id: string;
  name: string;
  tag: string;
  description: string;
  comingSoon: boolean;
  cover: Img;
  coverFocus: string;
  href: string;
  /** Every piece in the collection, including those inside subcollections. */
  artworks: ResolvedArtwork[];
  /** Empty when the collection is not split. */
  subcollections: ResolvedSubcollection[];
};
