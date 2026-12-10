"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { categories, getOfferPage, loadOfferPage, normalizeSearch, type OfferFilters } from "../data/offer-pages";
import styles from "./offer-feed.module.css";
import OfferGrid from "./offer-grid";
import PriceAlertSummary from "./price-alert-summary";

function LoadingSkeleton() {
  return (
    <div className={styles.skeletons} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => <div className={styles.skeleton} key={index} />)}
    </div>
  );
}

function OfferResults({ search, category }: OfferFilters) {
  const [results, setResults] = useState(() => getOfferPage({ search, category }));
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const request = useRef<AbortController | null>(null);
  const loadedOffset = useRef(0);
  const sentinel = useRef<HTMLDivElement>(null);
  const { total, items, nextOffset } = results;

  const loadMore = useCallback(async () => {
    if (nextOffset === null || nextOffset <= loadedOffset.current || request.current) return;

    const controller = new AbortController();
    request.current = controller;
    setStatus("loading");

    try {
      const page = await loadOfferPage({ search, category }, nextOffset, controller.signal);
      if (controller.signal.aborted) return;

      loadedOffset.current = nextOffset;
      setResults((current) => {
        const existing = new Set(current.items.map(({ id }) => id));
        return { ...page, items: [...current.items, ...page.items.filter(({ id }) => !existing.has(id))] };
      });
      setStatus("idle");
    } catch {
      if (!controller.signal.aborted) setStatus("error");
    } finally {
      if (request.current === controller) request.current = null;
    }
  }, [search, category, nextOffset]);

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => {
    const target = sentinel.current;
    if (!target || status !== "idle" || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void loadMore();
    }, { rootMargin: "320px 0px" });

    observer.observe(target);
    return () => observer.disconnect();
  }, [status, loadMore]);

  return (
    <>
      <p className="result-count" role="status">
        {total === 1 ? "1 oferta encontrada" : `${total} ofertas encontradas`}
      </p>
      {total === 0 ? (
        <div className="empty-state">
          <p>Nenhuma oferta corresponde à busca e à categoria selecionada.</p>
        </div>
      ) : (
        <>
          <OfferGrid items={items} />
          {status === "loading" && <LoadingSkeleton />}
          <div className={styles.pagination} ref={nextOffset === null ? undefined : sentinel}>
            {status === "error" && <p role="alert">Não foi possível carregar mais ofertas.</p>}
            <p role="status">
              {status === "loading" && "Carregando mais ofertas…"}
              {nextOffset === null && "Você viu todas as ofertas."}
            </p>
            {nextOffset !== null && (
              <button type="button" disabled={status === "loading"} onClick={loadMore}>
                {status === "error" ? "Tentar novamente" : "Carregar mais ofertas"}
              </button>
            )}
          </div>
        </>
      )}
    </>
  );
}

export default function OfferFeed() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const search = normalizeSearch(query);

  return (
    <section aria-label="Feed de ofertas" id="alerts">
      <p className={styles.demoNotice} role="note">
        O feed mistura anúncios consultados manualmente, com data indicada em cada card, e itens DEMO. Confirme preço e disponibilidade na loja; itens DEMO não representam ofertas reais.
      </p>
      <PriceAlertSummary />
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
        {(query || category) && (
          <button className={styles.clear} type="button" onClick={() => { setQuery(""); setCategory(""); }}>
            Limpar filtros
          </button>
        )}
      </div>

      <OfferResults key={JSON.stringify([search, category])} search={search} category={category} />
    </section>
  );
}
