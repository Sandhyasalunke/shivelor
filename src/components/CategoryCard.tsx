import Link from "next/link";
import { settings } from "@content/site-settings";
import type { ResolvedCollection } from "@/lib/types";
import { Icon } from "./Icon";
import { Photo } from "./Photo";
import styles from "./CategoryCard.module.css";

export function CategoryCard({ collection: c }: { collection: ResolvedCollection }) {
  const label = c.comingSoon ? settings.home.collections.previewLabel : settings.home.collections.exploreLabel;
  return (
    <Link href={c.href} className={styles.card}>
      <div className={styles.media}>
        <Photo image={c.cover} alt={c.name} focus={c.coverFocus || undefined} />
        {c.tag && <span className={`pill ${c.comingSoon ? "pill--plum" : "pill--glass"} ${styles.tag}`}>{c.tag}</span>}
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{c.name}</h3>
        {c.description && <p className={styles.desc}>{c.description}</p>}
        <span className={styles.link}>
          <span>{label}</span>
          <Icon name={c.comingSoon ? "eye" : "arrow"} size={16} />
        </span>
      </div>
    </Link>
  );
}

export function CategoryGrid({ collections }: { collections: ResolvedCollection[] }) {
  return (
    <div className={styles.grid}>
      {collections.map((c) => (
        <CategoryCard key={c.id} collection={c} />
      ))}
    </div>
  );
}
