import { settings } from "@content/site-settings";
import { resolveImage } from "@/lib/images";
import { Icon } from "../Icon";
import { Photo } from "../Photo";
import styles from "./Hero.module.css";

export function Hero() {
  const h = settings.home.hero;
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
          <a className="link-serif" href="#about">
            {h.secondaryButton} <Icon name="arrow" size={16} />
          </a>
        </div>
        {h.highlights.length > 0 && (
          <ul className={styles.highlights}>
            {h.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.visual}>
        <figure className={styles.frame}>
          <div className={styles.media}>
            <Photo image={resolveImage(h.image)} alt={h.imageCaption} focus={h.imageFocus} priority />
          </div>
          {(h.imageCaption || h.imageTag) && (
            <figcaption className={styles.caption}>
              <span>{h.imageCaption}</span>
              {h.imageTag && <span className="pill pill--lilac">{h.imageTag}</span>}
            </figcaption>
          )}
        </figure>
        {h.badgeText && (
          <div className={styles.badge}>
            <Icon name="badge" size={26} />
            <span>
              <small>{h.badgeLabel}</small>
              <strong>{h.badgeText}</strong>
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
