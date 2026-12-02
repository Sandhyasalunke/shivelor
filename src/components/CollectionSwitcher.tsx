"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./CollectionSwitcher.module.css";

type Props = { collections: { id: string; name: string; href: string }[]; activeId: string };

/* Row of pills to jump between collections (scrolls sideways on phones). */
export function CollectionSwitcher({ collections, activeId }: Props) {
  const ref = useRef<HTMLElement>(null);

  // keep the current collection's pill in view on small screens
  useEffect(() => {
    const bar = ref.current;
    const active = bar?.querySelector<HTMLElement>("[aria-current]");
    if (bar && active) bar.scrollLeft = active.offsetLeft - bar.clientWidth / 2 + active.clientWidth / 2;
  }, [activeId]);

  return (
    <nav ref={ref} className={styles.bar} aria-label="Collections">
      {collections.map((c) => (
        <Link
          key={c.id}
          href={c.href}
          className={[styles.pill, c.id === activeId && styles.active].filter(Boolean).join(" ")}
          aria-current={c.id === activeId ? "page" : undefined}
        >
          {c.name}
        </Link>
      ))}
    </nav>
  );
}
