import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExploraPromo | Ofertas de hardware",
  description: "Explore ofertas fictícias de hardware e filtre por categoria.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
