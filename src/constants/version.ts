/**
 * Single source of truth for the application version.
 *
 * The value is injected at build time from `package.json` by `vite.config.ts`
 * (`__APP_VERSION__` / `import.meta.env.VITE_APP_VERSION`). The fallback keeps
 * tests and non-Vite tooling working without the define step.
 */
declare const __APP_VERSION__: string | undefined;

function readInjectedVersion(): string | undefined {
  if (typeof __APP_VERSION__ === 'string' && __APP_VERSION__.trim()) {
    return __APP_VERSION__.trim();
  }
  try {
    const envVersion = import.meta.env?.VITE_APP_VERSION;
    if (typeof envVersion === 'string' && envVersion.trim()) {
      return envVersion.trim();
    }
  } catch {
    // `import.meta.env` is absent outside Vite.
  }
  return undefined;
}

export const APP_VERSION = readInjectedVersion() ?? '7.1.37';

export default APP_VERSION;
