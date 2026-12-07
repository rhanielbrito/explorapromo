import OfferFeed from "./offer-feed";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="site-width brand">Explora<span>Promo</span></div>
      </header>
      <main className="site-width">
        <div className="intro">
          <h1>Ofertas de hardware</h1>
          <p>Explore componentes para o seu próximo upgrade. As ofertas e lojas deste feed são fictícias.</p>
        </div>
        <OfferFeed />
      </main>
    </>
  );
}
