"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { addToCart, rupees, useCart } from "@/lib/cart";
import type { ContactLink } from "@/lib/contact";
import type { ResolvedArtwork } from "@/lib/types";
import { Icon } from "./Icon";
import { Photo } from "./Photo";
import styles from "./ArtworkGallery.module.css";

export type GalleryItem = ResolvedArtwork & { whatsapp: ContactLink; email: ContactLink };

type Props = {
  collectionName: string;
  items: GalleryItem[];
  labels: { enquire: string; email: string; makingTime: string; addToCart: string; inCart: string };
};

const linkProps = (l: ContactLink) =>
  l.external ? { href: l.href, target: "_blank", rel: "noopener noreferrer" } : { href: l.href };

/* How many photos either side of the one on screen are loaded ahead of a swipe */
const PRELOAD = 2;

/* Artwork grid + a larger viewer. Every photo is shown whole (never cropped).
   A link such as /collections/lippan-art/#peacock-mandala opens that piece.
   In the viewer the photos sit side by side in a strip that the browser
   scrolls itself, so on phones each photo follows the finger and glides
   into place, just like a phone's own photo gallery. */
export function ArtworkGallery({ collectionName, items, labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  // While an arrow press is gliding to a photo, the strip's own position is
  // ignored, so the title does not flicker back to the previous piece
  const gliding = useRef(false);
  const settleTimer = useRef<number | undefined>(undefined);
  const [index, setIndex] = useState<number | null>(null);
  const cart = useCart();

  // Pieces with a price can go in the cart; the rest keep "Enquire"
  const cartButton = (a: GalleryItem, size: string) =>
    cart[a.cartId] ? (
      <Link className={`btn btn-outline ${size}`} href="/cart/">
        {labels.inCart}
      </Link>
    ) : (
      <button type="button" className={`btn btn-primary ${size}`} onClick={() => addToCart(a.cartId)}>
        <Icon name="bag" size={18} /> {labels.addToCart}
      </button>
    );

  const show = useCallback(
    (i: number, glide = false) => {
      const next = (i + items.length) % items.length;
      setIndex(next);
      history.replaceState(null, "", `#${items[next].slug}`);
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
      const strip = stripRef.current;
      if (!strip) return;
      const smooth = glide && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gliding.current = smooth;
      strip.scrollTo({ left: next * strip.getBoundingClientRect().width, behavior: smooth ? "smooth" : "instant" });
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

  useEffect(() => () => window.clearTimeout(settleTimer.current), []);

  // Swiping (or an arrow glide) scrolls the strip: keep the title, details
  // and buttons in step with the photo that is on screen.
  const onStripScroll = () => {
    const strip = stripRef.current;
    if (!strip || !dialogRef.current?.open) return;
    const width = strip.getBoundingClientRect().width;
    if (!width) return;
    const atPhoto = () => Math.min(items.length - 1, Math.max(0, Math.round(strip.scrollLeft / width)));
    if (!gliding.current) setIndex(atPhoto());
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      if (!dialogRef.current?.open) return;
      gliding.current = false;
      const i = atPhoto();
      setIndex(i);
      history.replaceState(null, "", `#${items[i].slug}`);
    }, 150);
  };

  const onClose = () => {
    window.clearTimeout(settleTimer.current);
    gliding.current = false;
    setIndex(null);
    history.replaceState(null, "", window.location.pathname + window.location.search);
    triggerRef.current?.focus({ preventScroll: true });
  };

  // Arrows go round in a loop. Next-door photos glide across; jumping from
  // the last photo back to the first happens in one step.
  const step = (delta: number) => {
    if (index === null) return;
    const next = (index + delta + items.length) % items.length;
    show(next, Math.abs(next - index) === 1);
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
            </button>
            <div className={styles.body}>
              <h3 className={styles.title}>{a.title}</h3>
              {a.price !== null && <p className={styles.price}>{rupees(a.price)}</p>}
              {a.details && <p className={styles.details}>{a.details}</p>}
              {a.makingTime && <p className={styles.making}>{labels.makingTime} {a.makingTime}</p>}
              {a.description && <p className={styles.desc}>{a.description}</p>}
              <div className={styles.actions}>
                {a.price !== null ? (
                  <>
                    {cartButton(a, "btn-sm")}
                    <a
                      className={`icon-btn icon-btn--outline ${styles.mailBtn}`}
                      {...linkProps(a.whatsapp)}
                      aria-label={`Ask on WhatsApp about ${a.title}`}
                      title={labels.enquire}
                    >
                      <Icon name="whatsapp" />
                    </a>
                  </>
                ) : (
                  <>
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
                  </>
                )}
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
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <div className={styles.lbInner}>
          <div className={styles.lbMedia}>
            <div ref={stripRef} className={styles.lbStrip} onScroll={onStripScroll}>
              {items.map((a, i) => {
                // Only the photo on screen and its neighbours are loaded
                const near = index !== null && Math.abs(i - index) <= PRELOAD;
                return (
                  <div key={a.slug} className={styles.lbSlide} aria-hidden={i !== index}>
                    {near && <Photo image={a.image} alt={a.title} priority={i === index} eager />}
                  </div>
                );
              })}
            </div>
          </div>
          {current && (
            <div className={styles.lbInfo}>
              <p className={styles.lbCount}>
                {collectionName} · {index! + 1} / {items.length}
              </p>
              <h2 className={styles.lbTitle}>{current.title}</h2>
              {current.price !== null && <p className={styles.price}>{rupees(current.price)}</p>}
              {current.details && <p className={styles.details}>{current.details}</p>}
              {current.makingTime && <p className={styles.making}>{labels.makingTime} {current.makingTime}</p>}
              {current.description && <p className={styles.lbDesc}>{current.description}</p>}
              <div className={styles.lbActions}>
                {current.price !== null && cartButton(current, "")}
                <a className={`btn ${current.price !== null ? "btn-outline" : "btn-primary"}`} {...linkProps(current.whatsapp)}>
                  <Icon name="whatsapp" /> {labels.enquire}
                </a>
                {current.price === null && (
                  <a className="btn btn-outline" {...linkProps(current.email)}>
                    <Icon name="mail" /> {labels.email}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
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
