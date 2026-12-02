import { settings } from "@content/site-settings";
import { getCollectionLinks } from "@/lib/catalogue";
import { emailLink, linkProps, message, whatsappLink } from "@/lib/contact";
import { Icon } from "./Icon";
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
          <div className={styles.actions}>
            <a className={`icon-btn ${styles.mail}`} {...linkProps(mail)} aria-label="Email us" title="Email us">
              <Icon name="mail" />
            </a>
            <a className="icon-btn icon-btn--filled" {...linkProps(wa)} aria-label="Chat with us on WhatsApp" title="Chat on WhatsApp">
              <Icon name="whatsapp" />
            </a>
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
