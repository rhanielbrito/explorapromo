import type { Offer } from "./offers";

export const FAVORITES_STORAGE_KEY = "explorapromo:favorites:v1";
export const FAVORITES_EVENT = "explorapromo:favorites-changed";

export function loadFavoriteIds(): string[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "[]");
    return Array.isArray(value) && value.every((id) => typeof id === "string") ? value : [];
  } catch {
    return [];
  }
}

export function saveFavoriteIds(ids: string[]) {
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event(FAVORITES_EVENT));
  } catch {
    // O modo sem storage continua navegável.
  }
}

export function favoriteOffers(offers: Offer[], ids: string[]) {
  const favorites = new Set(ids);
  return offers.filter((offer) => favorites.has(offer.id));
}
