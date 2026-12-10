import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExploraPromo | Ofertas de notebooks",
  description: "Encontre ofertas de notebooks e compare preços e configurações.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
