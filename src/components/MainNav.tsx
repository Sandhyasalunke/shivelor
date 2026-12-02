"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { SiteSettings } from "@/lib/types";
import { Icon } from "./Icon";
import styles from "./SiteHeader.module.css";

type Props = {
  collections: { id: string; name: string; tag: string; href: string }[];
  labels: SiteSettings["navigation"];
};

export function MainNav({ collections, labels }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const page = pathname === "/" ? "home" : pathname.startsWith("/collections") ? "collections" : pathname.startsWith("/contact") ? "contact" : "";

  // Close the dropdown on outside click, Escape, or after navigating
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const link = (active: boolean) => [styles.navLink, active && styles.active].filter(Boolean).join(" ");

  return (
    <nav className={styles.nav} aria-label="Main">
      <Link href="/" className={link(page === "home")} aria-current={page === "home" ? "page" : undefined}>
        {labels.home}
      </Link>

      <div
        ref={dropdownRef}
        className={[styles.dropdown, open && styles.open].filter(Boolean).join(" ")}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
        }}
      >
        <button
          ref={buttonRef}
          type="button"
          className={link(page === "collections")}
          aria-expanded={open}
          aria-controls="collections-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {labels.collections} <Icon name="chevron" size={16} className={styles.chevron} />
        </button>
        <div className={styles.panel} id="collections-menu">
          {collections.map((c) => (
            <Link key={c.id} href={c.href}>
              <span>{c.name}</span>
              {c.tag && <small>{c.tag}</small>}
            </Link>
          ))}
          <Link href="/#collections" className={styles.all}>
            <span>{labels.allCollections}</span>
            <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>

      <Link href="/contact/#commissions" className={link(false)}>
        {labels.commissions}
      </Link>
      <Link href="/#about" className={link(false)}>
        {labels.about}
      </Link>
      <Link href="/contact/" className={link(page === "contact")} aria-current={page === "contact" ? "page" : undefined}>
        {labels.contact}
      </Link>
    </nav>
  );
}
