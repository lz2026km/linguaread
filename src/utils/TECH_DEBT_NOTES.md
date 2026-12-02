# Cross-owner backlog notes

These items were **not fixed in this pass** because the owning files belong to
other concurrent agents. Helpers provided here are ready for adoption.

## Generated data (owned by content agents — no edits made)

- **70 colliding vocabulary IDs**: `gre001`–`gre030` appear both in the
  `gre-advanced` and `gre-essential` modules; `sat001`–`sat040` appear both in
  `sat-advanced` and `sat-essential`. Renumber the `*-advanced` sources (e.g.
  prefix `greadv`/`satadv`). Consumers can already call
  `dedupeById()` / `warnDuplicateIds()` from `utils/dedupe.ts`.
- **~1,685 duplicate word keys across 36 vocabulary modules** and **416
  cross-module duplicate IDs**: fix at the source or apply `dedupeById()` /
  `mergeVocabularyByCategory()` at the index boundary.
- **Filename-vs-count mismatches, 322 stale article wordCounts, 486 empty
  fields (197 phonetic, 262 explanationZh, 26 explanation, 1 questionZh)**:
  helpers `warnCountMismatch()`, `withComputedWordCount(s)()` and
  `fillEmptyFields()` are available; generated sources were left untouched.
- **Biased shuffle in `data/vocabulary/index.ts`**: use the crypto-based,
  rejection-sampled `shuffleArray()` from `utils/shuffle.ts` instead.
- **Phrasal-verb formality-in-level**: `normalizeLevel()` in `utils/dedupe.ts`.
- **Fabricated metadata**: tag mock arrays with `isSampleContent()`.
- **Eager corpus imports in `services/search/corpus.ts`**: wrap dynamic
  imports with `lazyImport()` from `utils/dedupe.ts`.

## UI owned by other agents

- `BilingualSplit`, `ProfileEditor`, `ReadAlong`: `useState(initial)` does not
  follow prop updates — adopt `hooks/useSyncedState.ts`.
- `DesktopSidebar`: navigation needs an `aria-label`.
- `seo/JsonLd.tsx`: replace `JSON.stringify(data)` with
  `serializeJsonForScript(data)` from `services/security/sanitize.ts` to stop
  `</script>` breakouts.
- `AppContext`, `ui/Slider`, `articles/AdvancedFilters`: suppressed
  `react-hooks/exhaustive-deps` warnings still need per-case review. The two
  suppressions in `hooks/useUpdateEffect.ts` are documented as intentional.
- `utils/VirtualizedList`: currently unused; no safe in-place fix here.
- Routes `/help` and `/settings/help` are duplicates; route table is owned by
  another agent.

## Deferred config

- `tsconfig.app.json` keeps `strict: false`, `noImplicitAny: false`,
  `noUnusedLocals: false`, `noUnusedParameters: false`. Enabling the unused
  checks currently reports ~400 errors, almost all in files owned by other
  agents. All such warnings inside this agent's files were removed.
- Coverage thresholds were not added to `vitest.config.ts` because the suite
  has not reached a stable baseline while other agents are editing.
