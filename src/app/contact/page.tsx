import type { Metadata } from "next";
import { settings } from "@content/site-settings";
import { Icon } from "@/components/Icon";
import { CirclePattern } from "@/components/Mandala";
import { emailAddress, emailLink, hasWhatsapp, instagramHandle, linkProps, message, whatsappDisplay, whatsappLink } from "@/lib/contact";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: settings.navigation.contact,
  description: settings.contactPage.text,
};

export default function ContactPage() {
  const c = settings.contactPage;
  const wa = whatsappLink(message("general"));
  const mail = emailLink(settings.messages.emailSubject, message("general"));
  const email = emailAddress();
  const ig = instagramHandle();

  return (
    <>
      <section className="page-head container">
        <p className="eyebrow eyebrow--center">{c.eyebrow}</p>
        <h1>{c.title}</h1>
        <p className="page-desc">{c.text}</p>
      </section>

      <section className="container">
        <div className={styles.grid}>
          <div className={styles.card}>
            <span className={`icon-circle ${styles.icon}`}>
              <Icon name="whatsapp" size={24} />
            </span>
            <h2>{c.whatsappTitle}</h2>
            {hasWhatsapp() ? (
              whatsappDisplay() && (
                <a className={styles.value} {...linkProps(wa)}>
                  {whatsappDisplay()}
                </a>
              )
            ) : (
              <span className={styles.muted}>{c.notSetYet}</span>
            )}
            <p>{c.whatsappText}</p>
            <a className="btn btn-primary" {...linkProps(wa)}>
              <Icon name="whatsapp" /> {c.whatsappButton}
            </a>
          </div>
          <div className={styles.card}>
            <span className={`icon-circle ${styles.icon}`}>
              <Icon name="mail" size={24} />
            </span>
            <h2>{c.emailTitle}</h2>
            {email ? (
              <a className={styles.value} {...linkProps(mail)}>
                {email}
              </a>
            ) : (
              <span className={styles.muted}>{c.notSetYet}</span>
            )}
            <p>{c.emailText}</p>
            <a className="btn btn-primary" {...linkProps(mail)}>
              <Icon name="mail" /> {c.emailButton}
            </a>
          </div>
        </div>
        {ig && (
          <p className={styles.instagram}>
            <a href={`https://instagram.com/${ig}`} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={16} /> {c.instagramText} · @{ig}
            </a>
          </p>
        )}
      </section>

      <section className="section" id="commissions">
        <div className="container">
          <div className="dark-panel">
            <CirclePattern className="dark-panel__pattern" />
            <p className="eyebrow eyebrow--stars">{c.commissionsEyebrow}</p>
            <h2>{c.commissionsTitle}</h2>
            <p className="dark-panel__text">{c.commissionsText}</p>
            <div className="page-actions">
              <a className="btn btn-cream" {...linkProps(whatsappLink(message("commission")))}>
                <Icon name="whatsapp" /> {c.commissionsWhatsapp}
              </a>
              <a className="btn btn-light" {...linkProps(emailLink(c.commissionsTitle, message("commission")))}>
                <Icon name="mail" /> {c.commissionsEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
