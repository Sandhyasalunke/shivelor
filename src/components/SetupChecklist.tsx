/* Only shown while previewing with `npm run dev`. It is never part of the
   published website. Lists anything still missing: contact details,
   example artworks, and photo files that cannot be found. */
import { catalogue } from "@content/catalogue";
import { settings } from "@content/site-settings";
import { getCollections } from "@/lib/catalogue";
import { emailAddress, hasWhatsapp } from "@/lib/contact";
import { imageSizeKB, resolveImage } from "@/lib/images";
import { slugify } from "@/lib/text";
import type { Img } from "@/lib/types";
import styles from "./SetupChecklist.module.css";

export function SetupChecklist() {
  const todo: string[] = [];
  if (!hasWhatsapp()) todo.push("Add your WhatsApp number or link in content/site-settings.ts → whatsapp");
  if (!emailAddress()) todo.push("Add your email address in content/site-settings.ts → email");

  const collections = getCollections();
  const examples = collections.flatMap((c) => c.artworks).filter((a) => /^example/i.test(a.title)).length;
  if (examples) todo.push(`Replace the ${examples} example artworks in content/catalogue.ts`);

  const ids = catalogue.map((c) => slugify(c.id || c.name));
  const dupe = ids.find((id, i) => ids.indexOf(id) !== i);
  if (dupe) todo.push(`Two collections share the id "${dupe}". Each id must be different.`);

  // Every photo the website uses
  const images: Img[] = [
    resolveImage(settings.home.hero.image),
    resolveImage(settings.home.philosophy.image),
    ...(settings.brand.logoImage ? [resolveImage(settings.brand.logoImage)] : []),
  ];
  for (const c of catalogue.filter((c) => !c.hidden)) {
    const id = slugify(c.id || c.name);
    const inFolder = (file: string) => (/[\\/]/.test(file) ? file : `images/collections/${id}/${file}`);
    const subs = c.subcollections ?? [];
    if (subs.length && c.artworks?.length) {
      todo.push(`"${c.name}" is split into ${subs.map((s) => s.name).join(" / ")}: move its other artworks into one of them, or they won't show.`);
    }
    images.push(resolveImage(inFolder(c.cover ?? "cover.jpg")));
    for (const s of subs) if (s.cover) images.push(resolveImage(inFolder(s.cover)));
    for (const a of [...(c.artworks ?? []), ...subs.flatMap((s) => s.artworks ?? [])]) {
      images.push(resolveImage(inFolder(a.image)));
    }
  }
  const unique = [...new Map(images.filter((i) => i.expected).map((i) => [i.expected, i])).values()];
  const missing = unique.filter((i) => !i.src);
  const heavy = unique
    .map((i) => ({ path: i.expected, kb: imageSizeKB(i) }))
    .filter((i) => i.kb > 1500);

  const total = todo.length + (missing.length ? 1 : 0) + (heavy.length ? 1 : 0);

  return (
    <details className={[styles.box, total === 0 && styles.done].filter(Boolean).join(" ")}>
      <summary>{total ? `⚙ Setup checklist · ${total} to do` : "✓ All photos found & contact details set"}</summary>
      <div className={styles.body}>
        {todo.length > 0 && (
          <ul>
            {todo.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        {missing.length > 0 ? (
          <>
            <p>
              <b>
                {missing.length} of {unique.length} photos not found yet.
              </b>{" "}
              Save a photo at each path below (names must match exactly):
            </p>
            <ul className={styles.paths}>
              {missing.map((m) => (
                <li key={m.expected}>
                  <code>{m.expected}</code>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>All {unique.length} photos were found.</p>
        )}
        {heavy.length > 0 && (
          <>
            <p>
              <b>Large photos</b> (slow on phones, so resize them to under ~500 KB):
            </p>
            <ul className={styles.paths}>
              {heavy.map((h) => (
                <li key={h.path}>
                  <code>{h.path}</code> · {(h.kb / 1024).toFixed(1)} MB
                </li>
              ))}
            </ul>
          </>
        )}
        <p className={styles.note}>
          Only you can see this box. It appears while previewing with <code>npm run dev</code> and is never part of
          the published website.
        </p>
      </div>
    </details>
  );
}
