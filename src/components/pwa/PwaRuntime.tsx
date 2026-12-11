import { useEffect } from 'react';
import { initBackgroundSyncBridge } from '../../services/pwa/backgroundSync';
import InstallPrompt from './InstallPrompt';
import NetworkStatusPill from './NetworkStatusPill';

/** Single mount point for install UI, network-state notes and the offline note/bookmark sync bridge. */
export default function PwaRuntime() {
  useEffect(() => initBackgroundSyncBridge(), []);
  return (
    <>
      <NetworkStatusPill />
      <InstallPrompt />
    </>
  );
}
