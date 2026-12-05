"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "../Icon";
import styles from "./Trending.module.css";

/* A swipeable row of cards with previous/next buttons on larger screens. */
export function TrendingRail({ label, children }: { label: string; children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Start loading the photos of the next cards before they slide in.
  // Otherwise some phones (iPhones especially) only fetch a photo once its
  // card is already on screen, so cards show up empty for a moment mid-swipe.
  const preload = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const reach = box.right + box.width; // about the next two cards on a phone
    for (const img of el.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')) {
      if (img.getBoundingClientRect().left < reach) img.loading = "eager";
    }
  }, []);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      update();
      preload();
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    // also when the row comes near the screen while scrolling down the page
    const watch = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && preload(), {
      rootMargin: "400px 0px",
    });
    watch.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      watch.disconnect();
    };
  }, [update, preload]);

  const scroll = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className={styles.rail}>
      <ul ref={trackRef} className={styles.track} aria-label={label} tabIndex={0}>
        {children}
      </ul>
      <div className={`container ${styles.controls}`}>
        <button type="button" className={styles.arrow} onClick={() => scroll(-1)} disabled={atStart} aria-label="Previous">
          <Icon name="left" />
        </button>
        <button type="button" className={styles.arrow} onClick={() => scroll(1)} disabled={atEnd} aria-label="Next">
          <Icon name="right" />
        </button>
      </div>
    </div>
  );
}
