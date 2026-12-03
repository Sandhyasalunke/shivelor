import Link from "next/link";
import { settings } from "@content/site-settings";
import type { ResolvedSubcollection } from "@/lib/types";
import { Icon } from "./Icon";
import { Photo } from "./Photo";
import styles from "./SubcollectionPicker.module.css";

type Props = {
  /** Name of the main collection, e.g. "Blooming Bouquets" (read by screen readers). */
  label: string;
  subcollections: ResolvedSubcollection[];
  /** The subcollection whose page this is. Leave out on the main collection page. */
  activeId?: string;
};

/* The choice between the smaller collections, e.g. Mini Blooms / Grand Blooms.
   • Main collection page: two large cards with a photo, name and description.
   • A subcollection page: two small cards to switch between them. */
export function SubcollectionPicker({ label, subcollections, activeId }: Props) {
  const cp = settings.collectionPage;

  if (activeId) {
    return (
      <nav className={styles.switch} aria-label={label}>
        {subcollections.map((s) => {
          const active = s.id === activeId;
          return (
            <Link
              key={s.id}
              href={s.href}
              className={[styles.chip, active && styles.chipActive].filter(Boolean).join(" ")}
              aria-current={active ? "page" : undefined}
            >
              <span className={styles.thumb}>
                <Photo image={s.cover} alt="" focus={s.coverFocus || "center 35%"} />
              </span>
              <span className={styles.chipText}>
                <span className={styles.chipName}>{s.name}</span>
                {!active && (
                  <span className={styles.chipHint}>
                    {cp.switchLabel}
                    <Icon name="arrow" size={13} />
                  </span>
                )}
              </span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <ul className={styles.cards} aria-label={label}>
      {subcollections.map((s) => (
        <li key={s.id}>
          <Link href={s.href} className={styles.card}>
            <div className={styles.media}>
              <Photo image={s.cover} alt="" focus={s.coverFocus || undefined} priority />
            </div>
            <div className={styles.body}>
              {s.tag && <p className={styles.tag}>{s.tag}</p>}
              <h2 className={styles.title}>{s.name}</h2>
              {s.description && <p className={styles.desc}>{s.description}</p>}
              <span className={styles.link}>
                <span>{settings.home.collections.exploreLabel}</span>
                <Icon name="arrow" size={16} />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
