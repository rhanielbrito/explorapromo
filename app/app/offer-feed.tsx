"use client";

import { useState } from "react";
import { offers } from "../data/offers";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const categories = [...new Set(offers.map((offer) => offer.category))]
  .sort((first, second) => first.localeCompare(second, "pt-BR"));

function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export default function OfferFeed() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const search = normalize(query.trim());
  const results = offers.filter(
    (offer) =>
      (!category || offer.category === category) &&
      normalize(offer.name).includes(search),
  );

  function clearFilters() {
    setQuery("");
    setCategory("");
  }

  return (
    <section aria-label="Feed de ofertas">
      <div className="filters">
        <label>
          Buscar por nome
          <input
            type="search"
            placeholder="Ex.: Ryzen, RTX ou SSD"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          Categoria
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Todas as categorias</option>
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>

      <p className="result-count" role="status">
        {results.length === 1 ? "1 oferta encontrada" : `${results.length} ofertas encontradas`}
      </p>

      {results.length > 0 ? (
        <ul className="offer-grid" role="list">
          {results.map((offer) => (
            <li key={offer.id} className="offer-card">
              <div className="offer-meta">
                <span>{offer.category}</span>
                <span className="discount">
                  −{Math.round((1 - offer.price / offer.originalPrice) * 100)}%
                </span>
              </div>
              <h2>{offer.name}</h2>
              <p className="store">{offer.store}</p>
              <div className="prices">
                <del>{currency.format(offer.originalPrice)}</del>
                <strong>{currency.format(offer.price)}</strong>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <p>Nenhuma oferta corresponde à busca e à categoria selecionada.</p>
          {(query || category) && (
            <button type="button" onClick={clearFilters}>Limpar filtros</button>
          )}
        </div>
      )}
    </section>
  );
}
