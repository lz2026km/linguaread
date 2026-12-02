/**
 * Sidebar prefetch bridge.
 *
 * DesktopSidebar / BottomNav are owned by another workstream. Render this
 * component beside the nav (or replace its plain <Link> items) to prefetch
 * route chunks on hover/visibility via PrefetchLink.
 */
import React from 'react';
import PrefetchLink from './PrefetchLink';
import { routes } from '../../routes/routesConfig';

const QUICK_ROUTES = routes.filter((route) => route.showInSidebar).slice(0, 12);

const SidebarPrefetchBridge: React.FC = () => (
  <nav data-testid="sidebar-prefetch-bridge" aria-label="Quick navigation" className="sr-only focus:not-sr-only">
    <ul className="space-y-1">
      {QUICK_ROUTES.map((route) => (
        <li key={route.path}>
          <PrefetchLink to={route.path} prefetchOn="hover" className="block px-2 py-1 text-sm">
            {route.labelZh || route.label}
          </PrefetchLink>
        </li>
      ))}
    </ul>
  </nav>
);

export default SidebarPrefetchBridge;
