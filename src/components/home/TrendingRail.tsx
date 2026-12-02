"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "../Icon";
import styles from "./Trending.module.css";

/* A swipeable row of cards with previous/next buttons on larger screens. */
export function TrendingRail({ label, children }: { label: string; children: ReactNode }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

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
