"use client";

import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { MAX_QTY, clearCart, rupees, setQuantity, useCart } from "@/lib/cart";
import { fill } from "@/lib/text";
import type { Img, SiteSettings } from "@/lib/types";
import styles from "./cart.module.css";

export type CartProduct = {
  title: string;
  price: number;
  href: string;
  image: Img;
  makingTime: string;
  collection: string;
};

type Props = {
  products: Record<string, CartProduct>;
  text: SiteSettings["cart"];
  whatsappNumber: string;
  whatsappDirect: string;
  contactPage: string;
};

/** "2–3 days" -> 3 (the longest day count mentioned) */
const longestDays = (time: string) => Math.max(0, ...(time.match(/\d+/g) ?? []).map(Number));

export function CartView({ products, text, whatsappNumber, whatsappDirect, contactPage }: Props) {
  const cart = useCart();
  // Pieces that were removed from the catalogue (or lost their price) drop out
  const lines = Object.entries(cart)
    .filter(([id]) => products[id])
    .map(([id, qty]) => ({ id, qty, ...products[id] }));

  const pieces = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.qty * l.price, 0);
  // The parcel goes out when the slowest piece is ready
  const makingTime = lines.reduce((slowest, l) => (longestDays(l.makingTime) > longestDays(slowest) ? l.makingTime : slowest), "");

  const order = [
    text.whatsappIntro,
    "",
    ...lines.map((l) => `${l.qty} × ${l.title} (${l.collection}) — ${rupees(l.qty * l.price)}`),
    "",
    `${text.subtotal}: ${rupees(subtotal)}`,
    "",
    text.whatsappOutro,
  ].join("\n");
  const orderLink = whatsappNumber
    ? { href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(order)}`, target: "_blank", rel: "noopener noreferrer" }
    : whatsappDirect
      ? { href: whatsappDirect, target: "_blank", rel: "noopener noreferrer" }
      : { href: contactPage };

  return (
    <>
      <section className="page-head container">
        <h1>{text.title}</h1>
      </section>

      <section className={`container ${styles.wrap}`}>
        {lines.length === 0 ? (
          <div className={styles.empty}>
            <p>{text.empty}</p>
            <Link className="btn btn-primary" href="/#collections">
              {text.browse}
            </Link>
          </div>
        ) : (
          <div className={styles.layout}>
            <ul className={styles.lines}>
              {lines.map((l) => (
                <li key={l.id} className={styles.line}>
                  <Link href={l.href} className={styles.thumb} aria-label={l.title}>
                    <Photo image={l.image} alt="" fit="contain" />
                  </Link>
                  <div className={styles.info}>
                    <Link href={l.href} className={styles.name}>
                      {l.title}
                    </Link>
                    <p className={styles.each}>{rupees(l.price)}</p>
                    {l.makingTime && (
                      <p className={styles.making}>
                        {text.makingTimeLabel} {l.makingTime}
                      </p>
                    )}
                    <div className={styles.controls}>
                      <div className={styles.qty} role="group" aria-label={`${text.quantity}: ${l.title}`}>
                        <button type="button" onClick={() => setQuantity(l.id, l.qty - 1)} aria-label={text.less}>
                          −
                        </button>
                        <span aria-live="polite">{l.qty}</span>
                        <button type="button" onClick={() => setQuantity(l.id, l.qty + 1)} disabled={l.qty >= MAX_QTY} aria-label={text.more}>
                          +
                        </button>
                      </div>
                      <button type="button" className={styles.remove} onClick={() => setQuantity(l.id, 0)}>
                        {text.remove}
                      </button>
                    </div>
                  </div>
                  <p className={styles.lineTotal}>{rupees(l.qty * l.price)}</p>
                </li>
              ))}
            </ul>

            <aside className={styles.summary}>
              <h2>{text.summaryTitle}</h2>
              <dl>
                <div>
                  <dt>{fill(text.pieces, { count: String(pieces) })}</dt>
                  <dd>{rupees(subtotal)}</dd>
                </div>
                <div>
                  <dt>{text.shipping}</dt>
                  <dd className={styles.soft}>{text.shippingNote}</dd>
                </div>
                <div className={styles.total}>
                  <dt>{text.subtotal}</dt>
                  <dd>{rupees(subtotal)}</dd>
                </div>
              </dl>
              {makingTime && (
                <p className={styles.note}>
                  {text.orderMakingTime} {makingTime}.
                </p>
              )}
              <a className={`btn btn-primary ${styles.orderBtn}`} {...orderLink}>
                <Icon name="whatsapp" /> {text.orderButton}
              </a>
              <p className={styles.note}>{text.orderNote}</p>
              <button type="button" className={styles.clear} onClick={clearCart}>
                {text.clear}
              </button>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
