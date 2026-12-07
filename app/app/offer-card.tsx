import Image from "next/image";
import type { Offer } from "../data/offers";
import styles from "./offer-feed.module.css";
import PriceActions from "./price-actions";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export default function OfferCard({ offer }: { offer: Offer }) {
  const discount = Math.round((1 - offer.price / offer.originalPrice) * 100);

  return (
    <article className={styles.card}>
      <div className={styles.image} style={{ aspectRatio: offer.imageRatio }}>
        <Image src={offer.imageUrl} alt={offer.imageAlt} fill unoptimized />
        <span className={styles.discount} aria-label={`${discount}% de desconto`}>−{discount}%</span>
      </div>
      <div className={styles.details}>
        <p className={styles.category}>{offer.category}</p>
        <h2>{offer.name}</h2>
        <p className={styles.store}>{offer.store} · <span className={styles.source}>{offer.source}</span></p>
        {offer.description && <p className={styles.description}>{offer.description}</p>}
        <div className={styles.prices}>
          <del>{currency.format(offer.originalPrice)}</del>
          <strong>{currency.format(offer.price)}</strong>
        </div>
        <PriceActions offer={offer} />
        <a
          className={styles.offerLink}
          href={offer.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver oferta de ${offer.name} (nova aba)`}
        >
          Ver oferta <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
