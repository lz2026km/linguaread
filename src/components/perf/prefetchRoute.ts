const prefetchedRoutes = new Set<string>();

export async function prefetchRoute(to: string): Promise<void> {
  if (prefetchedRoutes.has(to)) return;
  prefetchedRoutes.add(to);

  const routeConfig = await import(
    `../../pages${to === '/' ? '/HomePage' : to.split('/').filter(Boolean).map((s) => s.charAt(0).toUpperCase() + s.slice(1) + 'Page').join('/')}`
  ).catch(() => null);
  if (routeConfig?.default) {
    void routeConfig.default;
  }
}
