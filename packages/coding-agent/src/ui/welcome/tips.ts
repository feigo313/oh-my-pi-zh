/**
 * Welcome tips: one line of `tips.txt` per tip, picked once per session.
 *
 * A tip may carry markers and placeholders:
 * - `[NO-TERN] ` (leading): a Tern pitch, left out while a TSP surface is live.
 * - ` [NEW]` (trailing): a fresh affordance, picked 4× as often and tagged.
 * - `{key:ctrl+r}`, `{keys:up,down}`, `{tap:left}`, `{action:<keybinding>}`:
 *   keys, formatted through the symbol preset.
 * - `[label](url)`: a link.
 */
import { formatKey, formatKeys, formatKeyTwice, type KeyStyle } from "@oh-my-pi/pi-tui/theme/keys";
import type { TspSpan, TspText } from "@oh-my-pi/pi-wire";
import tipsText from "./tips.txt" with { type: "text" };
import { t } from "../../i18n";

const NO_TERN = /^\[NO-TERN\]\s*/;
const NEW = /\s*\[NEW\]\s*$/;
/** Pick weight of a `[NEW]` tip; others weigh 1. */
const NEW_WEIGHT = 4;

const LINES: readonly string[] = tipsText
	.split("\n")
	.map(line => line.trim())
	.filter(line => line.length > 0);

/**
 * Fork seam (v18): tips carry translations in `zh-tips.json` under `tips.<slug>`.
 * The 19.2.x tips rewrite prints tips.txt verbatim and dropped that seam, so each
 * line is re-associated with its key by exact English text — upstream reordering
 * keeps working, rewording degrades that one tip to English instead of mislabeling.
 */
const TIP_I18N_KEYS: ReadonlyMap<string, string> = new Map([
	["Tired of typing \"keep going\"? Just send a '.'", "tips.tired_of_typing_keep_going"],
	[
		"Type `#` anywhere in your prompt for quick actions — copy the line or the whole prompt, undo, jump the cursor",
		"tips.quick_actions",
	],
	["Type `/` at the start of your prompt to browse every command", "tips.slash_commands"],
	[
		"Start your prompt with `!` to run it as bash — `!!` runs it without adding the output to context",
		"tips.bang_bash",
	],
	[
		"Start your prompt with `$ ` to run Python — `$$ ` runs it without adding the output to context",
		"tips.dollar_python",
	],
	["You can /btw to ask a side question", "tips.btw_side_question"],
	["Use /tan to fork the current conversation into a background agent", "tips.tan_background_agent"],
	[
		"With default keybindings, {key:ctrl+d} deletes the character under the cursor instead of quitting your draft — see /hotkeys for your exit key",
		"tips.ctrl_d_exit",
	],
	["Find out which model you emotionally abuse the most with `omp stats`", "tips.ompt_stats"],
	["Try task isolation to create CoW worktrees", "tips.task_isolation"],
	[
		"Need a cheap nested model call? Use `completion(x...)`. Have a big batch of tasks? Ask clanker to use it!",
		"tips.completion_nested",
	],
	["Spaghetti code? Try complaining with /omfg", "tips.spaghetti_code"],
	[
		"Did you know? Each kitty/tmux/cmux/zellij/wezterm split keeps its own session — `omp -c` resumes the right one",
		"tips.multi_session",
	],
	[
		"Drop the word `ultrathink` in your message for harder multi-step reasoning — watch it glow rainbow as you type",
		"tips.ultrathink",
	],
	[
		"Say `orchestrate` in your message to drive a multi-phase task with parallel subagents — watch it glow as you type",
		"tips.orchestrate",
	],
	[
		"Say `workflowz` in your message to drive the task with parallel subagents in eval — watch it glow as you type",
		"tips.workflowz",
	],
	[
		"Bulk data to classify or triage? Say `jevify` in your message — the eval kernel's `judge()` processes the batch and you read only what it flags — watch it glow as you type",
		"tips.jevify",
	],
	[
		"Log in to several accounts of the same provider — `/login` again — and omp load-balances across them automatically",
		"tips.multi_account",
	],
	[
		"Run `omp auth-broker serve` once and every machine pulls live tokens over the wire — refresh keys never leave the host; `omp auth-gateway` fronts it as a drop-in proxy any OpenAI-compatible client can hit",
		"tips.auth_broker",
	],
	[
		"Press {key:alt+p} (or /switch) to switch provider, and {key:ctrl+p} to cycle role models smol -> slow -> etc",
		"tips.switch_provider",
	],
	["Press {key:ctrl+r} to search your prompt history and reuse a past message", "tips.ctrl_r_history"],
	[
		"`/force read` pins the next turn to one specific tool when the model keeps reaching for the wrong one",
		"tips.force_read",
	],
	[
		"`/copy code` grabs the last code block to your clipboard — `/copy cmd` grabs the last shell/python command",
		"tips.copy_code",
	],
	[
		"`/shake` rips heavy tool results out of context to reclaim tokens without a full /compact — `/shake images` drops just images",
		"tips.shake",
	],
	[
		"Pair up live: `/collab` shares your session through an end-to-end encrypted relay link — a teammate runs `/join <link>` to watch tool calls stream and prompt the agent from their own omp",
		"tips.collab",
	],
	[
		"Press {tap:left} to drill into a running or finished agent and inspect its tool calls and transcript",
		"tips.inspect_transcript",
	],
	[
		"Hit a Codex rate limit? `/usage reset` spends a saved reset credit to immediately restore your quota",
		"tips.usage_reset",
	],
	[
		"No native tool_calling? Inference provider botches parsing them? `PI_DIALECT=glm|kimi|anthropic…` rolls it locally for them!",
		"tips.pi_dialect",
	],
	["Turn on `/advisor` to attach a second model that reviews every turn and quietly injects advice", "tips.advisor"],
	["Try starting your prompt with a ->, and writing a list (1. Do X, 2. Do Y)", "tips.prompt_arrow_list"],
	["Press {key:shift+tab} to cycle through reasoning effort levels", "tips.shift_tab_effort"],
	["omp can reconfigure and extend itself — ask any questions you have!", "tips.self_reconfigure"],
	[
		"Lint/type errors piling up? `omp cleanse` (or /cleanse right here) hunts project diagnostics and fixes them with parallel subagents — {key:escape} cancels",
		"tips.cleanse",
	],
] as readonly [string, string][]);

