"use client";

import { type FormEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { offers, type Offer } from "../../data/offers";
import styles from "./offer-admin.module.css";

type AdminOffer = Pick<Offer, "id" | "name" | "category" | "store" | "originalPrice" | "price" | "link"> & {
  active: boolean;
};

const storageKey = "explorapromo:admin-offers:v1";
const changeEvent = "explorapromo:admin-offers-changed";
const notebookCategory = "Notebooks";
const initialOffers: AdminOffer[] = offers.map(
  ({ id, name, category, store, originalPrice, price, link }) =>
    ({ id, name, category, store, originalPrice, price, link, active: true }),
);
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

function readStorage() {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function readOffers(saved: string | null): AdminOffer[] {
  try {
    const parsed = saved === null ? null : JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialOffers;
  } catch {
    return initialOffers;
  }
}

export default function OfferAdmin() {
  const saved = useSyncExternalStore(subscribe, readStorage, () => null);
  const entries = readOffers(saved).filter((offer) =>
    typeof offer?.category === "string" && offer.category.trim().toLowerCase() === notebookCategory.toLowerCase(),
  );
  const [editingId, setEditingId] = useState<string>();
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const productField = useRef<HTMLInputElement>(null);
  const editing = entries.find((offer) => offer.id === editingId);

  useEffect(() => {
    if (editingId) productField.current?.focus();
  }, [editingId]);

  function save(update: (current: AdminOffer[]) => AdminOffer[], message: string) {
    try {
      const updated = update(readOffers(window.localStorage.getItem(storageKey)));
      window.localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
      setNotice("");
      setError("O navegador não conseguiu salvar a alteração.");
      return false;
    }

    window.dispatchEvent(new Event(changeEvent));
    setError("");
    setNotice(message);
    return true;
  }

  function saveOffer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = {
      name: String(data.get("name")).trim(),
      category: notebookCategory,
      store: String(data.get("store")).trim(),
      price: Number(data.get("price")),
      originalPrice: Number(data.get("originalPrice")),
      link: String(data.get("link")).trim(),
    };

    setNotice("");
    if (!fields.name || !fields.store) {
      setError("Preencha o modelo do notebook e a loja.");
      return;
    }
    if (!/^https?:\/\//i.test(fields.link)) {
      setError("Informe um link que comece com https:// ou http://.");
      return;
    }
    if (fields.price > fields.originalPrice) {
      setError("O preço atual deve ser menor ou igual ao preço anterior.");
      return;
    }

    const updated = save(
      (current) => editing
        ? current.map((offer) => offer?.id === editing.id ? { ...offer, ...fields } : offer)
        : [{ ...fields, id: crypto.randomUUID(), active: true }, ...current],
      editing ? "Oferta atualizada." : "Oferta cadastrada.",
    );
    if (updated) {
      form.reset();
      setEditingId(undefined);
    }
  }

  return (
    <>
      <div className={styles.feedback}>
        <p role="status">{notice}</p>
        {error && <p role="alert">{error}</p>}
      </div>
      <div className={styles.workspace}>
        <form key={editing?.id ?? "new"} className={styles.panel} onSubmit={saveOffer}>
          <h2>{editing ? "Editar oferta" : "Cadastrar oferta"}</h2>
          <label>
            Modelo do notebook
            <input ref={productField} name="name" required defaultValue={editing?.name} />
          </label>
          <label>
            Loja
            <input name="store" required defaultValue={editing?.store} />
          </label>
          <div className={styles.priceFields}>
            <label>
              Preço atual (R$)
              <input name="price" type="number" min="0.01" step="0.01" inputMode="decimal" required defaultValue={editing?.price} />
            </label>
            <label>
              Preço anterior (R$)
              <input name="originalPrice" type="number" min="0.01" step="0.01" inputMode="decimal" required defaultValue={editing?.originalPrice} />
            </label>
          </div>
          <label>
            Link
            <input name="link" type="url" placeholder="https://…" required defaultValue={editing?.link} />
          </label>
          <div className={styles.actions}>
            <button className={styles.primary} type="submit">
              {editing ? "Salvar alterações" : "Cadastrar oferta"}
            </button>
            {editing && (
              <button type="button" onClick={() => { setEditingId(undefined); setError(""); }}>
                Cancelar
              </button>
            )}
          </div>
        </form>

        <section className={styles.panel} aria-labelledby="admin-offer-list">
          <h2 id="admin-offer-list">Ofertas cadastradas</h2>
          <ul className={styles.list} role="list">
            {entries.map((offer) => (
              <li key={offer.id}>
                <div className={styles.offerHeading}>
                  <h3>{offer.name}</h3>
                  <span className={offer.active ? styles.active : undefined}>
                    {offer.active ? "Ativa" : "Desativada"}
                  </span>
                </div>
                <p>{offer.category} · {offer.store}</p>
                <p><strong>{currency.format(offer.price)}</strong> <del>{currency.format(offer.originalPrice)}</del></p>
                <div className={styles.actions}>
                  <button type="button" aria-label={`Editar ${offer.name}`} onClick={() => {
                    setError("");
                    setNotice("");
                    if (editingId === offer.id) productField.current?.focus();
                    setEditingId(offer.id);
                  }}>
                    Editar
                  </button>
                  {offer.active && (
                    <button type="button" aria-label={`Desativar ${offer.name}`} onClick={() => {
                      save(
                        (current) => current.map((item) => item?.id === offer.id ? { ...item, active: false } : item),
                        "Oferta desativada.",
                      );
                    }}>
                      Desativar
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
