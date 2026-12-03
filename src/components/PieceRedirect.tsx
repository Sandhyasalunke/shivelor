"use client";

import { useEffect } from "react";

/* Older links such as /collections/blooming-bouquets/#pink-tulip-grand-bouquet
   opened a piece on the main collection page. When a collection is split
   (Mini Blooms / Grand Blooms), that page only shows the two cards, so this
   sends the visitor on to the page where the piece now lives. */
export function PieceRedirect({ links }: { links: Record<string, string> }) {
  useEffect(() => {
    const go = () => {
      const href = links[decodeURIComponent(window.location.hash.slice(1))];
      if (href) window.location.replace(href);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, [links]);
  return null;
}