/** A picked tip through the translator; the `[NEW]` marker rides along for the renderer. */
export function translateTip(tip: string): string {
	if (tip === NERD_FONT_NAG) return t("nerdfont", tip);
	const body = tip.replace(NEW, "");
	const key = TIP_I18N_KEYS.get(body);
	if (!key) return tip;
	const translated = t(key, body);
	return NEW.test(tip) && !NEW.test(translated) ? `${translated} [NEW]` : translated;
}

/** The nag shown instead of a tip to one in ten sessions on the plain unicode preset. */
export const NERD_FONT_NAG = "Please use nerdfont 😭.";

/** Every tip with its markers resolved for the renderer: Tern pitches dropped under Tern, unmarked otherwise. */
export function tipPool(tern: boolean): string[] {
	return tern ? LINES.filter(line => !NO_TERN.test(line)) : LINES.map(line => line.replace(NO_TERN, ""));
}

/** A tip from `tips` for the uniform sample `roll` in [0, 1), `[NEW]` tips weighted up; "" when empty. */
export function pickTip(tips: readonly string[], roll: number): string {
	if (tips.length === 0) return "";
	const weights = tips.map(tip => (NEW.test(tip) ? NEW_WEIGHT : 1));
	let left = roll * weights.reduce((sum, weight) => sum + weight, 0);
	for (let i = 0; i < tips.length; i++) {
		left -= weights[i]!;
		if (left < 0) return tips[i]!;
	}
	return tips[tips.length - 1]!;
}

/** The session's tip: the nerd-font nag (unicode preset, `nagRoll` < 0.1) or a weighted pick by `tipRoll`. */
export function welcomeTip(options: {
	readonly nagRoll: number;
	readonly tipRoll: number;
	readonly preset: string;
	readonly tern: boolean;
}): string | undefined {
	if (options.preset === "unicode" && options.nagRoll < 0.1) return translateTip(NERD_FONT_NAG);
	// Tern pitches are dropped under Tern and unmarked otherwise.
	const tips = options.tern ? LINES.filter(line => !NO_TERN.test(line)) : LINES.map(line => line.replace(NO_TERN, ""));
	const weights = tips.map(tip => (NEW.test(tip) ? NEW_WEIGHT : 1));
	let left = options.tipRoll * weights.reduce((sum, weight) => sum + weight, 0);
	for (let i = 0; i < tips.length; i++) {
		left -= weights[i]!;
		if (left < 0) return translateTip(tips[i]!);
	}
	return translateTip(tips.at(-1) ?? "") || undefined;
}

/** Whether `tip` ends in the `[NEW]` marker. */
export function isNewTip(tip: string): boolean {
	return NEW.test(tip);
}

/** How tip keys read: the key style, and how `{action:…}` placeholders resolve. */
export interface TipKeyStyle extends KeyStyle {
	/** The key a keybinding action is bound to, already formatted; undefined keeps the placeholder. */
	readonly action?: (action: string) => string | undefined;
}

const MODIFIERS: readonly string[] = ["ctrl", "alt", "shift", "super"];

const PLACEHOLDER = /\{(key|keys|tap|action):([^}]+)\}/g;

function isKeyName(key: string): boolean {
	const parts = key.split("+");
	return parts.every((part, i) => part.length > 0 && (i === parts.length - 1 || MODIFIERS.includes(part)));
}

/** `tip` with its key placeholders formatted; malformed ones stay as written. */
function expandTipKeys(tip: string, style: TipKeyStyle): string {
	return tip.replace(PLACEHOLDER, (placeholder, kind: string, value: string) => {
		if (kind === "action") return style.action?.(value) ?? placeholder;
		const keys = value.split(",");
		if (!keys.every(isKeyName)) return placeholder;
		if (kind === "keys") return formatKeys(keys, style);
		return kind === "key" ? formatKey(keys[0]!, style) : formatKeyTwice(keys[0]!, style);
	});
}

const LINK = /\[([^\]]+)\]\(([^\s)]+)\)/g;

/**
 * The tip body (markers dropped, keys formatted) as text: plain when it has
 * no links, else spans with `link` spans carrying their `href`.
 */
export function tipText(tip: string, style: TipKeyStyle): TspText {
	const body = expandTipKeys(tip.replace(NEW, ""), style);
	const spans: TspSpan[] = [];
	let cursor = 0;
	for (const match of body.matchAll(LINK)) {
		if (match.index > cursor) spans.push({ t: body.slice(cursor, match.index) });
		spans.push({ t: match[1]!, s: "link", href: match[2]! });
		cursor = match.index + match[0].length;
	}
	if (spans.length === 0) return body;
	if (cursor < body.length) spans.push({ t: body.slice(cursor) });
	return spans;
}
