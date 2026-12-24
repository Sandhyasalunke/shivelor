"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { Icon } from "./Icon";
import styles from "./CartLink.module.css";

/* The bag icon in the header, with the number of pieces in the cart. */
export function CartLink({ label }: { label: string }) {
  const count = Object.values(useCart()).reduce((sum, qty) => sum + qty, 0);
  return (
    <Link href="/cart/" className={`icon-btn ${styles.cart}`} aria-label={count ? `${label} (${count})` : label} title={label}>
      <Icon name="bag" size={22} />
      {count > 0 && <span className={styles.count}>{count}</span>}
    </Link>
  );
}
