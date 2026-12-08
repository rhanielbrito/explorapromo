export type PcProfileId =
  | "all"
  | "essential"
  | "entry"
  | "intermediate"
  | "advanced"
  | "enthusiast";

export type Purpose = "gaming" | "office" | "productivity" | "unspecified";
export type BudgetSource = "manual" | "suggested" | "none";

export type PcPreferences = {
  version: 1;
  profileId: PcProfileId;
  purpose: Purpose;
  budgetCents: number | null;
  budgetSource: BudgetSource;
};

export const PC_PREFERENCES_STORAGE_KEY = "explorapromo:pc-preferences:v1";
export const MIN_PC_BUDGET_CENTS = 100000;

export const pcProfiles: ReadonlyArray<{
  id: PcProfileId;
  name: string;
  description: string;
  demoPoints: number | null;
  suggestedBudgetCents: number | null;
}> = [
  { id: "all", name: "Todos", description: "Navegação livre", demoPoints: null, suggestedBudgetCents: null },
  { id: "essential", name: "Essencial", description: "Escritório e estudos", demoPoints: 1500, suggestedBudgetCents: 180000 },
  { id: "entry", name: "Entrada", description: "Jogos leves", demoPoints: 3500, suggestedBudgetCents: 250000 },
  { id: "intermediate", name: "Intermediário", description: "Jogos em Full HD", demoPoints: 5500, suggestedBudgetCents: 400000 },
  { id: "advanced", name: "Avançado", description: "Jogos em Quad HD", demoPoints: 7500, suggestedBudgetCents: 650000 },
  { id: "enthusiast", name: "Entusiasta", description: "Jogos em alta resolução", demoPoints: 9500, suggestedBudgetCents: 1000000 },
];

export const defaultPcPreferences: PcPreferences = {
  version: 1,
  profileId: "all",
  purpose: "unspecified",
  budgetCents: null,
  budgetSource: "none",
};

export function getPcProfile(profileId: PcProfileId) {
  return pcProfiles.find((profile) => profile.id === profileId) ?? pcProfiles[0];
}

function isProfileId(value: unknown): value is PcProfileId {
  return pcProfiles.some((profile) => profile.id === value);
}

function isPurpose(value: unknown): value is Purpose {
  return value === "gaming" || value === "office" || value === "productivity" || value === "unspecified";
}

function isBudgetSource(value: unknown): value is BudgetSource {
  return value === "manual" || value === "suggested" || value === "none";
}

export function parsePcPreferences(value: unknown): PcPreferences | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Partial<PcPreferences>;
  const validBudget = candidate.budgetCents === null ||
    (typeof candidate.budgetCents === "number" && Number.isSafeInteger(candidate.budgetCents) && candidate.budgetCents >= MIN_PC_BUDGET_CENTS);

  if (candidate.version !== 1 || !isProfileId(candidate.profileId) || !isPurpose(candidate.purpose) ||
      !isBudgetSource(candidate.budgetSource) || !validBudget) return null;

  if (candidate.budgetSource === "none" && candidate.budgetCents !== null) return null;
  if (candidate.budgetSource !== "none" && candidate.budgetCents === null) return null;

  return {
    version: 1,
    profileId: candidate.profileId as PcProfileId,
    purpose: candidate.purpose as Purpose,
    budgetCents: candidate.budgetCents as number | null,
    budgetSource: candidate.budgetSource as BudgetSource,
  };
}

export function loadPcPreferences(): PcPreferences {
  try {
    const stored = window.localStorage.getItem(PC_PREFERENCES_STORAGE_KEY);
    if (!stored) return defaultPcPreferences;
    return parsePcPreferences(JSON.parse(stored)) ?? defaultPcPreferences;
  } catch {
    return defaultPcPreferences;
  }
}

export function savePcPreferences(preferences: PcPreferences): boolean {
  try {
    window.localStorage.setItem(PC_PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
    return true;
  } catch {
    return false;
  }
}
