import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const SECTIONS_DIR = path.resolve(__dirname, "../src/content/i18n/sections");

/** Every string leaf as "path.to.key", so both languages can be compared key by key. */
function leaves(value: unknown, prefix = ""): [string, unknown][] {
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) => leaves(child, `${prefix}${key}.`));
  }
  return [[prefix, value]];
}

describe("screen copy has English and Bahasa Malaysia", () => {
  const files = readdirSync(SECTIONS_DIR).filter((file) => file.endsWith(".ts"));

  it.each(files)("%s", async (file) => {
    const { copy } = await import(`../src/content/i18n/sections/${file.replace(/\.ts$/, "")}.ts`);
    const en = leaves(copy.en);
    const ms = leaves(copy.ms);

    expect(ms.map(([key]) => key).sort()).toEqual(en.map(([key]) => key).sort());
    for (const [key, text] of [...en, ...ms]) {
      if (typeof text === "string") expect(text.trim(), key).not.toBe("");
    }
  });
});
