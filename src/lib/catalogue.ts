/* Turns content/catalogue.ts into ready-to-display data. */
import { catalogue } from "@content/catalogue";
import { settings } from "@content/site-settings";
import { resolveImage } from "./images";
import { slugify } from "./text";
import type { ResolvedArtwork, ResolvedCollection } from "./types";

/** "peacock.jpg" -> images/collections/<id>/peacock.jpg ; full paths are kept. */
function inFolder(id: string, file: string | undefined): string {
  const value = (file ?? "").trim();
  if (!value) return "";
  return /[\\/]/.test(value) || /^https?:/i.test(value) ? value : `images/collections/${id}/${value}`;
}

export function getCollections(): ResolvedCollection[] {
  return catalogue
    .filter((c) => c && !c.hidden)
    .map((c) => {
      const id = slugify(c.id || c.name);
      const used = new Set<string>();
      const artworks: ResolvedArtwork[] = (c.artworks ?? [])
        .filter((a) => a && (a.title || a.image))
        .map((a) => {
          // a unique, readable id for each artwork (used in links like #peacock-mandala)
          const base = slugify(a.title || a.image) || "artwork";
          let slug = base;
          for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
          used.add(slug);
          return {
            slug,
            title: a.title || "Untitled",
            description: a.description ?? "",
            details: a.details ?? "",
            trending: Boolean(a.trending),
            image: resolveImage(inFolder(id, a.image)),
          };
        });

      // Cover photo: cover.jpg if it exists, otherwise the first artwork photo
      let cover = resolveImage(inFolder(id, c.cover ?? "cover.jpg"));
      if (!cover.src) {
        const firstWithPhoto = artworks.find((a) => a.image.src);
        if (firstWithPhoto) cover = { ...firstWithPhoto.image };
      }

      return {
        id,
        name: c.name || id,
        tag: c.tag ?? "",
        description: c.description ?? "",
        comingSoon: Boolean(c.comingSoon),
        cover,
        coverFocus: c.coverFocus ?? "",
        href: `/collections/${id}/`,
        artworks,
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
  const marked = collection.artworks.filter((a) => a.trending);
  const items = (marked.length ? marked : collection.artworks).slice(0, Math.max(1, t.maxItems));
  return { collection, items };
}

/** Simple list for menus and the footer. */
export function getCollectionLinks() {
  return getCollections().map(({ id, name, tag, href }) => ({ id, name, tag, href }));
}
