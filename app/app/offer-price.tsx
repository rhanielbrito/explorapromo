import type { Offer } from "../data/offers";
import styles from "./offer-feed.module.css";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const date = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });

export function OfferPrice({ offer }: { offer: Offer }) {
  return (
    <>
      <div className={styles.prices}>
        <strong>{currency.format(offer.price)}</strong>
        {offer.originalPrice > offer.price && (
          <span className={styles.referencePrice}>
            {offer.observedAt ? "Referência da loja " : "De "}
            <del>{currency.format(offer.originalPrice)}</del>
          </span>
        )}
      </div>
      {offer.paymentNote && <p className={styles.payment}>{offer.paymentNote}</p>}
      {offer.observedAt && (
        <p className={styles.description}>
          Consultado em <time dateTime={offer.observedAt}>{date.format(new Date(offer.observedAt))}</time>. Confirme na loja.
        </p>
      )}
    </>
  );
}

export function StoreLink({ offer }: { offer: Offer }) {
  return (
    <a
      className={styles.offerLink}
      href={offer.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver oferta de ${offer.name} na loja ${offer.store} (nova aba)`}
    >
      Ver oferta <span aria-hidden="true">↗</span>
    </a>
  );
}
