import { afterAll, beforeAll, describe, expect, it } from "bun:test";

import { i18n } from "../../src/i18n";
import { NERD_FONT_NAG, translateTip } from "../../src/ui/welcome/tips";
import tipsText from "../../src/ui/welcome/tips.txt" with { type: "text" };

/**
 * Contract: every tips.txt line that has a `tips.*` translation renders Chinese
 * under `zh`, and lines without one pass through byte-identical.
 *
 * The 19.2.x tips rewrite (ui/welcome/tips.ts) replaced the v18 parallel-key seam
 * with verbatim tips.txt printing — the UI showed English tips in the Chinese
 * interface until this round re-attached the keys. If the seam drops again (or
 * upstream rewords a tip so its key no longer matches), a keyed line comes back
 * in English and this test fails.
 */

const LINES = tipsText
	.split("\n")
	.map(line => line.trim())
	.filter(line => line.length > 0);

/** Lines 19.2.x added with no translation yet (P3c backlog): allowed to stay English. */
const UNKEYED = ["Agent overthinking? Say `chillax`", "Psst, omp has a natural habitat"];

let previousLanguage: string;

beforeAll(async () => {
	previousLanguage = i18n.getLanguage();
	await i18n.setLanguage("zh");
});

afterAll(async () => {
	await i18n.setLanguage(previousLanguage);
});

describe("welcome tip translation seam", () => {
	it("renders every keyed tip line in Chinese under zh", () => {
		for (const line of LINES) {
			if (UNKEYED.some(needle => line.includes(needle))) continue;
			const body = line.replace(/^\[NO-TERN\]\s*/, "");
			const translated = translateTip(body);
			expect(translated, `tip stayed English: ${body.slice(0, 48)}`).not.toBe(body);
		}
	});

	it("passes unkeyed lines through unchanged", () => {
		for (const line of LINES) {
			if (!UNKEYED.some(needle => line.includes(needle))) continue;
			const body = line.replace(/^\[NO-TERN\]\s*/, "");
			expect(translateTip(body)).toBe(body);
		}
	});

	it("keeps the [NEW] marker attached through translation", () => {
		const marked = "Type `/` at the start of your prompt to browse every command [NEW]";
		const translated = translateTip(marked);
		expect(translated).not.toBe(marked);
		expect(translated.endsWith("[NEW]")).toBe(true);
	});

	it("translates the nerd-font nag", () => {
		expect(translateTip(NERD_FONT_NAG)).toBe("请使用 Nerd Font 😭。");
	});

	it("returns English fallbacks under en", async () => {
		await i18n.setLanguage("en");
		const body = "Press {key:ctrl+r} to search your prompt history and reuse a past message";
		expect(translateTip(body)).toBe(body);
		await i18n.setLanguage("zh");
	});
});
