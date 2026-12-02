import Link from "next/link";
import { settings } from "@content/site-settings";
import { getTrending } from "@/lib/catalogue";
import { resolveImage } from "@/lib/images";
import { Icon } from "../Icon";
import { Photo } from "../Photo";
import styles from "./Hero.module.css";

export function Hero() {
  const h = settings.home.hero;

  // The framed photo: the chosen image, or, until it is added, the first
  // Trending bouquet that has a photo.
  let image = resolveImage(h.image);
  if (!image.src) {
    const firstWithPhoto = getTrending()?.items.find((item) => item.image.src);
    if (firstWithPhoto) image = firstWithPhoto.image;
  }
  const photo = <Photo image={image} alt={h.imageCaption} focus={h.imageFocus} priority />;

  return (
    <section className={`container ${styles.hero}`}>
      <div>
        <p className="eyebrow eyebrow--line">{h.eyebrow}</p>
        <h1 className={styles.title}>{h.title}</h1>
        <p className={styles.text}>{h.text}</p>
        <div className={styles.actions}>
          <a className="btn btn-primary" href="#collections">
            {h.primaryButton} <Icon name="arrow" size={18} className="btn-arrow" />
          </a>
          {h.secondaryButton && (
            <a className="link-serif" href="#about">
              {h.secondaryButton} <Icon name="arrow" size={16} />
            </a>
          )}
        </div>
        {h.highlights.length > 0 && (
          <ul className={styles.highlights}>
            {h.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      <div className={[styles.visual, h.badgeText && styles.hasBadge].filter(Boolean).join(" ")}>
        <figure className={styles.frame}>
          {h.imageLink ? (
            <Link href={h.imageLink} className={styles.media} aria-label={h.imageCaption || "View collection"}>
              {photo}
            </Link>
          ) : (
            <div className={styles.media}>{photo}</div>
          )}
          {(h.imageCaption || h.imageTag) && (
            <figcaption className={styles.caption}>
              <span>{h.imageCaption}</span>
              {h.imageTag && <span className="pill pill--lilac">{h.imageTag}</span>}
            </figcaption>
          )}
        </figure>
        {h.badgeText && (
          <div className={styles.badge}>
            <Icon name="sparkle" size={22} />
            <span>
              {h.badgeLabel && <small>{h.badgeLabel}</small>}
              <strong>{h.badgeText}</strong>
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
