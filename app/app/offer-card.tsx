import Image from "next/image";
import Link from "next/link";
import type { Offer } from "../data/offers";
import styles from "./offer-feed.module.css";
import PriceActions from "./price-actions";
import FavoriteButton from "./favorite-button";
import { OfferPrice, StoreLink } from "./offer-price";
import ComputerSpecs from "./computer-specs";

const purposeLabels = { studies: "Estudo", work: "Trabalho", gaming: "Gamer" };

export default function OfferCard({ offer, showcase = false }: { offer: Offer; showcase?: boolean }) {
  const discount = offer.originalPrice > offer.price && !offer.observedAt
    ? Math.round((1 - offer.price / offer.originalPrice) * 100)
    : null;
  const modelHref = offer.configuration && `/modelos/${offer.configuration.slug}`;

  return (
    <article className={`${styles.card} ${showcase ? styles.showcaseCard : ""}`}>
      <div className={`${styles.image} ${offer.configuration ? styles.configurationImage : ""}`} style={{ aspectRatio: offer.imageRatio }}>
        <Image src={offer.imageUrl} alt={offer.imageAlt} fill unoptimized />
        {discount !== null && <span className={styles.discount} aria-label={`${discount}% de desconto`}>−{discount}%</span>}
        <FavoriteButton offerId={offer.id} offerName={offer.name} />
      </div>
      <div className={styles.details}>
        <p className={styles.category}>{offer.category}</p>
        <h2>{modelHref ? <Link href={modelHref}>{offer.name}</Link> : offer.name}</h2>
        <p className={styles.store}>{offer.store} · <span className={styles.source}>{offer.observedAt ? offer.observationSource ?? "Consulta manual" : offer.source}</span></p>
        {offer.configuration ? (
          <ComputerSpecs fields={offer.configuration.fields} />
        ) : (
          <>
            {offer.purposes && <p className={styles.description}>Perfil sugerido: {offer.purposes.map((purpose) => purposeLabels[purpose]).join(" · ")}</p>}
            {offer.description && <p className={styles.description}>{offer.description}</p>}
            {offer.specs && <p className={styles.description}>{offer.specs.join(" · ")}</p>}
          </>
        )}
        <OfferPrice offer={offer} />
        <div className={styles.cardActions}>
          {!showcase && <PriceActions offer={offer} />}
          {modelHref && <Link className={styles.modelLink} href={modelHref}>Ver ficha técnica</Link>}
          <StoreLink offer={offer} />
        </div>
      </div>
    </article>
  );
}
