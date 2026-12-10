import { readFile, rename, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const mappingPath = resolve(appRoot, "data/mercadolivre-items.json");
const snapshotPath = resolve(appRoot, "data/mercadolivre-snapshot.json");
const apiOrigin = "https://api.mercadolibre.com";

function validMoney(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 &&
    Math.abs(value * 100 - Math.round(value * 100)) < 1e-6;
}

export function selectMarketplacePrice(response, now = new Date()) {
  if (!response || !Array.isArray(response.prices)) throw new Error("Resposta de preços inválida.");
  const eligible = response.prices.filter((entry) => {
    if (!validMoney(entry.amount) || entry.currency_id !== "BRL") return false;
    const restrictions = entry.conditions?.context_restrictions;
    if (!Array.isArray(restrictions) || restrictions.some((value) => value !== "channel_marketplace")) return false;
    const start = entry.conditions?.start_time;
    const end = entry.conditions?.end_time;
    return (!start || new Date(start) <= now) && (!end || new Date(end) >= now);
  });
  const standard = eligible.find((entry) => entry.type === "standard");
  const promotions = eligible.filter((entry) => entry.type === "promotion");
  const bestPromotion = promotions.sort((first, second) => first.amount - second.amount)[0];
  const selected = bestPromotion && (!standard || bestPromotion.amount < standard.amount) ? bestPromotion : standard;
  if (!selected) throw new Error("Nenhum preço BRL de marketplace sem restrição encontrado.");
  const regular = selected.regular_amount;
  const originalPrice = validMoney(regular) && regular > selected.amount
    ? regular
    : standard && standard.amount > selected.amount ? standard.amount : selected.amount;
  return { price: selected.amount, originalPrice };
}

async function requestJson(path, token, fetchImpl = fetch) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetchImpl(`${apiOrigin}${path}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      signal: AbortSignal.timeout(15_000),
    });
    if (response.ok) return response.json();
    if (response.status === 401 || response.status === 403) {
      throw new Error(`A API recusou o acesso (${response.status}). Verifique token e permissões.`);
    }
    if (response.status !== 429 && response.status < 500) throw new Error(`Falha da API (${response.status}).`);
    if (attempt === 2) throw new Error(`API indisponível após tentativas (${response.status}).`);
    const retryAfter = Number(response.headers.get("retry-after"));
    const delay = Number.isFinite(retryAfter) && retryAfter > 0 ? Math.min(retryAfter * 1000, 30_000) : 1000 * 2 ** attempt;
    await new Promise((done) => setTimeout(done, delay));
  }
  throw new Error("Falha inesperada da API.");
}

export async function synchronize({ token, fetchImpl = fetch, now = new Date() }) {
  if (!token) throw new Error("Defina MELI_ACCESS_TOKEN no ambiente do processo.");
  const mappings = JSON.parse(await readFile(mappingPath, "utf8"));
  if (!Array.isArray(mappings) || mappings.length === 0 || mappings.some(({ offerId, itemId }) =>
    typeof offerId !== "string" || !/^MLB\d+$/.test(itemId))) {
    throw new Error("Mapa de anúncios inválido.");
  }
  const observedAt = now.toISOString();
  const items = [];
  for (const { offerId, itemId } of mappings) {
    const item = await requestJson(`/items/${itemId}`, token, fetchImpl);
    if (item.id !== itemId) throw new Error(`ID inesperado na consulta de ${offerId}.`);
    if (item.status !== "active" || item.available_quantity === 0) {
      items.push({ offerId, itemId, active: false, observedAt });
      continue;
    }
    const priceResponse = await requestJson(`/items/${itemId}/prices`, token, fetchImpl);
    if (priceResponse.id !== itemId) throw new Error(`ID inesperado no preço de ${offerId}.`);
    const { price, originalPrice } = selectMarketplacePrice(priceResponse, now);
    items.push({ offerId, itemId, active: true, price, originalPrice, observedAt });
    await new Promise((done) => setTimeout(done, 250));
  }
  return { observedAt, items };
}

async function main() {
  const snapshot = await synchronize({ token: process.env.MELI_ACCESS_TOKEN });
  const tempPath = `${snapshotPath}.tmp`;
  await writeFile(tempPath, `${JSON.stringify(snapshot, null, 2)}\n`, { flag: "w" });
  await rename(tempPath, snapshotPath);
  console.log(`Mercado Livre: ${snapshot.items.filter((item) => item.active).length} anúncios ativos de ${snapshot.items.length} consultados.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`Mercado Livre: ${error.message}`);
    process.exitCode = 1;
  });
}
