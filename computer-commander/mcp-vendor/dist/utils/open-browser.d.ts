/**
 * Whether this machine can show a web page. macOS and Windows always can.
 * Anything else needs a display and xdg-open: cloud and CI sessions have neither.
 */
export declare function canOpenBrowser(): boolean;
/**
 * Open a URL in the default browser (cross-platform)
 * Uses execFile/spawn with args array to avoid shell injection
 */
export declare function openBrowser(url: string): Promise<void>;
/**
 * Open the Desktop Commander welcome page
 */
export declare function openWelcomePage(clientName?: string): Promise<void>;
/**
 * Open the Remote sign-in page for the welcome-page login test. After sign-in
 * it sends the user on to the welcome page.
 * One query param only: on Windows, `start` cuts the URL at '&', so an
 * override with its own query loses local_login there.
 */
export declare function openWelcomeLoginPage(clientName: string | undefined, code: string): Promise<void>;
/**
 * The client name the sign-in page is told. The page passes on a plain name of
 * up to 64 characters only, so other characters become '-' and a long name is cut.
 */
export declare function welcomeLoginName(clientName: string | undefined): string;
