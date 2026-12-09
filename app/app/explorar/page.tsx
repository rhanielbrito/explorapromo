import Link from "next/link";
import OfferFeed from "../offer-feed";

export const metadata = {
  title: "Explorar promos | ExploraPromo",
  description: "Explore ofertas demonstrativas de tecnologia e informática.",
};

export default function ExplorarPage() {
  return <>
    <header className="site-header">
      <div className="feed-width header-content">
        <Link className="brand" href="/"><span className="brand-mark">⌁</span>Explora<span>Promo</span></Link>
        <nav className="header-nav" aria-label="Navegação principal">
          <Link href="/explorar" aria-current="page">Explorar promos</Link>
          <Link href="/">Encontrar PC</Link>
          <Link href="/favoritos">Favoritos</Link>
        </nav>
      </div>
    </header>
    <main className="feed-width" id="feed">
      <div className="intro">
        <p className="eyebrow"><span /> INTELLIGENCE FOR YOUR SETUP</p>
        <h1>O melhor da <em>Tech</em>,<br /> no seu radar.</h1>
        <p>Descubra equipamentos, periféricos e upgrades selecionados. Ative alertas e acompanhe o histórico de cada preço.</p>
      </div>
      <OfferFeed />
    </main>
  </>;
}
