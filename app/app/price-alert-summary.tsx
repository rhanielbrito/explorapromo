"use client";

import { useEffect, useState } from "react";
import { offers } from "../data/offers";
import { PRICE_ACTIVITY_EVENT, PRICE_ALERTS_STORAGE_KEY } from "./price-actions";
import styles from "./offer-feed.module.css";

const notebookOfferIds = new Set(offers.map((offer) => offer.id));

function readAlertCount() {
  try {
    const value = JSON.parse(window.localStorage.getItem(PRICE_ALERTS_STORAGE_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((alert) => notebookOfferIds.has(alert?.offerId)).length : 0;
  } catch {
    return 0;
  }
}

export default function PriceAlertSummary() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const sync = () => setCount(readAlertCount());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(PRICE_ACTIVITY_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(PRICE_ACTIVITY_EVENT, sync);
    };
  }, []);

  return (
    <p className={styles.alertSummary} role="status">
      {count === 0 ? "Nenhum alerta local DEMO ativo." : `${count} alerta${count === 1 ? "" : "s"} local${count === 1 ? "" : "is"} DEMO ativo${count === 1 ? "" : "s"}.`}
      <span> Os alertas ainda não enviam notificações reais.</span>
    </p>
  );
}
