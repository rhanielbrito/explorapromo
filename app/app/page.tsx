import OfferFeed from "./offer-feed";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="feed-width header-content">
          <div className="brand"><span className="brand-mark">⌁</span>Explora<span>Promo</span></div>
          <nav className="header-nav" aria-label="Navegação principal">
            <a href="#feed">Explorar</a>
            <Link href="/encontrar-pc">Encontrar PC</Link>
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
    </>
  );
}
