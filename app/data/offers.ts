export type PricePoint = {
  date: string;
  price: number;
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
  source: "Amazon · manual" | "Mercado Livre · manual";
  priceHistory: PricePoint[];
};

const productImages = {
  gpu: ["Placa de vídeo Palit RTX 4060 preta com duas ventoinhas", "4 / 3", "https://media.pichau.com.br/media/catalog/product/cache/2f958555330323e505eba7ce930bdf27/n/e/ne64060s19p1-1070l3.jpg"],
  cpu: ["Caixa do processador AMD Ryzen 5 5600", "1 / 1", "https://m.media-amazon.com/images/I/31m1EyxHcdL._SL500_.jpg"],
  nvme: ["SSD Kingston NV2 1 TB no formato M.2", "5 / 4", "https://cdn.pacifiko.com/image/cache/catalog/p/NTE2OGNlMm-500x500.jpg"],
  ram: ["Memória Kingston FURY Beast DDR4", "5 / 4", "https://media.kingston.com/kingston/product/FURY_Beast_Black_DDR4_2-zm-lg.jpg"],
  sata: ["SSD WD Blue SA510 SATA de 2,5 polegadas", "1 / 1", "https://shop.sandisk.com/content/dam/store/en-us/assets/products/internal-storage/wd-blue-sa510-sata-2-5-ssd/gallery/wd-blue-sa510-sata-ssd-250GB-front.png.thumb.1280.1280.png"],
  keyboard: ["Teclado mecânico Logitech G413 SE preto", "4 / 3", "https://resource.logitechg.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/gaming/en/products/g413-se/g413-se-gallery-4-new.png"],
  psu: ["Fonte de alimentação Gamepower 500 W", "1 / 1", "https://gamepowerpc.com/media/152/UrkMXPbxfNYCtCtBANinNVu3Wb6DSNrOj2Mlc734.png"],
  board: ["Placa-mãe MSI B550-A PRO", "4 / 5", "https://assets.umart.com.au/newsite/images/202008/source_img/56364_G_1596703813389.jpg"],
  headset: ["Headset gamer Razer BlackShark preto", "4 / 5", "https://i5.walmartimages.com/asr/f29685b6-195d-438c-bc8a-6fed7c9a22fd.552975fda4dbda306f52ae05827171d3.png"],
} as const;

type OfferListing = Pick<Offer, "id" | "name" | "category" | "store" | "originalPrice" | "price" | "description"> & {
  image: keyof typeof productImages;
};

