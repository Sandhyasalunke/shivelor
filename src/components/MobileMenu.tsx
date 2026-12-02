"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { ContactLink } from "@/lib/contact";
import type { SiteSettings } from "@/lib/types";
import { Icon } from "./Icon";
import styles from "./SiteHeader.module.css";

type Props = {
  collections: { id: string; name: string; href: string }[];
  labels: SiteSettings["navigation"];
  whatsapp: ContactLink;
  email: ContactLink;
  whatsappLabel: string;
  emailLabel: string;
};

const external = (l: ContactLink) =>
  l.external ? { href: l.href, target: "_blank", rel: "noopener noreferrer" } : { href: l.href };

/* The full-screen menu used on phones and tablets. */
export function MobileMenu({ collections, labels, whatsapp, email, whatsappLabel, emailLabel }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 960 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  // The panel is placed directly in <body> so it can cover the whole screen
  // (the blurred header would otherwise trap it inside the header's box).
  const panel = (
      <div id="mobile-menu" className={styles.mobileMenu} data-open={open}>
        <nav aria-label="Mobile">
          <Link href="/" onClick={close} className={styles.mmLink}>
            {labels.home}
          </Link>
          <p className={styles.mmHeading}>{labels.collections}</p>
          <div className={styles.mmCollections}>
            {collections.map((c) => (
              <Link key={c.id} href={c.href} onClick={close}>
                {c.name}
              </Link>
            ))}
          </div>
          <Link href="/contact/#commissions" onClick={close} className={styles.mmLink}>
            {labels.commissions}
          </Link>
          <Link href="/#about" onClick={close} className={styles.mmLink}>
            {labels.about}
          </Link>
          <Link href="/contact/" onClick={close} className={styles.mmLink}>
            {labels.contact}
          </Link>
        </nav>
        <div className={styles.mmContact}>
          <a className="btn btn-primary" {...external(whatsapp)}>
            <Icon name="whatsapp" /> {whatsappLabel}
          </a>
          <a className="btn btn-outline" {...external(email)}>
            <Icon name="mail" /> {emailLabel}
          </a>
        </div>
      </div>
  );

  return (
    <>
      <button
        type="button"
        className={`icon-btn ${styles.menuToggle}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      {open && createPortal(panel, document.body)}
    </>
  );
}
