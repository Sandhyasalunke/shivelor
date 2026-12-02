"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import type { ContactLink } from "@/lib/contact";
import type { ResolvedArtwork } from "@/lib/types";
import { Icon } from "./Icon";
import { Photo } from "./Photo";
import styles from "./ArtworkGallery.module.css";

export type GalleryItem = ResolvedArtwork & { whatsapp: ContactLink; email: ContactLink };

type Props = {
  collectionName: string;
  items: GalleryItem[];
  labels: { enquire: string; email: string };
};

const linkProps = (l: ContactLink) =>
  l.external ? { href: l.href, target: "_blank", rel: "noopener noreferrer" } : { href: l.href };

/* Artwork grid + a larger viewer. Every photo is shown whole (never cropped).
   A link such as /collections/lippan-art/#peacock-mandala opens that piece. */
export function ArtworkGallery({ collectionName, items, labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const show = useCallback(
    (i: number) => {
      const next = (i + items.length) % items.length;
      setIndex(next);
      history.replaceState(null, "", `#${items[next].slug}`);
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
    },
    [items],
  );

  // Open the piece named in the address (#slug), e.g. from "Trending Bouquets"
  useEffect(() => {
    const openFromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      const i = items.findIndex((a) => a.slug === slug);
      if (i < 0) return;
      const card = document.getElementById(`art-${slug}`);
      card?.scrollIntoView({ block: "center" });
      triggerRef.current = card?.querySelector("button") ?? null;
      show(i);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [items, show]);

  const onClose = () => {
    setIndex(null);
    history.replaceState(null, "", window.location.pathname + window.location.search);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const step = (delta: number) => index !== null && show(index + delta);

  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null || items.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  const current = index !== null ? items[index] : null;

  return (
    <>
      <div className={styles.grid} data-count={Math.min(items.length, 3)}>
        {items.map((a, i) => (
          <article key={a.slug} id={`art-${a.slug}`} className={styles.card}>
            <button
              type="button"
              className={styles.media}
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                show(i);
              }}
              aria-label={`View larger: ${a.title}`}
            >
              <Photo image={a.image} alt={a.title} fit="contain" />
              <span className={styles.zoom} aria-hidden="true">
                <Icon name="expand" size={16} />
              </span>
            </button>
            <div className={styles.body}>
              <h3 className={styles.title}>{a.title}</h3>
              {a.details && <p className={styles.details}>{a.details}</p>}
              {a.description && <p className={styles.desc}>{a.description}</p>}
              <div className={styles.actions}>
                <a className="btn btn-primary btn-sm" {...linkProps(a.whatsapp)}>
                  <Icon name="whatsapp" size={18} /> {labels.enquire}
                </a>
                <a
                  className={`icon-btn icon-btn--outline ${styles.mailBtn}`}
                  {...linkProps(a.email)}
                  aria-label={`Email us about ${a.title}`}
                  title="Email us"
                >
                  <Icon name="mail" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={current ? current.title : collectionName}
        onClose={onClose}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        {current && (
          <div className={styles.lbInner}>
            <div className={styles.lbMedia}>
              <Photo key={current.slug} image={current.image} alt={current.title} priority />
            </div>
            <div className={styles.lbInfo}>
              <p className={styles.lbCount}>
                {collectionName} · {index! + 1} / {items.length}
              </p>
              <h2 className={styles.lbTitle}>{current.title}</h2>
              {current.details && <p className={styles.details}>{current.details}</p>}
              {current.description && <p className={styles.lbDesc}>{current.description}</p>}
              <div className={styles.lbActions}>
                <a className="btn btn-primary" {...linkProps(current.whatsapp)}>
                  <Icon name="whatsapp" /> {labels.enquire}
                </a>
                <a className="btn btn-outline" {...linkProps(current.email)}>
                  <Icon name="mail" /> {labels.email}
                </a>
              </div>
            </div>
          </div>
        )}
        <button type="button" className={`${styles.lbBtn} ${styles.lbClose}`} onClick={() => dialogRef.current?.close()} aria-label="Close" autoFocus>
          <Icon name="close" />
        </button>
        {items.length > 1 && (
          <>
            <button type="button" className={`${styles.lbBtn} ${styles.lbPrev}`} onClick={() => step(-1)} aria-label="Previous artwork">
              <Icon name="left" />
            </button>
            <button type="button" className={`${styles.lbBtn} ${styles.lbNext}`} onClick={() => step(1)} aria-label="Next artwork">
              <Icon name="right" />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
