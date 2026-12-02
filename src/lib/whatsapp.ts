/* Understands whatever you type in content/site-settings.ts → whatsapp:
     • a phone number:        "+91 98765 43210"  or  "9876543210"
     • a wa.me number link:    "https://wa.me/919876543210"
     • a WhatsApp send link:   "https://api.whatsapp.com/send?phone=919876543210"
     • a WhatsApp Business short link: "https://wa.me/message/ABCDEF123"
   (no imports, so it can be tested on its own) */

export type WhatsappSetting = {
  /** International number, digits only (e.g. "919876543210"), or "". */
  number: string;
  /** A link to use exactly as given (Business short links), or "". */
  link: string;
};

const LINK = /^(https?:\/\/)?([a-z0-9-]+\.)?(wa\.me|whatsapp\.com)(\/|\?|$)/i;

export function parseWhatsapp(value: string): WhatsappSetting {
  const raw = (value ?? "").trim();
  if (!raw) return { number: "", link: "" };

  if (LINK.test(raw) || /^https?:\/\//i.test(raw)) {
    const phone = raw.match(/wa\.me\/\+?(\d{6,15})(?:[/?#]|$)/i) ?? raw.match(/[?&]phone=\+?(\d{6,15})/i);
    if (phone) return { number: phone[1], link: "" };
    return { number: "", link: /^https?:\/\//i.test(raw) ? raw : `https://${raw}` };
  }

  let digits = raw.replace(/\D/g, "").replace(/^0+/, "");
  if (digits.length === 10) digits = `91${digits}`; // Indian mobile typed without +91
  return { number: digits.length >= 8 ? digits : "", link: "" };
}

/** How the number is shown on the website ("" when only a link was given). */
export function formatWhatsapp(value: string): string {
  const raw = (value ?? "").trim();
  const { number } = parseWhatsapp(raw);
  if (!number) return "";
  if (!LINK.test(raw) && !/^https?:\/\//i.test(raw)) return raw; // show it as you typed it
  if (number.startsWith("91") && number.length === 12) return `+91 ${number.slice(2, 7)} ${number.slice(7)}`;
  return `+${number}`;
}
