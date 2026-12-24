import { settings } from "@content/site-settings";
import { getCollectionLinks } from "@/lib/catalogue";
import { emailLink, message, whatsappLink } from "@/lib/contact";
import { CartLink } from "./CartLink";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const collections = getCollectionLinks();
  const nav = settings.navigation;
  const wa = whatsappLink(message("general"));
  const mail = emailLink(settings.messages.emailSubject, message("general"));

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <Logo />
          <MainNav collections={collections} labels={nav} />
          <CartLink label={settings.cart.title} />
          <div className={styles.actions}>
            {/* Phones/tablets: the menu button (the menu has WhatsApp + Email buttons inside) */}
            <MobileMenu
              collections={collections}
              labels={nav}
              whatsapp={wa}
              email={mail}
              whatsappLabel={settings.contactPage.whatsappButton}
              emailLabel={settings.contactPage.emailButton}
            />
          </div>
        </div>
      </header>
    </>
  );
}
