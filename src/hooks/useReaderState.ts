import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type Dispatch,
  type SetStateAction,
} from 'react';
import {
  DEFAULT_TYPOGRAPHY,
  loadPinnedTools,
  loadTranslationFontSize,
  loadTranslationLayout,
  loadTypography,
  savePinnedTools,
  saveTypography,
  type ReaderTypography,
} from '../components/reader/readerSettings';

/** Every overlay the reader page can show. */
export type ReaderPanelKey =
  | 'readerSettings'
  | 'backgroundMenu'
  | 'toc'
  | 'translationPanel'
  | 'immersive'
  | 'readingStats'
  | 'paragraphNav'
  | 'readAlong'
  | 'toolsDrawer'
  | 'sessionSummary'
  | 'moreTools'
  | 'lookupHistory'
  | 'shareCard'
  | 'bookmarkManager'
  | 'notesList'
  | 'bilingual'
  | 'noteToolbar';

export type MessageKind = 'reader' | 'action' | 'notesExport';

export interface ReaderUiState {
  panels: Record<ReaderPanelKey, boolean>;
  typography: ReaderTypography;
  translationLayout: 'side-by-side' | 'stacked';
  translationFontSize: number;
  bilingualMode: 'side-by-side' | 'stacked';
  bilingualAligned: boolean;
  progress: number;
  activeParagraph: number;
  visitedParagraphs: number[];
  pinnedTools: string[];
  offlineCached: boolean;
  readingStartedAt: number;
  messages: Record<MessageKind, string>;
}

export type ReaderUiAction =
  | { type: 'panel'; key: ReaderPanelKey; value: SetStateAction<boolean> }
  | { type: 'closePanels'; keys?: ReaderPanelKey[] }
  | { type: 'typography'; value: Partial<ReaderTypography> }
  | { type: 'translationLayout'; value: 'side-by-side' | 'stacked' }
  | { type: 'translationFontSize'; value: number }
  | { type: 'bilingualMode'; value: 'side-by-side' | 'stacked' }
  | { type: 'bilingualAligned'; value: SetStateAction<boolean> }
  | { type: 'progress'; value: number }
  | { type: 'activeParagraph'; value: number; visit?: boolean }
  | { type: 'visitParagraph'; value: number }
  | { type: 'visitedParagraphs'; value: SetStateAction<number[]> }
  | { type: 'pinnedTools'; value: string[] }
  | { type: 'togglePinnedTool'; id: string }
  | { type: 'offlineCached'; value: boolean }
  | { type: 'readingStartedAt'; value: number }
  | { type: 'message'; kind: MessageKind; value: string };

const PANEL_KEYS: ReaderPanelKey[] = [
  'readerSettings',
  'backgroundMenu',
  'toc',
  'translationPanel',
  'immersive',
  'readingStats',
  'paragraphNav',
  'readAlong',
  'toolsDrawer',
  'sessionSummary',
  'moreTools',
  'lookupHistory',
  'shareCard',
  'bookmarkManager',
  'notesList',
  'bilingual',
  'noteToolbar',
];

function emptyPanels(): Record<ReaderPanelKey, boolean> {
  return PANEL_KEYS.reduce(
    (acc, key) => {
      acc[key] = false;
      return acc;
    },
    {} as Record<ReaderPanelKey, boolean>
  );
}

function resolveSetState<T>(value: SetStateAction<T>, previous: T): T {
  return typeof value === 'function' ? (value as (prev: T) => T)(previous) : value;
}

export function createInitialReaderUiState(): ReaderUiState {
  return {
    panels: emptyPanels(),
    typography: loadTypography(),
    translationLayout: loadTranslationLayout(),
    translationFontSize: loadTranslationFontSize(),
    bilingualMode: 'side-by-side',
    bilingualAligned: false,
    progress: 0,
    activeParagraph: 0,
    visitedParagraphs: [0],
    pinnedTools: loadPinnedTools(),
    offlineCached: false,
    readingStartedAt: 0,
    messages: { reader: '', action: '', notesExport: '' },
  };
}

