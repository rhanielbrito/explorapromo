"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { builderCategories, builderProducts, productsByCategory, type BuilderCategory, type BuilderProduct } from "../data/pc-builder";
import styles from "./pc-builder.module.css";

const STORAGE_KEY = "explorapromo:pc-builder:v1";
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const profiles = { estudo: { name: "Estudo", budget: 3000 }, trabalho: { name: "Trabalho", budget: 5000 }, gamer: { name: "Gamer", budget: 7500 }, gamerPro: { name: "Gamer Pro", budget: 12000 } } as const;
type ProfileId = keyof typeof profiles;
type Selection = Record<string, string[]>;
type SavedState = { profile: ProfileId; budget: number; targets: Record<string, number>; selections: Selection; owned: string[] };

const initialSelections: Selection = Object.fromEntries(builderCategories.map(({ id }) => [id, []]));
const initialTargets = Object.fromEntries(builderCategories.map(({ id, defaultTarget }) => [id, defaultTarget]));
const validProfile = (value: unknown): value is ProfileId => typeof value === "string" && value in profiles;

function loadState(): SavedState | null {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null") as Partial<SavedState> | null;
    if (!parsed || !validProfile(parsed.profile) || typeof parsed.budget !== "number" || !parsed.selections) return null;
    return { profile: parsed.profile, budget: parsed.budget, targets: { ...initialTargets, ...(parsed.targets ?? {}) }, selections: { ...initialSelections, ...parsed.selections }, owned: Array.isArray(parsed.owned) ? parsed.owned : [] };
  } catch { return null; }
}

export default function PcBuilder() {
  const [profile, setProfile] = useState<ProfileId>("estudo");
  const [budget, setBudget] = useState<number>(profiles.estudo.budget);
  const [targets, setTargets] = useState(initialTargets);
  const [selections, setSelections] = useState<Selection>(initialSelections);
  const [owned, setOwned] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => { const hydration = window.setTimeout(() => { const saved = loadState(); if (saved) { setProfile(saved.profile); setBudget(saved.budget); setTargets(saved.targets); setSelections(saved.selections); setOwned(saved.owned); } setHydrated(true); }, 0); return () => window.clearTimeout(hydration); }, []);
  useEffect(() => { if (!hydrated) return; try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, budget, targets, selections, owned } satisfies SavedState)); } catch { /* storage indisponível não impede a montagem */ } }, [hydrated, profile, budget, targets, selections, owned]);

  const selectedProducts = useMemo(() => Object.values(selections).flatMap((ids) => ids.map((id) => builderProducts.find((product) => product.id === id)).filter((product): product is BuilderProduct => Boolean(product))), [selections]);
  const total = selectedProducts.reduce((sum, product) => sum + product.price, 0);
  const toSpend = selectedProducts.filter((product) => !owned.includes(product.id)).reduce((sum, product) => sum + product.price, 0);
  const selectedCategoryCount = builderCategories.filter(({ id }) => selections[id]?.length).length;

  function chooseProfile(next: ProfileId) { setProfile(next); setBudget(profiles[next].budget); }
  function selectProduct(category: BuilderCategory, product: BuilderProduct) { setSelections((current) => ({ ...current, [category.id]: category.multi ? [...new Set([...current[category.id], product.id])] : [product.id] })); }
  function removeProduct(category: BuilderCategory, productId: string) { setSelections((current) => ({ ...current, [category.id]: current[category.id].filter((id) => id !== productId) })); setOwned((current) => current.filter((id) => id !== productId)); }
  function toggleOwned(productId: string) { setOwned((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]); }
  function reset() { setProfile("estudo"); setBudget(profiles.estudo.budget); setTargets(initialTargets); setSelections(initialSelections); setOwned([]); }

  return <div className={styles.page}>
    <div className={styles.intro}><p className={styles.eyebrow}>BUILD YOUR SETUP</p><h1>Meu PC</h1><p>Monte sua configuração por etapas, compare ofertas DEMO e acompanhe o orçamento em um só lugar.</p><p className={styles.demo}>Demonstração: produtos, preços e lojas são dados DEMO. PC Score e compatibilidade ainda não estão disponíveis.</p></div>
    <section className={styles.toolbar} aria-label="Resumo da montagem">
      <div className={styles.profiles} role="group" aria-label="Perfil da montagem">{(Object.entries(profiles) as [ProfileId, typeof profiles[ProfileId]][]).map(([id, item]) => <button className={styles.profile} key={id} type="button" aria-pressed={profile === id} onClick={() => chooseProfile(id)}>{item.name}</button>)}</div>
      <label className={styles.budget}>Orçamento total <input type="number" min="0" step="100" value={budget} onChange={(event) => setBudget(Math.max(0, Number(event.target.value) || 0))} aria-label="Orçamento total" /></label>
      <div className={styles.finance}><div className={styles.metric}><span>Total dos componentes</span><strong>{currency.format(total)}</strong></div><div className={styles.metric}><span>A gastar</span><strong className={toSpend <= budget ? styles.good : styles.over}>{currency.format(toSpend)}</strong></div><div className={styles.metric}><span>Saldo disponível</span><strong className={toSpend <= budget ? styles.good : styles.over}>{currency.format(budget - toSpend)}</strong></div><div className={styles.metric}><span>Montagem</span><strong>{selectedCategoryCount}/{builderCategories.length} categorias</strong></div></div>
      <div className={styles.progress} aria-label={`${selectedCategoryCount} de ${builderCategories.length} categorias selecionadas`}><span style={{ width: `${(selectedCategoryCount / builderCategories.length) * 100}%` }} /></div>
      <div className={styles.score}><span>PC Score</span><strong>Em breve · dados insuficientes</strong></div><button className={styles.reset} type="button" onClick={reset}>Reiniciar configuração</button>
    </section>
    <div className={styles.categories}>{builderCategories.map((category) => <BuilderCategoryRow key={category.id} category={category} selectedIds={selections[category.id] ?? []} target={targets[category.id]} owned={owned} onTarget={(value) => setTargets((current) => ({ ...current, [category.id]: value }))} onSelect={(product) => selectProduct(category, product)} onRemove={(id) => removeProduct(category, id)} onOwned={toggleOwned} />)}</div>
  </div>;
}

