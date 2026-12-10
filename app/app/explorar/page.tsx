import SiteHeader from "../site-header";
import OfferFeed from "../offer-feed";

export const metadata = {
  title: "Catálogo de notebooks | ExploraPromo",
  description: "Busque notebooks por modelo e consulte ofertas e fichas técnicas.",
};

export default function ExplorarPage() {
  return <>
    <SiteHeader />
    <main className="feed-width" id="feed">
      <div className="intro">
        <h1>Catálogo de notebooks</h1>
        <p>Busque por modelo e compare as ofertas cadastradas.</p>
      </div>
      <OfferFeed />
    </main>
  </>;
}
