"use client";

import { useEffect, useState } from "react";
import { FAVORITES_EVENT, loadFavoriteIds, saveFavoriteIds } from "../data/favorites";
import styles from "./offer-feed.module.css";

export default function FavoriteButton({ offerId, offerName }: { offerId: string; offerName: string }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const sync = () => setActive(loadFavoriteIds().includes(offerId));
    const hydration = window.setTimeout(sync, 0);
    window.addEventListener(FAVORITES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.clearTimeout(hydration); window.removeEventListener(FAVORITES_EVENT, sync); window.removeEventListener("storage", sync); };
  }, [offerId]);

  function toggle() {
    const ids = loadFavoriteIds();
    saveFavoriteIds(ids.includes(offerId) ? ids.filter((id) => id !== offerId) : [...ids, offerId]);
    setActive(!active);
  }

  return <button className={`${styles.favoriteButton} ${active ? styles.favoriteActive : ""}`} type="button" onClick={toggle} aria-pressed={active} aria-label={active ? `Remover ${offerName} dos favoritos` : `Adicionar ${offerName} aos favoritos`}>{active ? "♥" : "♡"}</button>;
}
