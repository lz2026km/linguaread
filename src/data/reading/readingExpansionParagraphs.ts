// Authored, topic-specific continuation paragraphs for reading passages whose
// original body is shorter than the 250-word reading minimum.
//
// Each entry is keyed by passage id and holds one or more English paragraphs
// plus their complete Chinese translation, aligned paragraph-for-paragraph.
// The text continues the passage's own subject with concrete details,
// examples or implications; it is not generic study advice. Entries are
// applied once, at aggregation time, by upgradeReadingTasks() in
// readingQualityFix.ts.

import type { ReadingExpansionParagraph } from './readingExpansionParagraphsTypes';
import { readingExpansionParagraphs1 } from './readingExpansionParagraphs1';
import { readingExpansionParagraphs2 } from './readingExpansionParagraphs2';
import { readingExpansionParagraphs3 } from './readingExpansionParagraphs3';
import { readingExpansionParagraphs4 } from './readingExpansionParagraphs4';

export type { ReadingExpansionParagraph } from './readingExpansionParagraphsTypes';

export const READING_EXPANSION_PARAGRAPHS: Record<string, ReadingExpansionParagraph> = {
  ...readingExpansionParagraphs1,
  ...readingExpansionParagraphs2,
  ...readingExpansionParagraphs3,
  ...readingExpansionParagraphs4,
};

export const getReadingExpansion = (id: string): ReadingExpansionParagraph | undefined =>
  READING_EXPANSION_PARAGRAPHS[id];
