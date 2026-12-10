"use client";

import { useState } from "react";
import type { Offer } from "../data/offers";
import OfferCard from "./offer-card";
import styles from "./showcase.module.css";

type Purpose = NonNullable<Offer["purposes"]>[number];

const filters: ReadonlyArray<{ value: Purpose; label: string }> = [
  { value: "studies", label: "Estudos" },
  { value: "work", label: "Trabalho" },
  { value: "gaming", label: "Gamer" },
];

export default function OfferShowcase({ offers }: { offers: Offer[] }) {
  const [purpose, setPurpose] = useState<Purpose | null>(null);
  const visibleOffers = purpose ? offers.filter((offer) => offer.purposes?.includes(purpose)) : offers;

  return (
    <section aria-label="Ofertas selecionadas">
      <div className={styles.purposeFilters} role="group" aria-label="Filtrar por finalidade">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={purpose === value}
            className={purpose === value ? styles.purposeActive : ""}
            onClick={() => setPurpose(purpose === value ? null : value)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className={styles.resultCount} role="status">
        {visibleOffers.length === 1 ? "1 oferta encontrada" : `${visibleOffers.length} ofertas encontradas`}
      </p>
      {visibleOffers.length > 0 ? (
        <ul className={styles.showcaseGrid} role="list">
          {visibleOffers.map((offer) => (
            <li key={offer.id}><OfferCard offer={offer} showcase /></li>
          ))}
        </ul>
      ) : (
        <p className="empty-state">Nenhuma oferta disponível para esta finalidade.</p>
      )}
    </section>
  );
}
