import type { Food } from "./site";

// Helpers for kn.ts and hi.ts. Translations only replace text: the numbers
// (prices, calories, formulas) and ids always come from the English lists,
// so changing a price in site.ts changes it in every language.

/**
 * Puts translated text onto an English list, item by item. Fails the build
 * if the lists differ in length, so a row added in English can't silently
 * show up untranslated or shift the others.
 */
export function byIndex<T extends object>(where: string, base: readonly T[], text: readonly Partial<T>[]): T[] {
  if (base.length !== text.length) {
    throw new Error(`${where}: ${text.length} translations for ${base.length} English items`);
  }
  return base.map((item, i) => ({ ...item, ...text[i] }));
}

/** Translated food names, by food id: [name, state]. Every food needs one. */
export function translateFoods(where: string, base: Food[], names: Record<string, [string, string]>): Food[] {
  const unknown = Object.keys(names).filter((id) => !base.some((f) => f.id === id));
  if (unknown.length) throw new Error(`${where}: no food with id ${unknown.join(", ")}`);
  return base.map((f) => {
    const t = names[f.id];
    if (!t) throw new Error(`${where}: no translation for the food "${f.id}"`);
    return { ...f, name: t[0], state: t[1] };
  });
}

/** The protein calculator's examples with the piece names ("egg", "eggs") translated. */
export function pieceNames<T extends { piece?: { singular: string; plural: string; grams: number } }>(
  examples: readonly T[],
  singular: string,
  plural: string,
): T[] {
  return examples.map((e) => (e.piece ? { ...e, piece: { ...e.piece, singular, plural } } : e));
}
