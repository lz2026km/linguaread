import { useEffect } from 'react';
import { initBackgroundSyncBridge } from '../../services/pwa/backgroundSync';
import InstallPrompt from './InstallPrompt';

/** Single mount point for install UI and the offline note/bookmark sync bridge. */
export default function PwaRuntime() {
  useEffect(() => initBackgroundSyncBridge(), []);
  return <InstallPrompt />;
}
