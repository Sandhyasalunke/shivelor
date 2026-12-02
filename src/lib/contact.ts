import { settings } from "@content/site-settings";
import { fill } from "./text";
import { formatWhatsapp, parseWhatsapp } from "./whatsapp";

/** Used when a contact detail has not been added yet. */
export const CONTACT_PAGE = "/contact/";

/** WhatsApp number as digits only, with country code (e.g. "919876543210"), or "". */
export function whatsappNumber(): string {
  return parseWhatsapp(settings.contact.whatsapp).number;
}

/** A WhatsApp link used exactly as given (e.g. a Business "wa.me/message/…" link), or "". */
export function whatsappDirectLink(): string {
  return parseWhatsapp(settings.contact.whatsapp).link;
}

/** true once a WhatsApp number or link has been added. */
export function hasWhatsapp(): boolean {
  return Boolean(whatsappNumber() || whatsappDirectLink());
}

/** The number as shown on the website ("" if only a link was given). */
export function whatsappDisplay(): string {
  return formatWhatsapp(settings.contact.whatsapp);
}

export function emailAddress(): string {
  return settings.contact.email.trim();
}

export function instagramHandle(): string {
  return settings.contact.instagram.trim().replace(/^@/, "");
}

type MessageKey = "general" | "collection" | "artwork" | "commission";

/** A ready-made message with {artwork}/{collection} filled in. */
export function message(key: MessageKey, values: { artwork?: string; collection?: string } = {}): string {
  return fill(settings.messages[key], { artwork: "", collection: "", ...values });
}

export type ContactLink = { href: string; external: boolean };

/** Link that opens WhatsApp with a message already typed. */
export function whatsappLink(text: string): ContactLink {
  const number = whatsappNumber();
  if (number) return { href: `https://wa.me/${number}?text=${encodeURIComponent(text)}`, external: true };
  const direct = whatsappDirectLink();
  if (direct) return { href: direct, external: true }; // Business links carry their own message
  return { href: CONTACT_PAGE, external: false };
}

/** Link that opens the visitor's email app with subject + message. */
export function emailLink(subject: string, body: string): ContactLink {
  const email = emailAddress();
  if (!email) return { href: CONTACT_PAGE, external: false };
  return {
    href: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    external: false,
  };
}

/** Props to spread on an <a>: href, plus target/rel for WhatsApp. */
export function linkProps(link: ContactLink) {
  return link.external ? { href: link.href, target: "_blank", rel: "noopener noreferrer" } : { href: link.href };
}
