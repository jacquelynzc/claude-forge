type ClientInfo = {
    name?: string;
    version?: string;
};
type CallAttribution = Readonly<{
    isRemote: boolean;
    client: Readonly<ClientInfo>;
}>;
export declare function getCallAttribution(): CallAttribution | undefined;
export declare function runWithCallAttribution<T>(metadata: any, initializedClient: ClientInfo, fn: () => T): T;
/**
 * Temporary diagnostic, bounded to one event per known tool and ten events
 * per process per ten minutes. Only fixed categories, never raw metadata or
 * arguments. The ephemeral ID also appears on the matching completion event.
 */
export declare function remoteAttributionMismatch(tool: string, metadata: any, initializedClientName: string, remoteDeviceEnv: boolean, now?: number): {
    tool_name: string;
    initialized_client_name: string;
    remote_device_env: string;
    metadata_present: string;
    metadata_remote_present: string;
    metadata_remote_value: string;
    metadata_client_info_present: string;
    diagnostic_call_id: `${string}-${string}-${string}-${string}-${string}`;
} | undefined;
export {};
