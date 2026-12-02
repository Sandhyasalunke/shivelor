import Link from "next/link";
import { settings } from "@content/site-settings";
import { getTrending } from "@/lib/catalogue";
import { linkProps, message, whatsappLink } from "@/lib/contact";
import { Icon } from "../Icon";
import { Mandala } from "../Mandala";
import { Photo } from "../Photo";
import { TrendingRail } from "./TrendingRail";
import styles from "./Trending.module.css";

/* Homepage "Trending Bouquets": pieces marked  trending: true  in the
   bouquets collection. Each one opens on the Blooming Bouquets page. */
export function Trending() {
  const data = getTrending();
  if (!data) return null;
  const { collection, items } = data;
  const t = settings.home.trending;

  return (
    <section className={styles.section} id="trending" aria-labelledby="trending-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <p className="eyebrow eyebrow--line">{t.eyebrow}</p>
            <h2 id="trending-title" className={styles.title}>{t.title}</h2>
            {t.subtitle && <p className="section-sub">{t.subtitle}</p>}
          </div>
          <Link href={collection.href} className="link-serif">
            {t.viewAllLabel} <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>

      <TrendingRail label={t.title}>
        {items.map((a, i) => {
          const href = `${collection.href}#${a.slug}`;
          const enquiry = whatsappLink(message("artwork", { artwork: a.title, collection: collection.name }));
          return (
            <li key={a.slug} className={styles.item}>
              <article className={styles.card}>
                <Link href={href} className={styles.media} aria-label={`${t.viewLabel}: ${a.title}`}>
                  <Photo image={a.image} alt={a.title} fit="contain" />
                  {t.badge && (
                    <span className={`pill pill--plum ${styles.badge}`}>
                      <Icon name="sparkle" size={11} /> {t.badge}
                    </span>
                  )}
                  <span className={styles.rank} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
                <div className={styles.body}>
                  <h3 className={styles.cardTitle}>
                    <Link href={href}>{a.title}</Link>
                  </h3>
                  {a.details && <p className={styles.details}>{a.details}</p>}
                  <div className={styles.actions}>
                    <Link href={href} className={styles.view}>
                      {t.viewLabel} <Icon name="arrow" size={15} />
                    </Link>
                    <a className="icon-btn icon-btn--outline" {...linkProps(enquiry)} aria-label={`Enquire about ${a.title} on WhatsApp`} title="Enquire on WhatsApp">
                      <Icon name="whatsapp" size={18} />
                    </a>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
        <li className={styles.item}>
          <Link href={collection.href} className={styles.viewAll}>
            <Mandala className={styles.viewAllArt} />
            <span className={styles.viewAllText}>
              <span className="eyebrow">{collection.tag || collection.name}</span>
              <strong>{t.viewAllLabel}</strong>
              <span>{t.viewAllText}</span>
            </span>
            <span className={styles.viewAllIcon}>
              <Icon name="arrow" />
            </span>
          </Link>
        </li>
      </TrendingRail>
    </section>
  );
}
