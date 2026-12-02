import Link from "next/link";
import { settings } from "@content/site-settings";
import { resolveImage } from "@/lib/images";
import styles from "./Logo.module.css";

export function Logo({ variant = "header" }: { variant?: "header" | "footer" }) {
  const { name, logoImage } = settings.brand;
  const logo = resolveImage(logoImage);
  return (
    <Link
      href="/"
      className={[styles.logo, variant === "footer" && styles.footer, logo.src && styles.image].filter(Boolean).join(" ")}
      aria-label={`${name}, home`}
    >
      {logo.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo.src} alt="" />
      ) : (
        name
      )}
    </Link>
  );
}
