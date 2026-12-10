import { test } from "node:test";
import assert from "node:assert/strict";
import { charger, enStock } from "../src/catalogue.js";

test("le catalogue se charge depuis $CATALOGUE", () => {
  assert.equal(charger().length, 4);
});

test("seuls les produits en stock sont exposés", () => {
  assert.deepEqual(
    enStock(charger()).map((p) => p.id),
    [1, 2, 4],
  );
});
