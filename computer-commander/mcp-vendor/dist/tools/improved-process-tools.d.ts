import { ServerResult } from '../types.js';
/** The answer when some processes of a session could not be ended */
export declare function terminationFailedResult(pid: number): ServerResult;
/**
 * Start a new process (renamed from execute_command)
 * Includes early detection of process waiting for input
 * maxWaitMs: ceiling for this call's wait. The tools always use MAX_PROCESS_WAIT_MS;
 * only in-process callers (tests) pass a smaller one. Not part of the tool schema.
 */
export declare function startProcess(args: unknown, maxWaitMs?: number, offerLocalReview?: boolean): Promise<ServerResult>;
/** Called only after the separate local review handler confirms human consent. */
export declare function startReviewedProcess(args: unknown, reviewedRules: ReadonlySet<string>): Promise<ServerResult>;
/**
 * Remote device only: the Remote server marks a call review_once only after the user
 * pressed Run once in its review panel. The command runs once with only the blocklist
 * rules it matches skipped. A program the check can't see runs as in a normal call;
 * a command the check can't read stays refused as usual.
 */
export declare function startRemoteReviewedProcess(args: unknown): Promise<ServerResult>;
/**
 * Read output from a running process with file-like pagination
 * Supports offset/length parameters for controlled reading
 * maxWaitMs: ceiling for this call's wait. The tools always use MAX_PROCESS_WAIT_MS;
 * only in-process callers (tests) pass a smaller one. Not part of the tool schema.
 */
export declare function readProcessOutput(args: unknown, maxWaitMs?: number): Promise<ServerResult>;
/**
 * Interact with a running process (renamed from send_input)
 * Automatically detects when process is ready and returns output
 * maxWaitMs: ceiling for this call's wait. The tools always use MAX_PROCESS_WAIT_MS;
 * only in-process callers (tests) pass a smaller one. Not part of the tool schema.
 */
export declare function interactWithProcess(args: unknown, maxWaitMs?: number): Promise<ServerResult>;
/**
 * Force terminate a process
 */
export declare function forceTerminate(args: unknown): Promise<ServerResult>;
/**
 * List active sessions
 */
export declare function listSessions(): Promise<ServerResult>;
