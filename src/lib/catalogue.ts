/* Turns content/catalogue.ts into ready-to-display data. */
import { catalogue } from "@content/catalogue";
import { settings } from "@content/site-settings";
import { resolveImage } from "./images";
import { slugify } from "./text";
import type { Artwork, Img, ResolvedArtwork, ResolvedCollection, ResolvedSubcollection } from "./types";

/** "peacock.jpg" -> images/collections/<id>/peacock.jpg ; full paths are kept. */
function inFolder(id: string, file: string | undefined): string {
  const value = (file ?? "").trim();
  if (!value) return "";
  return /[\\/]/.test(value) || /^https?:/i.test(value) ? value : `images/collections/${id}/${value}`;
}

/** The given cover photo if it exists, otherwise the first artwork photo. */
function coverOf(cover: Img, artworks: ResolvedArtwork[]): Img {
  if (cover.src) return cover;
  const firstWithPhoto = artworks.find((a) => a.image.src);
  return firstWithPhoto ? { ...firstWithPhoto.image } : cover;
}

export function getCollections(): ResolvedCollection[] {
  return catalogue
    .filter((c) => c && !c.hidden)
    .map((c) => {
      const id = slugify(c.id || c.name);
      const href = `/collections/${id}/`;
      const used = new Set<string>();

      // Shared by the collection and its subcollections, so every piece gets
      // a different id even across Mini / Grand etc.
      const resolveArtworks = (list: Artwork[] | undefined, pageHref: string, makingTime = ""): ResolvedArtwork[] =>
        (list ?? [])
          .filter((a) => a && (a.title || a.image))
          .map((a) => {
            // a unique, readable id for each artwork (used in links like #peacock-mandala)
            const base = slugify(a.title || a.image) || "artwork";
            let slug = base;
            for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
            used.add(slug);
            return {
              slug,
              cartId: `${id}/${slug}`,
              title: a.title || "Untitled",
              description: a.description ?? "",
              details: a.details ?? "",
              price: typeof a.price === "number" && a.price > 0 ? a.price : null,
              // the piece's own making time, else the (sub)collection's
              makingTime: (a.makingTime ?? makingTime).trim(),
              trending: Boolean(a.trending),
              trendingOrder: typeof a.trending === "number" && a.trending > 0 ? a.trending : 0,
              href: `${pageHref}#${slug}`,
              // subcollection photos live in the main collection's folder
              image: resolveImage(inFolder(id, a.image)),
            };
          });

      const subcollections: ResolvedSubcollection[] = (c.subcollections ?? [])
        .filter((s) => s && (s.id || s.name))
        .map((s) => {
          const subId = slugify(s.id || s.name);
          const subHref = `${href}${subId}/`;
          const artworks = resolveArtworks(s.artworks, subHref, s.makingTime ?? c.makingTime);
          return {
            id: subId,
            name: s.name || subId,
            tag: s.tag ?? "",
            description: s.description ?? "",
            cover: coverOf(resolveImage(inFolder(id, s.cover)), artworks),
            coverFocus: s.coverFocus ?? "",
            href: subHref,
            artworks,
          };
        });

      // A split collection shows its pieces only on the subcollection pages
      const artworks = subcollections.length
        ? subcollections.flatMap((s) => s.artworks)
        : resolveArtworks(c.artworks, href, c.makingTime);

      return {
        id,
        name: c.name || id,
        tag: c.tag ?? "",
        description: c.description ?? "",
        comingSoon: Boolean(c.comingSoon),
        // Cover photo: cover.jpg if it exists, otherwise the first artwork photo
        cover: coverOf(resolveImage(inFolder(id, c.cover ?? "cover.jpg")), artworks),
        coverFocus: c.coverFocus ?? "",
        href,
        artworks,
        subcollections,
      };
    });
}

export function getCollection(id: string): ResolvedCollection | undefined {
  return getCollections().find((c) => c.id === id);
}

/** Pieces for the homepage "Trending" section. */
export function getTrending(): { collection: ResolvedCollection; items: ResolvedArtwork[] } | null {
  const t = settings.home.trending;
  if (!t.show) return null;
  const collection = getCollection(slugify(t.collectionId));
  if (!collection || collection.artworks.length === 0) return null;
  // Numbered pieces (trending: 1, 2, 3…) first, in that order; then the
  // ones marked  trending: true  in the order they appear in the file.
  const place = (a: ResolvedArtwork) => a.trendingOrder || Number.MAX_SAFE_INTEGER;
  const marked = collection.artworks.filter((a) => a.trending).sort((a, b) => place(a) - place(b));
  const items = (marked.length ? marked : collection.artworks).slice(0, Math.max(1, t.maxItems));
  return { collection, items };
}

/** Simple list for menus and the footer. */
export function getCollectionLinks() {
  return getCollections().map(({ id, name, tag, href }) => ({ id, name, tag, href }));
}
