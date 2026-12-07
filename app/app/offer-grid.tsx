import { useEffect, useRef } from "react";
import type { Offer } from "../data/offers";
import OfferCard from "./offer-card";
import styles from "./offer-feed.module.css";

export default function OfferGrid({ items }: { items: Offer[] }) {
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = grid.current;
    if (!list || typeof ResizeObserver === "undefined") return;

    // Each row is one pixel. Spanning the measured height packs cards while
    // keeping their DOM order and the positions of already loaded cards.
    function updateSpan(content: Element) {
      const height = Math.ceil(content.getBoundingClientRect().height);
      content.parentElement?.style.setProperty("grid-row-end", `span ${height}`);
    }

    const observer = new ResizeObserver((entries) => {
      entries.forEach(({ target }) => updateSpan(target));
    });

    list.querySelectorAll(`.${styles.cardSlot}`).forEach((content) => {
      updateSpan(content);
      observer.observe(content);
    });
    list.dataset.masonry = "true";

    return () => observer.disconnect();
  }, [items.length]);

  return (
    <ul className={styles.grid} ref={grid} role="list">
      {items.map((offer) => (
        <li key={offer.id}>
          <div className={styles.cardSlot}>
            <OfferCard offer={offer} />
          </div>
        </li>
      ))}
    </ul>
  );
}
