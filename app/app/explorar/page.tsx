import SiteHeader from "../site-header";
import OfferFeed from "../offer-feed";

export const metadata = {
  title: "Explorar promos | ExploraPromo",
  description: "Explore ofertas demonstrativas de tecnologia e informática.",
};

export default function ExplorarPage() {
  return <>
    <SiteHeader current="/explorar" />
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
