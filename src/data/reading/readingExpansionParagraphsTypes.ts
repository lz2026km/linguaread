export interface ReadingExpansionParagraph {
  /** Authored English continuation; separate paragraphs with "\n\n". */
  en: string;
  /** Complete Chinese translation of `en`, same paragraph count. */
  zh: string;
}