function BuilderCategoryRow({ category, selectedIds, target, owned, onTarget, onSelect, onRemove, onOwned }: { category: BuilderCategory; selectedIds: string[]; target: number; owned: string[]; onTarget: (value: number) => void; onSelect: (product: BuilderProduct) => void; onRemove: (id: string) => void; onOwned: (id: string) => void }) {
  const [search, setSearch] = useState(""); const [onlyWithin, setOnlyWithin] = useState(false); const carousel = useRef<HTMLDivElement>(null);
  const products = productsByCategory(category.id).filter((product) => (!search || `${product.name} ${product.specs}`.toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR"))) && (!onlyWithin || product.price <= target));
  return <section className={styles.category} aria-labelledby={`category-${category.id}`}><div className={styles.categoryHeader}><h2 id={`category-${category.id}`}><span aria-hidden="true">{category.icon}</span>{category.name}</h2><span className={styles.categoryMeta}>{selectedIds.length ? `${selectedIds.length} selecionado${selectedIds.length > 1 ? "s" : ""}` : "Nenhum selecionado"}</span></div><div className={styles.categoryControls}><label className={styles.field}>Preço-alvo<input className={styles.target} type="number" min="0" step="50" value={target} onChange={(event) => onTarget(Math.max(0, Number(event.target.value) || 0))} /></label><label className={styles.field}>Marca ou modelo<input className={styles.search} type="search" placeholder="Buscar no catálogo DEMO" value={search} onChange={(event) => setSearch(event.target.value)} /></label><button className={styles.within} type="button" aria-pressed={onlyWithin} onClick={() => setOnlyWithin((current) => !current)}>Só dentro da meta</button></div><div className={styles.carouselWrap}><button className={styles.navButton} type="button" aria-label={`Rolar ${category.name} para a esquerda`} onClick={() => carousel.current?.scrollBy({ left: -280, behavior: "smooth" })}>‹</button><div className={styles.carousel} ref={carousel} tabIndex={0}>{products.length ? products.map((product) => { const selected = selectedIds.includes(product.id); const isOwned = owned.includes(product.id); const over = product.price > target; return <article className={`${styles.product} ${selected ? styles.selected : ""}`} key={product.id}><Image src={product.imageUrl} width={640} height={420} unoptimized alt={product.imageAlt} /><div className={styles.productBody}><h3>{product.name}</h3><p className={styles.specs}>{product.specs}</p><p className={styles.store}>{product.store} · DEMO</p><div className={styles.priceRow}><span className={`${styles.price} ${over ? styles.over : ""}`}>{currency.format(product.price)}</span><span className={`${styles.targetStatus} ${over ? "" : styles.good}`}>{over ? "Acima da meta" : "Dentro da meta"}</span></div><label className={styles.owned}><input type="checkbox" checked={isOwned} onChange={() => onOwned(product.id)} disabled={!selected} />Já possuo</label>{selected ? <button className={`${styles.select} ${styles.remove}`} type="button" onClick={() => onRemove(product.id)}>Remover</button> : <button className={styles.select} type="button" onClick={() => onSelect(product)}>{category.multi ? "Adicionar componente" : "Selecionar"}</button>}</div></article>; }) : <p className={styles.empty}>Nenhum item DEMO corresponde a estes filtros.</p>}</div><button className={styles.navButton} type="button" aria-label={`Rolar ${category.name} para a direita`} onClick={() => carousel.current?.scrollBy({ left: 280, behavior: "smooth" })}>›</button></div></section>;
}
