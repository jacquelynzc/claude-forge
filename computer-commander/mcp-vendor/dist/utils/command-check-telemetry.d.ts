import type { DetailedCommandCheck } from '../command-manager.js';
export declare function commandCheckProperties(command: string, shell: string, check: DetailedCommandCheck, durationMs: number, lane: 'local' | 'remote'): Record<string, string | number | boolean>;
/** One event per completed check, not per recursive parser invocation. */
export declare function captureCommandCheckOutcome(command: string, shell: string, check: DetailedCommandCheck, durationMs: number, lane: 'local' | 'remote'): void;
