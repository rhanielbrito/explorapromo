import { legacyOffers } from "./legacy-offers";

export type BuilderCategoryId =
  | "monitor"
  | "case"
  | "cpu"
  | "motherboard"
  | "gpu"
  | "memory"
  | "storage"
  | "psu"
  | "cooling"
  | "peripherals";

export type BuilderProduct = {
  id: string;
  categoryId: BuilderCategoryId;
  name: string;
  specs: string;
  price: number;
  store: string;
  imageUrl: string;
  imageAlt: string;
  demo: true;
};

export type BuilderCategory = {
  id: BuilderCategoryId;
  name: string;
  icon: string;
  multi: boolean;
  defaultTarget: number;
};

const byId = (id: string) => legacyOffers.find((offer) => offer.id === id);
const productFromOffer = (offerId: string, categoryId: BuilderCategoryId, specs: string): BuilderProduct => {
  const offer = byId(offerId);
  if (!offer) throw new Error(`Produto DEMO ausente: ${offerId}`);
  return { id: offer.id, categoryId, name: offer.name, specs, price: offer.price, store: offer.store, imageUrl: offer.imageUrl, imageAlt: offer.imageAlt, demo: true };
};

const placeholderImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 420'%3E%3Crect width='640' height='420' fill='%23232c39'/%3E%3Cpath d='M160 110h320v180H160zM270 330h100M220 300h200' stroke='%237de3ff' stroke-width='14' fill='none'/%3E%3C/svg%3E";
const placeholder = (id: string, categoryId: BuilderCategoryId, name: string, specs: string, price: number): BuilderProduct => ({ id, categoryId, name, specs, price, store: "Catálogo DEMO", imageUrl: placeholderImage, imageAlt: `Ilustração demonstrativa de ${name}`, demo: true });

export const builderCategories: BuilderCategory[] = [
  { id: "monitor", name: "Monitor", icon: "▣", multi: false, defaultTarget: 1200 },
  { id: "case", name: "Gabinete", icon: "▥", multi: false, defaultTarget: 500 },
  { id: "cpu", name: "Processador", icon: "◈", multi: false, defaultTarget: 1000 },
  { id: "motherboard", name: "Placa-mãe", icon: "▦", multi: false, defaultTarget: 900 },
  { id: "gpu", name: "Placa de vídeo", icon: "▰", multi: false, defaultTarget: 2200 },
  { id: "memory", name: "Memória RAM", icon: "▤", multi: true, defaultTarget: 700 },
  { id: "storage", name: "Armazenamento", icon: "◫", multi: true, defaultTarget: 700 },
  { id: "psu", name: "Fonte de alimentação", icon: "ϟ", multi: false, defaultTarget: 700 },
  { id: "cooling", name: "Refrigeração", icon: "✣", multi: false, defaultTarget: 450 },
  { id: "peripherals", name: "Periféricos", icon: "⌨", multi: true, defaultTarget: 600 },
];

export const builderProducts: BuilderProduct[] = [
  placeholder("monitor-demo", "monitor", "Monitor DEMO 24\" Full HD", "Painel IPS · 75 Hz · HDMI", 899.9),
  placeholder("case-demo", "case", "Gabinete DEMO Airflow", "Mid tower · ATX · 3 ventoinhas DEMO", 399.9),
  productFromOffer("ryzen-5600", "cpu", "6 núcleos / 12 threads · AM4 · DEMO"),
  productFromOffer("ryzen-7600", "cpu", "6 núcleos / 12 threads · AM5 · DEMO"),
  productFromOffer("i5-13400f", "cpu", "10 núcleos · LGA1700 · DEMO"),
  productFromOffer("b550m", "motherboard", "AM4 · DDR4 · Wi-Fi · DEMO"),
  productFromOffer("b650m", "motherboard", "AM5 · DDR5 · Wi-Fi · DEMO"),
  productFromOffer("z790", "motherboard", "LGA1700 · DDR5 · Wi-Fi · DEMO"),
  productFromOffer("rtx-4060", "gpu", "8 GB · Ray tracing · DEMO"),
  productFromOffer("rx-7600", "gpu", "8 GB · PCIe 4.0 · DEMO"),
  productFromOffer("rtx-4070", "gpu", "12 GB · Ray tracing · DEMO"),
  productFromOffer("ddr4-32gb", "memory", "32 GB (2 × 16 GB) · DDR4 · DEMO"),
  productFromOffer("ddr5-32gb", "memory", "32 GB (2 × 16 GB) · DDR5 · DEMO"),
  productFromOffer("ddr5-64gb", "memory", "64 GB (2 × 32 GB) · DDR5 · DEMO"),
  productFromOffer("ssd-nvme-1tb", "storage", "1 TB · NVMe PCIe 4.0 · DEMO"),
  productFromOffer("nvme-2tb", "storage", "2 TB · NVMe PCIe 4.0 · DEMO"),
  productFromOffer("ssd-sata-2tb", "storage", "2 TB · SATA · DEMO"),
  productFromOffer("psu-650", "psu", "650 W · modular · DEMO"),
  productFromOffer("psu-750", "psu", "750 W · modular · DEMO"),
  placeholder("cooling-demo", "cooling", "Cooler DEMO Tower 120", "Air cooler · 120 mm · DEMO", 249.9),
  productFromOffer("key-tkl", "peripherals", "Mecânico · TKL · ABNT2 · DEMO"),
  productFromOffer("headset-71", "peripherals", "USB · microfone · DEMO"),
];

export const productsByCategory = (categoryId: BuilderCategoryId) => builderProducts.filter((product) => product.categoryId === categoryId);
