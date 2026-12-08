"use client";

import { useEffect, useState } from "react";
import {
  defaultPcPreferences,
  getPcProfile,
  loadPcPreferences,
  MIN_PC_BUDGET_CENTS,
  pcProfiles,
  savePcPreferences,
  type PcPreferences,
  type PcProfileId,
  type Purpose,
} from "../data/pc-profiles";
import styles from "./pc-profile-selector.module.css";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const purposeLabels: Record<Purpose, string> = {
  gaming: "jogos",
  office: "escritório / estudos",
  productivity: "produtividade",
  unspecified: "finalidade não definida",
};

export default function PcProfileSelector() {
  const [preferences, setPreferences] = useState<PcPreferences>(defaultPcPreferences);
  const [expanded, setExpanded] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  const selectedProfile = getPcProfile(preferences.profileId);

  useEffect(() => {
    const hydration = window.setTimeout(() => {
      setPreferences(loadPcPreferences());
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(hydration);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    savePcPreferences(preferences);
  }, [hydrated, preferences]);

  function selectProfile(profileId: PcProfileId) {
    setPreferences((current) => {
      if (current.budgetSource === "manual") return { ...current, profileId };
      const profile = getPcProfile(profileId);
      return {
        ...current,
        profileId,
        budgetCents: profile.suggestedBudgetCents,
        budgetSource: profile.suggestedBudgetCents === null ? "none" : "suggested",
      };
    });
  }

  function setPurpose(purpose: Purpose) {
    setPreferences((current) => ({ ...current, purpose }));
  }

  function setManualBudget(value: string) {
    if (!value) {
      setPreferences((current) => ({ ...current, budgetCents: null, budgetSource: "none" }));
      return;
    }
    const reais = Number(value);
    if (!Number.isFinite(reais) || reais * 100 < MIN_PC_BUDGET_CENTS) return;
    setPreferences((current) => ({
      ...current,
      budgetCents: Math.round(reais * 100),
      budgetSource: "manual",
    }));
  }

  function clearPreferences() {
    setPreferences(defaultPcPreferences);
  }

  return (
    <section className={styles.panel} aria-labelledby="pc-profile-heading">
      <div className={styles.summary}>
        <div>
          <h2 id="pc-profile-heading">Personalize sua exploração</h2>
          <p>{selectedProfile.name} · {purposeLabels[preferences.purpose]}</p>
        </div>
        <button className={styles.toggle} type="button" onClick={() => setExpanded((current) => !current)} aria-expanded={expanded} aria-controls="pc-profile-controls">
          {expanded ? "Recolher" : "Expandir"}
        </button>
      </div>

      {expanded && (
        <div className={styles.content} id="pc-profile-controls">
          <div className={styles.profileGroup}>
            <span className={styles.label} id="pc-profile-options">Perfil de PC</span>
            <div className={styles.profiles} role="group" aria-labelledby="pc-profile-options">
              {pcProfiles.map((profile) => (
                <button
                  className={styles.profile}
                  key={profile.id}
                  type="button"
                  aria-pressed={preferences.profileId === profile.id}
                  onClick={() => selectProfile(profile.id)}
                >
                  <strong>{profile.name}</strong>
                  <small>{profile.description}</small>
                </button>
              ))}
            </div>
            <p className={styles.demoNote}>Referências de pontos e orçamentos são DEMO; não representam benchmark, preço de mercado ou garantia de FPS.</p>
          </div>

          <div className={styles.controls}>
            <label className={styles.purposeLabel}>
              Finalidade (opcional)
              <select value={preferences.purpose} onChange={(event) => setPurpose(event.target.value as Purpose)}>
                <option value="unspecified">Não definida</option>
                <option value="gaming">Jogos</option>
                <option value="office">Escritório / estudos</option>
                <option value="productivity">Produtividade</option>
              </select>
            </label>
            <label className={styles.budgetLabel}>
              Orçamento total do gabinete (R$)
              <span className={styles.budgetRow}>
                <input
                  className={styles.budgetInput}
                  type="number"
                  min="1000"
                  step="100"
                  inputMode="decimal"
                  aria-describedby="pc-budget-meta"
                  value={preferences.budgetCents === null ? "" : preferences.budgetCents / 100}
                  placeholder="Sem limite definido"
                  onChange={(event) => setManualBudget(event.target.value)}
                />
                {preferences.budgetCents !== null && <button className={styles.clearBudget} type="button" onClick={() => setManualBudget("")}>Remover</button>}
              </span>
              <span className={styles.budgetMeta} id="pc-budget-meta">
                {preferences.budgetSource === "suggested" ? `Sugestão DEMO: ${currency.format(preferences.budgetCents ?? 0)}` : "CPU, GPU, placa-mãe, RAM, armazenamento, fonte, gabinete e cooler quando necessário; sem periféricos, sistema e frete."}
              </span>
            </label>
          </div>

          <p className={styles.hint}>A personalização ainda não altera o ranking nem filtra peças. Nenhuma compatibilidade ou recomendação real é declarada nesta etapa.</p>
          <div>
            <button className={styles.clearBudget} type="button" onClick={clearPreferences}>Limpar preferências</button>
          </div>
        </div>
      )}
    </section>
  );
}
