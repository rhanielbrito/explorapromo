import { offers } from "./offers";

const pageSize = 8;

export type OfferFilters = {
  search: string;
  category: string;
};

export const categories = [...new Set(offers.map((offer) => offer.category))]
  .sort((first, second) => first.localeCompare(second, "pt-BR"));

export function normalizeSearch(text: string) {
  return text.trim().normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function getOfferPage({ search, category }: OfferFilters, offset = 0) {
  const matches = offers.filter((offer) =>
    (!category || offer.category === category) &&
    normalizeSearch(offer.name).includes(search),
  );
  const nextOffset = offset + pageSize;

  return {
    items: matches.slice(offset, nextOffset),
    total: matches.length,
    nextOffset: nextOffset < matches.length ? nextOffset : null,
  };
}

export async function loadOfferPage(filters: OfferFilters, offset: number, signal: AbortSignal) {
  // Simula a latência da futura API para exercitar o estado de carregamento.
  await new Promise<void>((resolve, reject) => {
    signal.throwIfAborted();
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, 400);

    function cancel() {
      clearTimeout(timer);
      reject(signal.reason);
    }

    signal.addEventListener("abort", cancel, { once: true });
  });

  return getOfferPage(filters, offset);
}
