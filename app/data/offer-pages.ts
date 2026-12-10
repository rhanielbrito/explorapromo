import { offers } from "./offers";

const pageSize = 8;

export function normalizeSearch(text: string) {
  return text.trim().normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function getOfferPage(search: string, offset = 0) {
  const matches = offers.filter((offer) =>
    normalizeSearch(offer.name).includes(search),
  );
  const nextOffset = offset + pageSize;

  return {
    items: matches.slice(offset, nextOffset),
    total: matches.length,
    nextOffset: nextOffset < matches.length ? nextOffset : null,
  };
}

export async function loadOfferPage(search: string, offset: number, signal: AbortSignal) {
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

  return getOfferPage(search, offset);
}
