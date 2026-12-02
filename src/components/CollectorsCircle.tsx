"use client";

import { useId, useState, type FormEvent } from "react";
import type { SiteSettings } from "@/lib/types";
import { fill } from "@/lib/text";
import { Icon } from "./Icon";
import { CirclePattern } from "./Mandala";
import styles from "./CollectorsCircle.module.css";

type Props = {
  text: SiteSettings["home"]["collectorsCircle"];
  email: string;
  whatsappNumber: string;
  /** A WhatsApp Business link, used when only a link (no number) was given. */
  whatsappDirect?: string;
};

/* The dark "Collector's Circle" sign-up panel.
   There is no mailing-list service: pressing "Notify Me" opens the visitor's
   email app with a ready-made message addressed to you. */
export function CollectorsCircle({ text, email, whatsappNumber, whatsappDirect }: Props) {
  const inputId = useId();
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("email") as HTMLInputElement;
    const value = input.value.trim();
    if (!value || !input.checkValidity()) {
      setStatus("Please enter a valid email address.");
      input.focus();
      return;
    }
    const body = fill(text.emailBody, { email: value });
    if (email) {
      setStatus(text.thankYou);
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(text.emailSubject)}&body=${encodeURIComponent(body)}`;
    } else if (whatsappNumber) {
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    } else if (whatsappDirect) {
      window.open(whatsappDirect, "_blank", "noopener,noreferrer");
    } else {
      setStatus("Thank you! Sign-ups open very soon.");
    }
  }

  return (
    <div className="dark-panel">
      <CirclePattern className="dark-panel__pattern" />
      <p className="eyebrow eyebrow--stars">{text.eyebrow}</p>
      <h2>{text.title}</h2>
      <p className="dark-panel__text">{text.text}</p>
      <form className={styles.form} noValidate onSubmit={onSubmit}>
        <label className="visually-hidden" htmlFor={inputId}>
          {text.placeholder}
        </label>
        <input id={inputId} type="email" name="email" required autoComplete="email" placeholder={text.placeholder} />
        <button className="btn btn-light" type="submit">
          {text.button} <Icon name="bell" size={16} />
        </button>
      </form>
      <p className={styles.status} role="status" aria-live="polite">
        {status}
      </p>
      <p className={styles.finePrint}>{text.finePrint}</p>
    </div>
  );
}
