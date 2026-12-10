"use client";

import { useEffect, useState } from "react";
import type { Offer } from "../data/offers";
import styles from "./offer-feed.module.css";

export const PRICE_ALERTS_STORAGE_KEY = "explorapromo:price-alerts:v1";
export const PRICE_ACTIVITY_EVENT = "explorapromo:price-activity-changed";

type PriceAlert = {
  offerId: string;
  targetPrice: number;
  createdAt: string;
};

function readAlerts(): PriceAlert[] {
  try {
    const value = JSON.parse(window.localStorage.getItem(PRICE_ALERTS_STORAGE_KEY) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeAlerts(alerts: PriceAlert[]) {
  window.localStorage.setItem(PRICE_ALERTS_STORAGE_KEY, JSON.stringify(alerts));
  window.dispatchEvent(new Event(PRICE_ACTIVITY_EVENT));
}

export default function PriceActions({ offer }: { offer: Offer }) {
  const [alerted, setAlerted] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const sync = () => setAlerted(readAlerts().some((alert) => alert.offerId === offer.id));
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(PRICE_ACTIVITY_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(PRICE_ACTIVITY_EVENT, sync);
    };
  }, [offer.id]);

  function toggleAlert() {
    const alerts = readAlerts();
    const next = alerted
      ? alerts.filter((alert) => alert.offerId !== offer.id)
      : [...alerts, { offerId: offer.id, targetPrice: offer.price, createdAt: new Date().toISOString() }];
    writeAlerts(next);
    setAlerted(!alerted);
  }

  return (
    <div className={styles.priceActions}>
      <button
        type="button"
        className={alerted ? styles.alertActive : styles.actionButton}
        onClick={toggleAlert}
        aria-pressed={alerted}
      >
        <span aria-hidden="true">{alerted ? "●" : "◌"}</span>
        {alerted ? "Alerta ativo" : "Alertar preço"}
      </button>
      {offer.priceHistory.length > 0 && <button
        type="button"
        className={styles.actionButton}
        onClick={() => setShowHistory((current) => !current)}
        aria-expanded={showHistory}
      >
        <span aria-hidden="true">⌁</span>
        Histórico
      </button>}
      {showHistory && offer.priceHistory.length > 0 && (
        <div className={styles.history}>
          <strong>Histórico de preço · {offer.source}</strong>
          {offer.priceHistory.map((point) => (
            <div key={point.date}>
              <span>{new Intl.DateTimeFormat("pt-BR").format(new Date(`${point.date}T12:00:00`))}</span>
              <b className={point.price === offer.price ? styles.currentPrice : undefined}>
                {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(point.price)}
              </b>
            </div>
          ))}
          <small>Snapshots manuais para teste; a coleta real será conectada depois.</small>
        </div>
      )}
    </div>
  );
}
