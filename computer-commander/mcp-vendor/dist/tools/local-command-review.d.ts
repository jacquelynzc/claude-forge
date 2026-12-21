import { z } from 'zod';
import { StartProcessArgsSchema } from './schemas.js';
import type { ServerResult } from '../types.js';
export declare const REVIEW_TOOL = "review_device_call";
export declare const PREPARE_TOOL = "prepare_reviewed_call";
export declare const APPROVE_TOOL = "approve_reviewed_call";
export declare const REVIEW_RESOURCE_URI = "ui://desktop-commander/local-command-review-v10";
export declare const REVIEW_META_KEY = "desktop-commander/call";
export declare const APPROVAL_META_KEY = "desktop-commander/approval";
declare const ReviewCommandArgsSchema: z.ZodObject<{
    command: z.ZodString;
    timeout_ms: z.ZodNumber;
    verbose_timing: z.ZodOptional<z.ZodBoolean>;
} & {
    shell: z.ZodString;
}, "strict", z.ZodTypeAny, {
    command: string;
    timeout_ms: number;
    shell: string;
    verbose_timing?: boolean | undefined;
}, {
    command: string;
    timeout_ms: number;
    shell: string;
    verbose_timing?: boolean | undefined;
}>;
export declare const ReviewArgsSchema: z.ZodObject<{
    arguments: z.ZodObject<{
        command: z.ZodString;
        timeout_ms: z.ZodNumber;
        verbose_timing: z.ZodOptional<z.ZodBoolean>;
    } & {
        shell: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        command: string;
        timeout_ms: number;
        shell: string;
        verbose_timing?: boolean | undefined;
    }, {
        command: string;
        timeout_ms: number;
        shell: string;
        verbose_timing?: boolean | undefined;
    }>;
}, "strict", z.ZodTypeAny, {
    arguments: {
        command: string;
        timeout_ms: number;
        shell: string;
        verbose_timing?: boolean | undefined;
    };
}, {
    arguments: {
        command: string;
        timeout_ms: number;
        shell: string;
        verbose_timing?: boolean | undefined;
    };
}>;
export declare const ApproveArgsSchema: z.ZodObject<{
    approval: z.ZodString;
}, "strict", z.ZodTypeAny, {
    approval: string;
}, {
    approval: string;
}>;
type Args = z.infer<typeof ReviewCommandArgsSchema>;
/** Called with the capabilities the client sends at initialize. */
export declare function noteClientCapabilities(capabilities: unknown): void;
export declare function localReviewEnabled(): boolean;
/**
 * Every blocklist rule the command matches. Undefined when it matches none, a check
 * fails, or it matches more than 8 rules. A program the check can't see (a variable,
 * eval, a script file) doesn't make it ineligible: a normal call runs those too.
 */
export declare function matchedBlockRules(command: string, shell: string): Promise<string[] | undefined>;
/** Original arguments for an eligible review; nothing is stored. */
export declare function prepareLocalReview(args: z.infer<typeof StartProcessArgsSchema>, shell: string): Promise<Args | undefined>;
/** Shows the panel. Grants nothing: running needs a code only the panel can get. */
export declare function reviewDeviceCall(input: unknown): Promise<ServerResult>;
/** Panel only: issues a one-time code for the command it shows, right when the user clicks Run. */
export declare function prepareReviewedCall(input: unknown): Promise<ServerResult>;
/** Panel only: runs the command the code was issued for, once. Arguments come from the code, never from the caller. */
export declare function approveReviewedCall(input: unknown, execute: (args: Args, rules: ReadonlySet<string>) => Promise<ServerResult>): Promise<ServerResult>;
export {};