export function readerUiReducer(state: ReaderUiState, action: ReaderUiAction): ReaderUiState {
  switch (action.type) {
    case 'panel': {
      const next = resolveSetState(action.value, state.panels[action.key]);
      if (next === state.panels[action.key]) return state;
      return { ...state, panels: { ...state.panels, [action.key]: next } };
    }
    case 'closePanels': {
      const keys = action.keys ?? PANEL_KEYS;
      const panels = { ...state.panels };
      keys.forEach((key) => {
        panels[key] = false;
      });
      return { ...state, panels };
    }
    case 'typography':
      return { ...state, typography: { ...state.typography, ...action.value } };
    case 'translationLayout':
      return { ...state, translationLayout: action.value };
    case 'translationFontSize':
      return { ...state, translationFontSize: action.value };
    case 'bilingualMode':
      return { ...state, bilingualMode: action.value };
    case 'bilingualAligned': {
      const next = resolveSetState(action.value, state.bilingualAligned);
      return next === state.bilingualAligned ? state : { ...state, bilingualAligned: next };
    }
    case 'progress': {
      const value = Math.max(0, Math.min(1, action.value));
      return value === state.progress ? state : { ...state, progress: value };
    }
    case 'activeParagraph': {
      const visited = action.visit && !state.visitedParagraphs.includes(action.value)
        ? [...state.visitedParagraphs, action.value]
        : state.visitedParagraphs;
      return { ...state, activeParagraph: action.value, visitedParagraphs: visited };
    }
    case 'visitParagraph': {
      if (state.visitedParagraphs.includes(action.value)) return state;
      return { ...state, visitedParagraphs: [...state.visitedParagraphs, action.value] };
    }
    case 'visitedParagraphs':
      return { ...state, visitedParagraphs: resolveSetState(action.value, state.visitedParagraphs) };
    case 'pinnedTools':
      return { ...state, pinnedTools: Array.isArray(action.value) ? action.value : [] };
    case 'togglePinnedTool': {
      const current = Array.isArray(state.pinnedTools) && state.pinnedTools.length > 0
        ? state.pinnedTools
        : ['favorite', 'bookmark', 'settings'];
      const next = current.includes(action.id)
        ? current.filter((value) => value !== action.id)
        : [...current, action.id];
      return { ...state, pinnedTools: next };
    }
    case 'offlineCached':
      return { ...state, offlineCached: action.value };
    case 'readingStartedAt':
      return { ...state, readingStartedAt: action.value };
    case 'message': {
      if (state.messages[action.kind] === action.value) return state;
      return { ...state, messages: { ...state.messages, [action.kind]: action.value } };
    }
    default:
      return state;
  }
}

export interface ReaderUiActions {
  setPanel: (key: ReaderPanelKey, value: SetStateAction<boolean>) => void;
  togglePanel: (key: ReaderPanelKey) => void;
  closePanels: (keys?: ReaderPanelKey[]) => void;
  setTypography: (value: Partial<ReaderTypography>) => void;
  setTranslationLayout: (value: 'side-by-side' | 'stacked') => void;
  setTranslationFontSize: (value: number) => void;
  setBilingualMode: (value: 'side-by-side' | 'stacked') => void;
  setBilingualAligned: (value: SetStateAction<boolean>) => void;
  setProgress: (value: number) => void;
  setActiveParagraph: (value: number, visit?: boolean) => void;
  visitParagraph: (value: number) => void;
  setVisitedParagraphs: (value: SetStateAction<number[]>) => void;
  setPinnedTools: (value: string[]) => void;
  togglePinnedTool: (id: string) => void;
  setOfflineCached: (value: boolean) => void;
  setReadingStartedAt: (value: number) => void;
  setMessage: (kind: MessageKind, value: string) => void;
}

