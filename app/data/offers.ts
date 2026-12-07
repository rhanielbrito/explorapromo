// Valores em reais. O feed exibe as ofertas na ordem desta lista.
type Offer = {
  id: string;
  name: string;
  category: string;
  store: string;
  originalPrice: number;
  price: number;
};

export const offers: Offer[] = [
  {
    id: "rtx-4060",
    name: "GeForce RTX 4060 8 GB",
    category: "Placas de vídeo",
    store: "Pixel Hardware",
    originalPrice: 2199.9,
    price: 1799.9,
  },
  {
    id: "ryzen-5600",
    name: "AMD Ryzen 5 5600",
    category: "Processadores",
    store: "Núcleo Tech",
    originalPrice: 849.9,
    price: 649.9,
  },
  {
    id: "ssd-nvme-1tb",
    name: "SSD NVMe PCIe 4.0 1 TB",
    category: "Armazenamento",
    store: "Byte Central",
    originalPrice: 459.9,
    price: 329.9,
  },
  {
    id: "ddr4-32gb",
    name: "Memória DDR4 32 GB (2 × 16 GB)",
    category: "Memórias",
    store: "Pixel Hardware",
    originalPrice: 519.9,
    price: 389.9,
  },
  {
    id: "rx-7600",
    name: "Radeon RX 7600 8 GB",
    category: "Placas de vídeo",
    store: "Byte Central",
    originalPrice: 1899.9,
    price: 1499.9,
  },
  {
    id: "ssd-sata-2tb",
    name: "SSD SATA 2 TB",
    category: "Armazenamento",
    store: "Núcleo Tech",
    originalPrice: 699.9,
    price: 549.9,
  },
];
