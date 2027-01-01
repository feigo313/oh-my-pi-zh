import { formatDuration, formatNumber } from "@oh-my-pi/pi-utils";
import { sanitizeStatusText } from "../chrome/shared";
import type { PromptCacheColdReason, PromptCacheReport, PromptCacheStatus, PromptCacheWarming } from "./host";

/** One `label: value` line of the prompt-cache details. */
export interface PromptCacheDetailRow {
	label: string;
	value: string;
	tone?: "warning";
}

export type PromptCacheTranslator = (key: string, fallback: string, params?: Record<string, unknown>) => string;

const identityPromptCacheTranslator: PromptCacheTranslator = (_key, fallback, params) =>
	fallback.replace(/\{(\w+)\}/g, (match, key: string) => (params?.[key] !== undefined ? String(params[key]) : match));

function sameDay(at: number, nowMs: number): boolean {
	return new Date(at).toDateString() === new Date(nowMs).toDateString();
}

/** `4:53 PM` on `nowMs`'s local day; `Oct 17, 5:12 PM` on any other, which a bare clock time would misdate. */
function when(at: number, nowMs: number): string {
	return sameDay(at, nowMs)
		? new Date(at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
		: new Date(at).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

/** ` (in 41 min)` / ` (3 h ago)` / ` (12 days ago)`. */
function relative(at: number, nowMs: number, translate: PromptCacheTranslator = identityPromptCacheTranslator): string {
	const minutes = Math.round(Math.abs(at - nowMs) / 60_000);
	if (minutes === 0)
		return at >= nowMs
			? translate("ui.promptCache.inUnderAMinute", " (in under a minute)")
			: translate("ui.promptCache.justNow", " (just now)");
	const span =
		minutes < 60
			? translate("ui.promptCache.spanMinutes", "{n} min", { n: minutes })
			: minutes < 48 * 60
				? translate("ui.promptCache.spanHours", "{n} h", { n: Math.round(minutes / 60) })
				: translate("ui.promptCache.spanDays", "{n} days", { n: Math.round(minutes / (24 * 60)) });
	return at >= nowMs
		? translate("ui.promptCache.inSpan", " (in {span})", { span })
		: translate("ui.promptCache.spanAgo", " ({span} ago)", { span });
}

/**
 * Why the next message re-sends the prefix, as one phrase. With `nowMs` an expiry says when; the hover card
 * omits it, since the terminal shows the card later without repainting it.
 */
function coldReasonText(
	reason: PromptCacheColdReason,
	nowMs?: number,
	translate: PromptCacheTranslator = identityPromptCacheTranslator,
): string {
	switch (reason.kind) {
		case "expired": {
			if (nowMs === undefined) return translate("ui.promptCache.reasonExpired", "expired");
			const time = when(reason.at, nowMs);
			const suffix = relative(reason.at, nowMs, translate);
			return sameDay(reason.at, nowMs)
				? translate("ui.promptCache.reasonExpiredAt", "expired at {time}{relative}", { time, relative: suffix })
				: translate("ui.promptCache.reasonExpiredOn", "expired {time}{relative}", { time, relative: suffix });
		}
		case "refresh-missed":
			return translate("ui.promptCache.reasonRefreshMissed", "omp's refresh found the entry gone");
		case "model":
			return translate("ui.promptCache.reasonModelChanged", "model changed: {from} → {to}", {
				from: sanitizeStatusText(reason.from),
				to: sanitizeStatusText(reason.to),
			});
		case "thinking":
			return translate("ui.promptCache.reasonThinkingChanged", "thinking level changed: {from} → {to}", {
				from: sanitizeStatusText(reason.from),
				to: sanitizeStatusText(reason.to),
			});
		case "tools":
			return translate("ui.promptCache.reasonToolsChanged", "tool set changed");
		case "system-prompt":
			return translate("ui.promptCache.reasonSystemPromptChanged", "system prompt changed");
		case "retention":
			return translate("ui.promptCache.reasonRetentionChanged", "cache retention setting changed");
		case "compaction":
			return translate("ui.promptCache.reasonCompacted", "context was compacted");
	}
}

function warmingText(
	warming: PromptCacheWarming,
	nowMs: number,
	translate: PromptCacheTranslator = identityPromptCacheTranslator,
): string {
	switch (warming.state) {
		case "scheduled": {
			const next =
				warming.nextWarmAt === undefined
					? translate("ui.promptCache.warmingScheduled", "refresh scheduled")
					: translate("ui.promptCache.warmingNextRefresh", "next refresh {when}", {
							when: when(warming.nextWarmAt, nowMs),
						});
			return warming.stopsAt === undefined
				? next
				: `${next}${translate("ui.promptCache.warmingGivesUpBy", ", gives up by {when}", {
						when: when(warming.stopsAt, nowMs),
					})}`;
		}
		case "refreshing":
			return translate("ui.promptCache.warmingRefreshing", "refreshing now");
		case "inactive": {
			const reason = warming.reason === undefined ? "" : sanitizeStatusText(warming.reason);
			return reason
				? translate("ui.promptCache.warmingOffReason", "off: {reason}", { reason })
				: translate("ui.promptCache.warmingOff", "off");
		}
	}
}

/**
 * What the next message re-sends uncached. A lapsed entry, a missed refresh, another
 * model or another tool set (the first cached block) leaves nothing to read. Any
 * other change keeps the cached blocks ahead of it (tools, then the system prompt),
 * whose share omp cannot see, so the whole prompt is only the most it re-sends.
 */
function resendText(
	status: PromptCacheStatus,
	translate: PromptCacheTranslator = identityPromptCacheTranslator,
): string {
	const tokens = `~${formatNumber(status.nextTokens)}`;
	switch (status.reason?.kind) {
		case "expired":
		case "refresh-missed":
		case "model":
		case "tools":
			return translate("ui.promptCache.resendsTokens", "re-sends {tokens}", { tokens });
		default:
			return translate("ui.promptCache.resendsUpToTokens", "re-sends up to {tokens}", { tokens });
	}
}

function cachedReads(status: PromptCacheStatus): number {
	return Math.min(status.cachedTokens, status.nextTokens);
}

/** `read ~300K of ~310K from cache`; a miss reads a plain `0`, which is exact. */
function reportText(
	{ cachedTokens, promptTokens }: PromptCacheReport,
	translate: PromptCacheTranslator = identityPromptCacheTranslator,
): string {
	const read = cachedTokens === 0 ? "0" : `~${formatNumber(cachedTokens)}`;
	return translate("ui.promptCache.readReport", "read {read} of ~{total} from cache", {
		read,
		total: formatNumber(promptTokens),
	});
}

/** The three states of the `cache` marker. */
export type PromptCacheLook = "cached" | "uncached" | "unverified";

/** Whether `status` is decided by a known invalidation or a tracked lifetime rather than the last reply's report. */
function knownState(status: PromptCacheStatus): boolean {
	return status.reason !== undefined || status.expiresAt !== undefined;
}

/** Show known invalidations and tracked expiry first; otherwise show the last reply's cache read, if reported. */
export function promptCacheLook(status: PromptCacheStatus): PromptCacheLook {
	if (knownState(status)) return status.state === "warm" ? "cached" : "uncached";
	if (!status.lastReply) return "unverified";
	return status.lastReply.cachedTokens > 0 ? "cached" : "uncached";
}

/** The hover card's cache state and next-message estimate, without relative times that could go stale. */
export function promptCacheBrief(
	status: PromptCacheStatus,
	nowMs: number,
	translate: PromptCacheTranslator = identityPromptCacheTranslator,
): readonly [string, string] {
	if (status.state === "cold" && knownState(status)) {
		const reason = status.reason ? coldReasonText(status.reason, undefined, translate) : undefined;
		return [
			reason === undefined
				? translate("ui.promptCache.notCached", "Not cached")
				: translate("ui.promptCache.notCachedWithReason", "Not cached — {reason}", { reason }),
			translate("ui.promptCache.nextMessageResend", "Next message {resend}", {
				resend: resendText(status, translate),
			}),
		];
	}
	// Without a tracked lifetime or a known invalidation only the next reply says what it read.
	if (status.expiresAt === undefined) {
		const head = status.lastReply
			? translate("ui.promptCache.lastReplyReport", "Last reply {report}", {
					report: reportText(status.lastReply, translate),
				})
			: translate("ui.promptCache.cacheUnverified", "Cache unverified — no cache count for the last reply");
		return [
			head,
			translate(
				"ui.promptCache.nextMessageSendsUnknown",
				"Next message sends ~{n}; cache reads unknown until it replies",
				{
					n: formatNumber(status.nextTokens),
				},
			),
		];
	}
	const cached = status.inferred
		? translate("ui.promptCache.likelyCached", "Likely cached")
		: translate("ui.promptCache.cached", "Cached");
	return [
		translate("ui.promptCache.cachedUntil", "{cached} until {when}", { cached, when: when(status.expiresAt, nowMs) }),
		translate("ui.promptCache.nextMessageReadsFromCache", "Next message reads ~{n} from cache", {
			n: formatNumber(cachedReads(status)),
		}),
	];
}

/** The `/session` rows, in display order; times say how long ago or ahead of `nowMs` they are. */
export function promptCacheDetails(
	status: PromptCacheStatus,
	nowMs: number,
	translate: PromptCacheTranslator = identityPromptCacheTranslator,
): PromptCacheDetailRow[] {
	const { expiresAt, ttlMs, lastReply } = status;
	const untracked = expiresAt === undefined;
	const tier: PromptCacheDetailRow = {
		label: translate("ui.promptCache.labelTier", "Tier"),
		value: ttlMs === undefined ? translate("ui.promptCache.untracked", "untracked") : formatDuration(ttlMs),
	};
	const warming: PromptCacheDetailRow[] = status.warming
		? [
				{
					label: translate("ui.promptCache.labelWarming", "Warming"),
					value: warmingText(status.warming, nowMs, translate),
				},
			]
		: [];
	// Without a tracked lifetime the last reply is the only evidence, so it is always listed.
	const lastReplyRows: PromptCacheDetailRow[] = lastReply
		? [
				{
					label: translate("ui.promptCache.labelLastReply", "Last reply"),
					value: reportText(lastReply, translate),
					...(untracked && lastReply.cachedTokens === 0 ? { tone: "warning" as const } : {}),
				},
			]
		: untracked
			? [
					{
						label: translate("ui.promptCache.labelLastReply", "Last reply"),
						value: translate("ui.promptCache.cacheCountUnavailable", "cache count unavailable"),
					},
				]
			: [];
	if (status.state === "cold" && knownState(status)) {
		return [
			{
				label: translate("ui.promptCache.labelState", "State"),
				value: translate("ui.promptCache.notCached", "Not cached"),
				tone: "warning",
			},
			...(status.reason
				? [
						{
							label: translate("ui.promptCache.labelWhyNotCached", "Why not cached"),
							value: coldReasonText(status.reason, nowMs, translate),
							tone: "warning" as const,
						},
					]
				: []),
			...lastReplyRows,
			tier,
			...warming,
			{
				label: translate("ui.promptCache.labelNextMessage", "Next message"),
				value: translate("ui.promptCache.resendUncached", "{resend} uncached", {
					resend: resendText(status, translate),
				}),
			},
		];
	}
	if (untracked) {
		const look = promptCacheLook(status);
		return [
			look === "uncached"
				? {
						label: translate("ui.promptCache.labelState", "State"),
						value: translate("ui.promptCache.notCachedOnLastReply", "Not cached on last reply"),
						tone: "warning",
					}
				: {
						label: translate("ui.promptCache.labelState", "State"),
						value:
							look === "cached"
								? translate("ui.promptCache.cachedOnLastReply", "Cached on last reply")
								: translate("ui.promptCache.unverified", "Unverified"),
					},
			...lastReplyRows,
			{
				label: translate("ui.promptCache.labelExpires", "Expires"),
				value: translate("ui.promptCache.expiresUnknown", "unknown; only replies show what the provider kept"),
			},
			tier,
			...warming,
			{
				label: translate("ui.promptCache.labelNextMessage", "Next message"),
				value: translate("ui.promptCache.sendsUnknown", "sends ~{n}; cache reads unknown until it replies", {
					n: formatNumber(status.nextTokens),
				}),
			},
		];
	}
	const reads = cachedReads(status);
	return [
		{
			label: translate("ui.promptCache.labelState", "State"),
			value: status.inferred
				? translate("ui.promptCache.likelyCached", "Likely cached")
				: translate("ui.promptCache.cached", "Cached"),
		},
		...lastReplyRows,
		{
			label: translate("ui.promptCache.labelExpires", "Expires"),
			value: `${when(expiresAt, nowMs)}${relative(expiresAt, nowMs, translate)}`,
		},
		tier,
		...warming,
		{
			label: translate("ui.promptCache.labelNextMessage", "Next message"),
			value: translate("ui.promptCache.readsFromCacheSendsNew", "reads ~{n} from cache, sends ~{m} new", {
				n: formatNumber(reads),
				m: formatNumber(status.nextTokens - reads),
			}),
		},
	];
}
