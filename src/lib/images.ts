/* Server-only helpers: check that photo files really exist in /public. */
import fs from "node:fs";
import path from "node:path";
import type { Img } from "./types";

const PUBLIC_DIR = path.join(process.cwd(), "public");

/** "public/images/x.jpg", "/images/x.jpg" or "images/x.jpg" -> "images/x.jpg" */
export function cleanPath(value: string): string {
  return value.trim().replace(/\\/g, "/").replace(/^\/+/, "").replace(/^public\//, "");
}

/**
 * Looks for a photo inside /public.
 * The match is exact, including capital letters, because web hosts are
 * case-sensitive: "Rose.JPG" and "rose.jpg" are different files online.
 */
export function resolveImage(value: string | undefined): Img {
  const raw = (value ?? "").trim();
  if (!raw) return { src: null, expected: "" };
  if (/^https?:\/\//i.test(raw)) return { src: raw, expected: raw };

  const rel = cleanPath(raw);
  const abs = path.join(PUBLIC_DIR, rel);
  let exists = false;
  try {
    exists = fs.readdirSync(path.dirname(abs)).includes(path.basename(abs));
  } catch {
    exists = false;
  }
  return { src: exists ? "/" + rel.split("/").map(encodeURIComponent).join("/") : null, expected: "public/" + rel };
}

/** File size in KB (0 if the file does not exist). */
export function imageSizeKB(img: Img): number {
  if (!img.src || /^https?:/i.test(img.src)) return 0;
  try {
    return Math.round(fs.statSync(path.join(PUBLIC_DIR, decodeURIComponent(img.src))).size / 1024);
  } catch {
    return 0;
  }
}
