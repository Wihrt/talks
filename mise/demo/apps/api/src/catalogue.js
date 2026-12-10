import { readFileSync } from "node:fs";

export function charger(chemin = process.env.CATALOGUE) {
  return JSON.parse(readFileSync(chemin, "utf8"));
}

export function enStock(produits) {
  return produits.filter((p) => p.stock > 0);
}
