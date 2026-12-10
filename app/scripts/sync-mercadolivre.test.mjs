import test from "node:test";
import assert from "node:assert/strict";
import { selectMarketplacePrice, synchronize } from "./sync-mercadolivre.mjs";

const conditions = { context_restrictions: [], start_time: null, end_time: null };

test("selectMarketplacePrice ignores restricted prices and keeps a verified regular price", () => {
  const result = selectMarketplacePrice({ prices: [
    { type: "standard", amount: 4999.9, currency_id: "BRL", conditions },
    { type: "promotion", amount: 3999.9, regular_amount: 4999.9, currency_id: "BRL", conditions },
    { type: "promotion", amount: 2999.9, currency_id: "BRL", conditions: { context_restrictions: ["user_type_business"] } },
  ] });
  assert.deepEqual(result, { price: 3999.9, originalPrice: 4999.9 });
});

test("selectMarketplacePrice refuses prices without a general marketplace context", () => {
  assert.throws(() => selectMarketplacePrice({ prices: [
    { type: "promotion", amount: 100, currency_id: "BRL", conditions: { context_restrictions: ["user_type_business"] } },
  ] }), /Nenhum preço/);
});

test("synchronize validates the seven item IDs and does not claim payment-specific prices", async () => {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(url);
    const itemId = url.match(/MLB\d+/)?.[0];
    const body = url.endsWith("/prices")
      ? { id: itemId, prices: [{ type: "standard", amount: 2500, currency_id: "BRL", conditions }] }
      : { id: itemId, status: "active", available_quantity: 1 };
    return new Response(JSON.stringify(body), { status: 200 });
  };
  const result = await synchronize({ token: "test-token", fetchImpl, now: new Date("2026-12-09T12:00:00Z") });
  assert.equal(result.items.length, 7);
  assert.equal(calls.length, 14);
  assert.ok(result.items.every((item) => item.active && item.price === 2500 && item.originalPrice === 2500));
});

test("synchronize rejects an unauthorized response", async () => {
  await assert.rejects(synchronize({ token: "test-token", fetchImpl: async () => new Response("", { status: 403 }) }), /recusou o acesso/);
});
