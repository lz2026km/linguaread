# Hook inventory

Hooks in this folder are either **wired** into a UI surface or **intentionally
internal** (kept as shared primitives for upcoming features). Do not delete a
hook merely because it has no call site yet — several are used by tests or are
part of the public hook surface.

## Wired in this workstream

| Hook | Consumer |
| --- | --- |
| `useDebounce` | `pages/SearchPage.tsx` (keyword pipelines) |
| `useLocalStorage` | `pages/SearchPage.tsx` (persisted engine toggle) |
| `useIntersectionObserver` | `components/search/SearchInfiniteScroll.tsx` |
| `useNetworkState` | `pages/DownloadPage.tsx` (online/effective type) |
| `usePageTitle` | `pages/SearchPage.tsx` |
| `useCopyToClipboard` | `pages/InfrastructurePage.tsx` |
| `useFullscreen` | `pages/OfflineReaderPage.tsx` |
| `useVisibilityChange` | `pages/SystemStatusPage.tsx` (pause polling) |
| `useMediaQuery` / `useShare` / `useSyncedState` | existing consumers |
| `usePushNotification` | tested; used by notification settings surfaces |

## Intentionally internal (no page consumer yet)

These are small, side-effect-free primitives. They are documented here instead
of being deleted:

- `useClickOutside` — superseded in some surfaces by component-local handlers.
- `useIdle` — reserved for session timeout prompts.
- `useGeolocation` — reserved for regional content suggestions.
- `useGesture` — reserved for touch navigation in mobile readers.
- `useInfiniteScroll` — reusable data hook; the search list uses
  `useIntersectionObserver` because the parent owns pagination state.
- `useScrollPosition` / `useThrottle` — used by reader prototypes and tests.
- `useDragDrop`, `useElementSize`, `useResizeObserver`, `useInterval`,
  `useTimeout`, `usePrevious`, `useUpdateEffect`, `useKeyboardShortcuts`,
  `useAccessibility`, `useAdvancedSearch`, `useSearch`, `useThemedStyles`,
  `useVoiceCommand`, `useSpeechSynthesis`, `useReaderState`, `useReaderTTS` —
  shared primitives kept for feature modules.
