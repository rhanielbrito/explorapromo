import type { Metadata } from "next";
import Link from "next/link";
import OfferAdmin from "./offer-admin";

export const metadata: Metadata = {
  title: "Gerenciar ofertas de notebooks | ExploraPromo",
};

export default function AdminPage() {
  return (
    <>
      <header className="site-header">
        <div className="site-width flex flex-wrap items-center justify-between gap-x-4">
          <div className="brand">Explora<span>Promo</span></div>
          <Link className="inline-flex min-h-12 items-center underline underline-offset-4" href="/">
            Voltar ao feed
          </Link>
        </div>
      </header>
      <main className="site-width">
        <div className="intro">
          <h1>Gerenciar ofertas de notebooks</h1>
          <p>Cadastre ofertas de notebooks. As alterações ficam neste navegador.</p>
        </div>
        <OfferAdmin />
      </main>
    </>
  );
}
