import Link from "next/link";
import { settings } from "@content/site-settings";
import { getCollectionLinks } from "@/lib/catalogue";
import { emailAddress, emailLink, hasWhatsapp as whatsappAdded, instagramHandle, linkProps, message, whatsappLink } from "@/lib/contact";
import { fill } from "@/lib/text";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const { footer, navigation: nav, brand } = settings;
  const email = emailAddress();
  const hasWhatsapp = whatsappAdded();
  const ig = instagramHandle();
  const hasContact = Boolean(email || hasWhatsapp || ig);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo variant="footer" />
          <p>{brand.tagline}</p>
          <p className={styles.label}>{brand.footerLabel}</p>
        </div>

        <div>
          <h2 className={styles.title}>{footer.quickLinksTitle}</h2>
          <ul className={styles.links}>
            <li><Link href="/">{nav.home}</Link></li>
            <li><Link href="/#collections">{nav.collections}</Link></li>
            <li><Link href="/#about">{nav.about}</Link></li>
            <li><Link href="/contact/#commissions">{nav.commissions}</Link></li>
            <li><Link href="/contact/">{nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className={styles.title}>{footer.collectionsTitle}</h2>
          <ul className={styles.links}>
            {getCollectionLinks().map((c) => (
              <li key={c.id}><Link href={c.href}>{c.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className={styles.contactCol}>
          <h2 className={styles.title}>{footer.contactTitle}</h2>
          {hasContact ? (
            <ul className={styles.contact}>
              {email && (
                <li>
                  <a {...linkProps(emailLink(settings.messages.emailSubject, message("general")))}>
                    <Icon name="mail" size={18} /> <span>{email}</span>
                  </a>
                </li>
              )}
              {hasWhatsapp && (
                <li>
                  <a {...linkProps(whatsappLink(message("general")))}>
                    <Icon name="whatsapp" size={18} /> <span>{settings.contactPage.whatsappButton}</span>
                  </a>
                </li>
              )}
              {ig && (
                <li>
                  <a href={`https://instagram.com/${ig}`} target="_blank" rel="noopener noreferrer">
                    <Icon name="instagram" size={18} /> <span>Instagram: @{ig}</span>
                  </a>
                </li>
              )}
            </ul>
          ) : (
            <p className={styles.links}><Link href="/contact/">{nav.contact} →</Link></p>
          )}
          {(footer.bespokeTitle || footer.bespokeText) && (
            <div className={styles.bespoke}>
              {footer.bespokeTitle && <b>{footer.bespokeTitle}</b>}
              {footer.bespokeText && <span>{footer.bespokeText}</span>}
            </div>
          )}
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>{fill(footer.copyright, { year: new Date().getFullYear() })}</p>
        {footer.bottomLinks.length > 0 && (
          <nav aria-label="Legal">
            {footer.bottomLinks.map((l) => (
              <Link key={l.label} href={l.link}>{l.label}</Link>
            ))}
          </nav>
        )}
      </div>
    </footer>
  );
}
