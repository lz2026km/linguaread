/**
 * Single source of truth for the application version.
 *
 * Keep this in sync with `package.json` and `VERSION.md`. UI chrome (settings,
 * runtime telemetry, diagnostics) must read from here instead of hardcoding a
 * version string that silently drifts.
 */
export const APP_VERSION = '7.1.26';

export default APP_VERSION;
