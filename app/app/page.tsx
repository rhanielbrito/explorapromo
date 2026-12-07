import OfferFeed from "./offer-feed";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="feed-width brand">Explora<span>Promo</span></div>
      </header>
      <main className="feed-width">
        <div className="intro">
          <h1>Ofertas de hardware</h1>
          <p>Explore componentes para o seu próximo upgrade. As ofertas, imagens e links são ilustrativos.</p>
        </div>
        <OfferFeed />
      </main>
    </>
  );
}