// Valores em reais. As ofertas são exibidas na ordem desta lista.
const listings: OfferListing[] = [
  {
    id: "rtx-4060",
    name: "GeForce RTX 4060 8 GB",
    category: "Placas de vídeo",
    store: "Pixel Hardware",
    image: "gpu",
    originalPrice: 2199.9,
    price: 1799.9,
  },
  {
    id: "ryzen-5600",
    name: "AMD Ryzen 5 5600",
    category: "Processadores",
    store: "Núcleo Tech",
    image: "cpu",
    originalPrice: 849.9,
    price: 649.9,
  },
  {
    id: "ssd-nvme-1tb",
    name: "SSD NVMe PCIe 4.0 1 TB",
    category: "Armazenamento",
    store: "Byte Central",
    image: "nvme",
    originalPrice: 459.9,
    price: 329.9,
  },
  {
    id: "ddr4-32gb",
    name: "Memória DDR4 32 GB (2 × 16 GB)",
    category: "Memórias",
    store: "Pixel Hardware",
    image: "ram",
    originalPrice: 519.9,
    price: 389.9,
  },
  {
    id: "rx-7600",
    name: "Radeon RX 7600 8 GB",
    category: "Placas de vídeo",
    store: "Byte Central",
    image: "gpu",
    originalPrice: 1899.9,
    price: 1499.9,
  },
  {
    id: "ssd-sata-2tb",
    name: "SSD SATA 2 TB",
    category: "Armazenamento",
    store: "Núcleo Tech",
    image: "sata",
    originalPrice: 699.9,
    price: 549.9,
  },
  {
    id: "key-tkl",
    name: "Teclado mecânico TKL",
    category: "Periféricos",
    store: "Pixel Hardware",
    image: "keyboard",
    description: "Formato compacto com teclas de função e setas dedicadas.",
    originalPrice: 449.9,
    price: 309.9,
  },
  {
    id: "psu-650",
    name: "Fonte modular 650 W 80 Plus Gold",
    category: "Fontes",
    store: "Núcleo Tech",
    image: "psu",
    originalPrice: 549.9,
    price: 429.9,
  },
  {
    id: "b550m",
    name: "Placa-mãe B550M Wi-Fi",
    category: "Placas-mãe",
    store: "Byte Central",
    image: "board",
    originalPrice: 979.9,
    price: 749.9,
  },
  {
    id: "headset-71",
    name: "Headset gamer USB 7.1",
    category: "Periféricos",
    store: "Núcleo Tech",
    image: "headset",
    originalPrice: 349.9,
    price: 239.9,
  },
  {
    id: "ryzen-7600",
    name: "AMD Ryzen 5 7600",
    category: "Processadores",
    store: "Pixel Hardware",
    image: "cpu",
    originalPrice: 1499.9,
    price: 1149.9,
  },
  {
    id: "nvme-2tb",
    name: "SSD NVMe PCIe 4.0 2 TB",
    category: "Armazenamento",
    store: "Byte Central",
    image: "nvme",
    originalPrice: 799.9,
    price: 599.9,
  },
  {
    id: "rtx-4070",
    name: "GeForce RTX 4070 12 GB",
    category: "Placas de vídeo",
    store: "Núcleo Tech",
    image: "gpu",
    originalPrice: 3899.9,
    price: 3299.9,
  },
  {
    id: "ddr5-32gb",
    name: "Memória DDR5 32 GB (2 × 16 GB)",
    category: "Memórias",
    store: "Pixel Hardware",
    image: "ram",
    originalPrice: 729.9,
    price: 579.9,
  },
  {
    id: "z790",
    name: "Placa-mãe Z790 Wi-Fi",
    category: "Placas-mãe",
    store: "Byte Central",
    image: "board",
    originalPrice: 1899.9,
    price: 1499.9,
  },
  {
    id: "headset-stereo",
    name: "Headset estéreo com microfone removível",
    category: "Periféricos",
    store: "Pixel Hardware",
    image: "headset",
    originalPrice: 259.9,
    price: 179.9,
  },
  {
    id: "psu-750",
    name: "Fonte modular 750 W 80 Plus Gold",
    category: "Fontes",
    store: "Núcleo Tech",
    image: "psu",
    originalPrice: 729.9,
    price: 589.9,
  },
  {
    id: "sata-1tb",
    name: "SSD SATA 1 TB",
    category: "Armazenamento",
    store: "Byte Central",
    image: "sata",
    originalPrice: 389.9,
    price: 269.9,
  },
  {
    id: "rx-7700-xt",
    name: "Radeon RX 7700 XT 12 GB",
    category: "Placas de vídeo",
    store: "Pixel Hardware",
    image: "gpu",
    originalPrice: 3299.9,
    price: 2699.9,
  },
  {
    id: "i5-13400f",
    name: "Intel Core i5-13400F",
    category: "Processadores",
    store: "Núcleo Tech",
    image: "cpu",
    originalPrice: 1299.9,
    price: 979.9,
  },
  {
    id: "key-75",
    name: "Teclado mecânico compacto 75%",
    category: "Periféricos",
    store: "Byte Central",
    image: "keyboard",
    originalPrice: 499.9,
    price: 359.9,
  },
  {
    id: "ddr5-64gb",
    name: "Memória DDR5 64 GB (2 × 32 GB)",
    category: "Memórias",
    store: "Pixel Hardware",
    image: "ram",
    originalPrice: 1399.9,
    price: 1099.9,
  },
  {
    id: "b650m",
    name: "Placa-mãe B650M com Wi-Fi",
    category: "Placas-mãe",
    store: "Núcleo Tech",
    image: "board",
    originalPrice: 1349.9,
    price: 1049.9,
  },
  {
    id: "nvme-4tb",
    name: "SSD NVMe PCIe 4.0 4 TB",
    category: "Armazenamento",
    store: "Byte Central",
    image: "nvme",
    originalPrice: 1799.9,
    price: 1399.9,
  },
  {
    id: "psu-850",
    name: "Fonte modular 850 W ATX 3.0",
    category: "Fontes",
    store: "Pixel Hardware",
    image: "psu",
    originalPrice: 969.9,
    price: 769.9,
  },
  {
    id: "ryzen-5700x",
    name: "AMD Ryzen 7 5700X",
    category: "Processadores",
    store: "Núcleo Tech",
    image: "cpu",
    originalPrice: 1099.9,
    price: 839.9,
  },
  {
    id: "key-full",
    name: "Teclado mecânico ABNT2 com numérico",
    category: "Periféricos",
    store: "Byte Central",
    image: "keyboard",
    originalPrice: 389.9,
    price: 279.9,
  },
  {
    id: "headset-wireless",
    name: "Headset gamer sem fio 2,4 GHz",
    category: "Periféricos",
    store: "Pixel Hardware",
    image: "headset",
    originalPrice: 699.9,
    price: 499.9,
  },
];

export const offers: Offer[] = listings.map(({ image, ...listing }, index) => {
  const [imageAlt, imageRatio, imageUrl] = productImages[image];
  const currentDate = new Date(Date.UTC(2026, 11, 7 - index));
  const source = index % 2 === 0 ? "Mercado Livre · manual" : "Amazon · manual";
  const history = [
    { date: "2026-11-07", price: listing.originalPrice },
    { date: "2026-11-21", price: Math.round(listing.originalPrice * 0.92 * 100) / 100 },
    { date: "2026-12-01", price: Math.round(listing.price * 1.08 * 100) / 100 },
    { date: currentDate.toISOString().slice(0, 10), price: listing.price },
  ];
  return {
    ...listing,
    imageUrl,
    imageAlt,
    imageRatio,
    link: `https://example.com/ofertas/${listing.id}`,
    createdAt: currentDate.toISOString(),
    source,
    priceHistory: history,
  };
});
