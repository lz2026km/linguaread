/**
 * Route-chunk prefetching.
 *
 * The previous implementation guessed a module filename from the URL
 * (`/articles` -> `pages/ArticlesListPage`), which is wrong for most routes.
 * This map is explicit and only contains routes whose page module is known.
 * Heavy data-driven routes are intentionally not prefetched.
 */
const ROUTE_LOADERS: Record<string, () => Promise<unknown>> = {
  '/': () => import('../../pages/HomePage'),
  '/articles': () => import('../../pages/ArticlesListPage'),
  '/listening': () => import('../../pages/ListeningPage'),
  '/courses': () => import('../../pages/CoursesListPage'),
  '/grammar': () => import('../../pages/GrammarPage'),
  '/quiz': () => import('../../pages/QuizPage'),
  '/exercises': () => import('../../pages/ExercisesPage'),
  '/plans': () => import('../../pages/PlansPage'),
  '/exam-papers': () => import('../../pages/ExamPapersPage'),
  '/vocabulary': () => import('../../pages/VocabularyPage'),
  '/new-words': () => import('../../pages/NewWordsPage'),
  '/review': () => import('../../pages/ReviewPage'),
  '/notes': () => import('../../pages/NotesPage'),
  '/search': () => import('../../pages/SearchPage'),
};

/** Routes whose chunk still pulls in a large full-content corpus: prefetching
 *  them would compete with the page the user is actually reading. Articles,
 *  listening and search now render from compact build-time indexes, so their
 *  route chunks are cheap enough to warm during idle time. */
const HEAVY_ROUTES = new Set([
  '/grammar',
  '/vocabulary',
  '/exam-papers',
  '/quiz',
]);

const prefetchedRoutes = new Set<string>();

function normalizePath(to: string): string {
  const path = to.split('?')[0].split('#')[0];
  if (!path) return '/';
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

export async function prefetchRoute(to: string): Promise<void> {
  const path = normalizePath(to);
  if (HEAVY_ROUTES.has(path) || prefetchedRoutes.has(path)) return;

  const load = ROUTE_LOADERS[path];
  if (!load) return;

  prefetchedRoutes.add(path);
  try {
    await load();
  } catch {
    prefetchedRoutes.delete(path);
  }
}
