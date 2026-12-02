import Link from "next/link";
import { settings } from "@content/site-settings";
import { resolveImage } from "@/lib/images";
import { Icon } from "../Icon";
import { Photo } from "../Photo";
import styles from "./Philosophy.module.css";

export function Philosophy() {
  const p = settings.home.philosophy;
  return (
    <section className="section" id="about">
      <div className="container">
        <div className={styles.panel}>
          <div>
            <p className="eyebrow eyebrow--line">{p.eyebrow}</p>
            <h2 className={styles.title}>{p.title}</h2>
            <p className={styles.text}>{p.text}</p>
            {p.quote && <blockquote className={styles.quote}>{p.quote}</blockquote>}
            {p.buttonLabel && (
              <Link className={`btn btn-primary btn-sm ${styles.button}`} href={p.buttonLink || "/contact/"}>
                {p.buttonLabel} <Icon name="arrow" size={18} className="btn-arrow" />
              </Link>
            )}
          </div>
          <div className={styles.visual}>
            <div className={styles.photo}>
              <Photo image={resolveImage(p.image)} alt={p.title} focus={p.imageFocus} />
            </div>
            {p.badgeText && (
              <div className={styles.badge}>
                <span className="icon-circle">
                  <Icon name="heart" size={16} />
                </span>
                <span>
                  <small>{p.badgeLabel}</small>
                  <strong>{p.badgeText}</strong>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
