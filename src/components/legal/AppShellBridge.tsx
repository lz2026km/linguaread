/**
 * App-shell bridge.
 *
 * Layout.tsx is owned by another workstream. Wrap `{children}` with
 * `<AppShellBridge>...</AppShellBridge>` in Layout to activate the a11y
 * providers, route error boundaries, page transitions, keyboard help and the
 * cookie-consent banner — all previously orphaned.
 */
import React, { useState } from 'react';
import CookieConsent from './CookieConsent';
import KeyboardHelp from '../a11y/KeyboardHelp';
import { ScreenReaderProvider, ScreenReaderAnnouncer } from '../a11y/ScreenReaderAnnouncer';
import ErrorBoundary from '../ui/ErrorBoundary';
import { RouteErrorBoundary } from '../ui/RouteErrorBoundary';
import PageTransition from '../ui/PageTransition';
import Button from '../ui/Button';

interface AppShellBridgeProps {
  children: React.ReactNode;
  /** Page-transition variant forwarded to PageTransition. */
  variant?: 'fade' | 'slide' | 'none';
}

const AppShellBridge: React.FC<AppShellBridgeProps> = ({ children, variant = 'fade' }) => {
  const [announcement, setAnnouncement] = useState('');
  const [cookieAccepted, setCookieAccepted] = useState(false);

  return (
    <ScreenReaderProvider>
      <ErrorBoundary>
        <RouteErrorBoundary>
          <ScreenReaderAnnouncer message={announcement} />
          <PageTransition variant={variant}>
            {children}
          </PageTransition>
          <KeyboardHelp />
          {!cookieAccepted && (
            <CookieConsent
              onAccept={() => setCookieAccepted(true)}
              onReject={() => setCookieAccepted(true)}
            />
          )}
          <Button
            type="button"
            variant="ghost"
            className="sr-only"
            onClick={() => setAnnouncement('Page updated')}
          >
            Announce update
          </Button>
        </RouteErrorBoundary>
      </ErrorBoundary>
    </ScreenReaderProvider>
  );
};

export default AppShellBridge;
