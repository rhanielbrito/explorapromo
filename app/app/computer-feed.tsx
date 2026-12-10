"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { offers } from "../data/offers";
import OfferGrid from "./offer-grid";
import styles from "./offer-feed.module.css";

const pageSize = 4;
type Purpose = "studies" | "work" | "gaming";

export default function ComputerFeed() {
  const [purpose, setPurpose] = useState<Purpose | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [visible, setVisible] = useState(pageSize);
  const sentinel = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLParagraphElement>(null);
  const notebooks = useMemo(() => offers.filter((offer) =>
    (!purpose || offer.purposes?.includes(purpose)) &&
    (maxPrice === "" || offer.price <= maxPrice),
  ), [purpose, maxPrice]);
  const items = notebooks.slice(0, visible);

  useEffect(() => { const reset = window.setTimeout(() => setVisible(pageSize), 0); return () => window.clearTimeout(reset); }, [purpose, maxPrice]);
  const loadMore = useCallback(() => setVisible((current) => Math.min(current + pageSize, notebooks.length)), [notebooks.length]);
  useEffect(() => {
    const target = sentinel.current;
    if (!target || visible >= notebooks.length || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) loadMore(); }, { rootMargin: "320px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [loadMore, visible, notebooks.length]);
  function clear() { setPurpose(""); setMaxPrice(""); }
  function searchPromotions() {
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return <section className={styles.finderSection} aria-labelledby="computer-results"><div className={styles.computerFilters}>
    <div className={styles.purposeGroup} role="group" aria-label="Finalidade"><span className={styles.fieldLabel}>Finalidade</span>{([['studies', 'Estudo'], ['work', 'Trabalho'], ['gaming', 'Gamer']] as const).map(([value, label]) => <button type="button" key={value} aria-pressed={purpose === value} className={purpose === value ? styles.choiceActive : ""} onClick={() => setPurpose(purpose === value ? "" : value)}>{label}</button>)}</div>
    <label className={styles.priceControl}><span className={styles.fieldLabel}>Preço máximo</span><span className={styles.priceInput}><span aria-hidden="true">R$</span><input type="number" min="0" step="100" placeholder="Sem limite" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value ? Number(event.target.value) : "")} /></span></label>
    <div className={styles.budgetField}><span className={styles.fieldLabel}>Atalhos de orçamento</span><div className={styles.budgetShortcuts} aria-label="Atalhos de orçamento">{[2000, 3000, 4000, 5000].map((price) => <button type="button" key={price} aria-pressed={maxPrice === price} className={maxPrice === price ? styles.choiceActive : ""} onClick={() => setMaxPrice(maxPrice === price ? "" : price)}>Até R$ {price.toLocaleString("pt-BR")}</button>)}</div></div>
    <div className={styles.filterActions}>
      <button className={styles.searchButton} type="button" onClick={searchPromotions}>Buscar promoções</button>
      {(purpose || maxPrice !== "") && <button className={styles.clear} type="button" onClick={clear}>Limpar filtros</button>}
    </div>
  </div>
  <div className={styles.resultsHeader}><div><span>CATÁLOGO EXPLORAPROMO</span><h2>Opções para você</h2></div><p ref={resultsRef} id="computer-results" role="status">{notebooks.length === 1 ? "1 notebook encontrado" : `${notebooks.length} notebooks encontrados`}</p></div>{items.length ? <><OfferGrid items={items} /><div className={styles.pagination} ref={visible < notebooks.length ? sentinel : undefined}><p>{visible < notebooks.length ? "Carregando mais notebooks…" : "Você viu todos os notebooks."}</p>{visible < notebooks.length && <button type="button" onClick={loadMore}>Carregar mais</button>}</div></> : <div className="empty-state"><p>Nenhum notebook corresponde aos filtros atuais.</p></div>}</section>;
}
