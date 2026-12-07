import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExploraPromo | Radar Tech",
  description: "Explore ofertas de tecnologia, acompanhe preços e ative alertas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
