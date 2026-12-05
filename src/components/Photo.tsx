/* Shows a photo, or a soft placeholder when the file has not been added yet.
   While previewing on your computer the placeholder also shows WHERE to save
   the photo. Visitors to the live website only see "Photograph coming soon". */
import type { CSSProperties } from "react";
import { settings } from "@content/site-settings";
import type { Img } from "@/lib/types";
import { Mandala } from "./Mandala";

const IS_DEV = process.env.NODE_ENV !== "production";

type PhotoProps = {
  image: Img;
  alt: string;
  /** "cover" fills the frame (may trim edges); "contain" always shows the whole photo. */
  fit?: "cover" | "contain";
  focus?: string;
  priority?: boolean;
  /** Load straight away, not only when scrolled into view (e.g. the next photo in a swipe row). */
  eager?: boolean;
  className?: string;
};

export function Photo({ image, alt, fit = "cover", focus, priority = false, eager = false, className }: PhotoProps) {
  if (!image.src) return <Placeholder path={image.expected} className={className} />;
  const style: CSSProperties | undefined = focus ? { objectPosition: focus } : undefined;
  const loading = priority || eager ? "eager" : "lazy";
  if (fit === "contain") {
    // The whole photo, centred on its "mount". Nothing is cropped.
    return (
      <span className={["photo-mount", className].filter(Boolean).join(" ")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt={alt} loading={loading} fetchPriority={priority ? "high" : undefined} decoding="async" />
      </span>
    );
  }
  return (
    // A plain <img> is right here: the site is exported as static files, so
    // there is no image server for next/image to use.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.src}
      alt={alt}
      className={["photo-cover", className].filter(Boolean).join(" ")}
      style={style}
      loading={loading}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

export function Placeholder({ path, className }: { path: string; className?: string }) {
  const label = settings.collectionPage.photoComingSoon;
  return (
    <div className={["ph", className].filter(Boolean).join(" ")} role="img" aria-label={label}>
      <Mandala />
      {IS_DEV ? (
        <>
          <span className="ph-label">Add photo</span>
          {/* <wbr> lets long paths wrap neatly after each "/" */}
          <code>
            {(path || "no file name set").split("/").map((part, i, all) => (
              <span key={i}>
                {part}
                {i < all.length - 1 && (
                  <>
                    /<wbr />
                  </>
                )}
              </span>
            ))}
          </code>
        </>
      ) : (
        <span className="ph-label">{label}</span>
      )}
    </div>
  );
}