function createActions(dispatch: Dispatch<ReaderUiAction>): ReaderUiActions {
  return {
    setPanel: (key, value) => dispatch({ type: 'panel', key, value }),
    togglePanel: (key) => dispatch({ type: 'panel', key, value: (prev) => !prev }),
    closePanels: (keys) => dispatch({ type: 'closePanels', keys }),
    setTypography: (value) => dispatch({ type: 'typography', value }),
    setTranslationLayout: (value) => dispatch({ type: 'translationLayout', value }),
    setTranslationFontSize: (value) => dispatch({ type: 'translationFontSize', value }),
    setBilingualMode: (value) => dispatch({ type: 'bilingualMode', value }),
    setBilingualAligned: (value) => dispatch({ type: 'bilingualAligned', value }),
    setProgress: (value) => dispatch({ type: 'progress', value }),
    setActiveParagraph: (value, visit = false) =>
      dispatch({ type: 'activeParagraph', value, visit }),
    visitParagraph: (value) => dispatch({ type: 'visitParagraph', value }),
    setVisitedParagraphs: (value) => dispatch({ type: 'visitedParagraphs', value }),
    setPinnedTools: (value) => dispatch({ type: 'pinnedTools', value }),
    togglePinnedTool: (id) => dispatch({ type: 'togglePinnedTool', id }),
    setOfflineCached: (value) => dispatch({ type: 'offlineCached', value }),
    setReadingStartedAt: (value) => dispatch({ type: 'readingStartedAt', value }),
    setMessage: (kind, value) => dispatch({ type: 'message', kind, value }),
  };
}

export interface UseReaderUiResult {
  state: ReaderUiState;
  actions: ReaderUiActions;
  /** Show a transient message that clears itself after `timeout` ms. */
  showMessage: (kind: MessageKind, value: string, timeout?: number) => void;
  clearMessage: (kind: MessageKind) => void;
}

const MESSAGE_TIMEOUTS: Record<MessageKind, number> = {
  reader: 3000,
  action: 2000,
  notesExport: 3000,
};

/**
 * Single reducer-backed store for the reader page UI: overlays, typography,
 * translation/bilingual preferences, progress, visited paragraphs, pinned
 * tools and transient messages. All message timers are cleaned up on unmount.
 */
export function useReaderUi(): UseReaderUiResult {
  const [state, dispatch] = useReducer(readerUiReducer, undefined, createInitialReaderUiState);
  const actions = useMemo(() => createActions(dispatch), []);
  const timersRef = useRef<Partial<Record<MessageKind, number>>>({});

  // Persist pinned tools whenever they change.
  useEffect(() => {
    try {
      savePinnedTools(Array.isArray(state.pinnedTools) ? state.pinnedTools : []);
    } catch (error) {
   console.warn('[useReaderState.ts] Ignored error:', error);
 }
  }, [state.pinnedTools]);

  const clearTimer = useCallback((kind: MessageKind) => {
    const timer = timersRef.current[kind];
    if (timer) {
      window.clearTimeout(timer);
      delete timersRef.current[kind];
    }
  }, []);

  const clearMessage = useCallback(
    (kind: MessageKind) => {
      clearTimer(kind);
      dispatch({ type: 'message', kind, value: '' });
    },
    [clearTimer]
  );

  const showMessage = useCallback(
    (kind: MessageKind, value: string, timeout = MESSAGE_TIMEOUTS[kind]) => {
      clearTimer(kind);
      dispatch({ type: 'message', kind, value });
      if (timeout > 0) {
        timersRef.current[kind] = window.setTimeout(() => {
          delete timersRef.current[kind];
          dispatch({ type: 'message', kind, value: '' });
        }, timeout);
      }
    },
    [clearTimer]
  );

  // Keep pinned-tool persistence in sync even when callers set the array.
  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((timer) => {
        if (timer) window.clearTimeout(timer);
      });
      timersRef.current = {};
    };
  }, []);

  return { state, actions, showMessage, clearMessage };
}

/** Persist typography changes from the page and mirror them into the reducer. */
export function useTypographyPersistence(
  typography: ReaderTypography,
  setTypography: (value: Partial<ReaderTypography>) => void
) {
  return useCallback(
    (value: Partial<ReaderTypography>) => {
      const next: ReaderTypography = { ...typography, ...value };
      saveTypography(next);
      setTypography(value);
    },
    [typography, setTypography]
  );
}

export const DEFAULT_READER_TYPOGRAPHY = DEFAULT_TYPOGRAPHY;
