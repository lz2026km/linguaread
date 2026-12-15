/**
 * Header extras bridge.
 *
 * Header.tsx owns the single, consistent search entry point (the modal button).
 * This bridge used to render a second inline search input plus its own
 * suggestions popover, which duplicated search in the header. The inline input
 * has been removed so there is exactly one search affordance; only the user
 * menu remains here.
 *
 * `HeaderSearchSuggestions` is intentionally no longer mounted from the header.
 * It is still used by the standalone search surfaces (e.g. the search page),
 * and the underlying realtime suggestion service remains available.
 */
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import UserMenu from './UserMenu';

const HeaderExtrasBridge: React.FC = () => {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div data-testid="header-extras-bridge" className="relative flex items-center gap-2">
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={t('miscUi.userMenu', 'User menu')}
        aria-expanded={menuOpen}
        className="rounded-full p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        <span aria-hidden="true">👤</span>
      </button>
      <UserMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
};

export default HeaderExtrasBridge;
