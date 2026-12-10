import Link from "next/link";
import { offers } from "../data/offers";
import OfferShowcase from "./offer-showcase";
import SiteHeader from "./site-header";
import styles from "./showcase.module.css";

export const metadata = {
  title: "Ofertas de notebooks | ExploraPromo",
  description: "Compare ofertas selecionadas de notebooks e PCs por configuração, preço e loja.",
};

export default function Home() {
  const featuredOffers = offers.filter((offer) => offer.configuration && offer.observedAt);

  return (
    <>
      <SiteHeader current="/" />
      <main className="feed-width">
        <div className={styles.intro}>
          <div>
            <h1>Ofertas de notebooks</h1>
            <p>Compare configurações e preços conferidos nas lojas.</p>
          </div>
          <Link className={styles.textLink} href="/encontrar-pc">Encontre um notebook para o seu orçamento →</Link>
        </div>
        {featuredOffers.length > 0 ? (
          <OfferShowcase offers={featuredOffers} />
        ) : (
          <p className="empty-state">Nenhuma oferta conferida disponível no momento.</p>
        )}
      </main>
    </>
  );
}
