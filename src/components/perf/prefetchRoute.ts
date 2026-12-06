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

/** Routes whose chunk pulls in a large content corpus: prefetching them would
 *  compete with the page the user is actually reading. */
const HEAVY_ROUTES = new Set([
  '/articles',
  '/grammar',
  '/vocabulary',
  '/exam-papers',
  '/quiz',
  '/search',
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
