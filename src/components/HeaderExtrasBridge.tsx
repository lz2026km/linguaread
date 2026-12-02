/**
 * Header extras bridge.
 *
 * Header.tsx is owned by another workstream. Render this component in the
 * header to activate the previously orphaned search suggestions and user menu.
 */
import React, { useState } from 'react';
import HeaderSearchSuggestions from './HeaderSearchSuggestions';
import UserMenu from './UserMenu';

const HeaderExtrasBridge: React.FC = () => {
  const [query, setQuery] = useState('');
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div data-testid="header-extras-bridge" className="relative flex items-center gap-2">
      <input
        type="search"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setSuggestionsOpen(true); }}
        onFocus={() => setSuggestionsOpen(true)}
        placeholder="Search"
        aria-label="Search"
        className="w-36 rounded-control border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-2 py-1 text-sm"
      />
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="User menu"
        aria-expanded={menuOpen}
        className="rounded-full p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        <span aria-hidden="true">👤</span>
      </button>
      <HeaderSearchSuggestions
        query={query}
        visible={suggestionsOpen}
        onSelect={(value) => { setQuery(value); setSuggestionsOpen(false); }}
        onClose={() => setSuggestionsOpen(false)}
      />
      <UserMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
};

export default HeaderExtrasBridge;
