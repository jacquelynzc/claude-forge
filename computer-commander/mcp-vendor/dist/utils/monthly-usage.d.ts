/**
 * Counts local tool calls per calendar month (UTC), per MCP client, so a
 * monthly free allowance can be applied to local use later. Counting only:
 * nothing here changes what a tool call does.
 *
 * Counts are raw calls per client. Weights per client (e.g. a Claude call
 * worth more than a ChatGPT one) are applied where the allowance is checked,
 * so a weight change never needs the stored counts rewritten.
 *
 * Calls that came through Remote are not counted here: Remote counts them on
 * its server.
 */
export interface MonthlyUsage {
    /** UTC month the counts belong to, 'YYYY-MM' */
    month: string;
    /** Tool calls this month per MCP client name */
    calls: Record<string, number>;
    /** UTC day 'YYYY-MM-DD' the last daily snapshot was sent for */
    reportedDay?: string;
}
export declare function utcMonth(now: Date): string;
export declare function utcDay(now: Date): string;
export declare function isCountedTool(toolName: string): boolean;
export declare function totalCalls(usage: MonthlyUsage): number;
/**
 * The next stored value after one counted call. Pure: config-manager replays
 * it against the latest file under its cross-process lock, so it must only
 * depend on its input.
 */
export declare function addCall(stored: unknown, clientName: string | undefined, now: Date): MonthlyUsage;
/**
 * The counts to report once a day: the counts as they stood before the first
 * counted call of a new UTC day. On the first call of a month that is the
 * previous month's final count. Nothing is due when the last report is from
 * today or later (a late call from before midnight sees the new day's counts).
 */
export declare function snapshotDue(before: MonthlyUsage | undefined, now: Date): MonthlyUsage | null;
/**
 * One feature flag for the whole local usage gate, with the modes of Remote's
 * usage gate: off, shadow (count only), warn, enforce. Counting runs in every
 * mode but off. A missing flag is off; any other value is off and logged.
 */
export type UsageGateMode = 'off' | 'shadow' | 'warn' | 'enforce';
export declare function usageGateMode(): UsageGateMode;
/**
 * Counts one local tool call. Call once per call that returned a result,
 * including tool-level errors (the tool did its work); calls that threw are
 * not counted. Never rejects: a failure is logged and the tool call goes on.
 * Two Desktop Commander processes can each send the same day's snapshot.
 */
export declare function countLocalToolCall(toolName: string, clientName: string | undefined): Promise<void>;
/** This month's counts; a stored value from an earlier month reads as empty */
export declare function getMonthlyUsage(now?: Date): Promise<MonthlyUsage>;
