"use client";

import { useEffect, useState } from "react";
import { favoriteOffers, FAVORITES_EVENT, loadFavoriteIds } from "../data/favorites";
import { offers } from "../data/offers";
import OfferGrid from "./offer-grid";

export default function FavoritesView() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => { const sync = () => setIds(loadFavoriteIds()); const hydration = window.setTimeout(sync, 0); window.addEventListener(FAVORITES_EVENT, sync); window.addEventListener("storage", sync); return () => { window.clearTimeout(hydration); window.removeEventListener(FAVORITES_EVENT, sync); window.removeEventListener("storage", sync); }; }, []);
  const items = favoriteOffers(offers, ids);
  return items.length ? <><p className="result-count">{items.length} {items.length === 1 ? "favorito" : "favoritos"}</p><OfferGrid items={items} /></> : <div className="empty-state"><p>Você ainda não salvou nenhuma oferta. Use o coração nos cards para criar sua lista.</p></div>;
}
