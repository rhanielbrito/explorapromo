import { verifiedNotebooks } from "./verified-notebooks";
import marketplaceSnapshot from "./mercadolivre-snapshot.json";

export type PricePoint = {
  date: string;
  price: number;
};

export type ComputerConfiguration = {
  slug: string;
  fields: Partial<Record<"cpu" | "gpu" | "ram" | "storage" | "display", string>>;
};

export type Offer = {
  id: string;
  name: string;
  category: string;
  store: string;
  originalPrice: number;
  price: number;
  imageUrl: string;
  imageAlt: string;
  imageRatio: string;
  description?: string;
  link: string;
  createdAt: string;
  source: "Amazon · manual" | "Mercado Livre · manual" | "Catálogo DEMO · manual" | "Mercado Livre · consulta manual";
  priceHistory: PricePoint[];
  productType?: "component" | "notebook" | "desktop";
  purposes?: Array<"studies" | "work" | "gaming">;
  specs?: string[];
  configuration?: ComputerConfiguration;
  observationSource?: "API oficial";
  previousPrice?: number;
  observedAt?: string;
  paymentNote?: string;
};

type MarketplaceSnapshotItem = {
  offerId: string;
  active: boolean;
  price?: number;
  originalPrice?: number;
  observedAt: string;
};

const snapshotById = new Map(
  (marketplaceSnapshot.items as MarketplaceSnapshotItem[]).map((item) => [item.offerId, item]),
);

const refreshedNotebooks = verifiedNotebooks.flatMap((offer): Offer[] => {
  const update = snapshotById.get(offer.id);
  if (!update) return [offer];
  if (!update.active) return [];
  if (typeof update.price !== "number" || !Number.isFinite(update.price) || update.price <= 0 ||
      typeof update.originalPrice !== "number" || update.originalPrice < update.price ||
      !Number.isFinite(update.originalPrice) || !Number.isFinite(Date.parse(update.observedAt))) return [offer];
  return [{ ...offer, price: update.price, originalPrice: update.originalPrice,
    observedAt: update.observedAt.slice(0, 10), observationSource: "API oficial", paymentNote: undefined }];
});

export const offers: Offer[] = refreshedNotebooks;
