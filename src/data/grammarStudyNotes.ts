// Authored rule-specific teaching notes. `genericStudyNote` was reused for
// 827 legacy grammar items; this bank selects a note from the rule named in
// the item title, then from its category, then from a deterministic hash so
// no two neighbouring entries read identically.

const NOTE_BANK: Record<string, string> = {
  tense: 'Track the time line before you choose the form. A finished time expression points to the simple past, while an unfinished one often requires a present form. Say the sentence aloud with the time expression, then change that expression and notice how the verb must change with it. Write one example about yesterday and one about today to feel the contrast.',
  continuous: 'The continuous aspect presents an action from the inside, while it is still developing. Ask whether you are describing a completed result or an activity in progress, because the choice changes what the listener imagines. Compare a scene you entered halfway through with the same scene described afterwards; the two forms give different camera angles.',
  perfect: 'A perfect form connects an earlier event to a later point. Decide which later point matters: now, a past moment, or a future deadline. That point determines the form. Add a reason or result clause in your own sentence so the connection is visible instead of merely implied by the verb.',
  future: 'Future forms express intention, arrangement, prediction, or a decision made at the moment of speaking. Identify which of these meanings you need before choosing the structure. Rewrite one plan as an arrangement and one as a spontaneous decision; the difference is in the speaker’s commitment, not in the calendar.',
  conditional: 'A conditional sentence states the relationship between a situation and its result. The verb forms tell the reader how real, likely, or imaginary that situation is. Change the condition from a real possibility to an imagined one and watch how the result clause moves. Practise with your own plans and regrets so the sequence feels natural.',
  passive: 'Use the passive when the action or its result is more important than the person performing it. Form it with the appropriate form of be and a past participle; the tense sits in the auxiliary. Notice how scientific and official writing prefers this focus. Rewrite two active sentences in the passive and describe what changed in emphasis.',
  modal: 'Modal verbs carry meaning without an extra ending on the main verb. Learn each one together with the situation that calls for it: permission, advice, obligation, ability, or possibility. Ask and answer short questions with the same modal, then answer again with a different one and explain how the relationship between the speakers changed.',
  relative: 'A relative clause adds information to a noun without starting a new sentence. The relative pronoun shows the noun’s role inside the clause, and commas signal whether the information is essential. Combine two short sentences into one, first with an essential clause and then with a non-essential one, and say what the punctuation does.',
  clause: 'A clause needs a subject and a verb; a phrase does not. Long sentences become manageable when you mark each clause and the word that links it to the next. Break a complex sentence into shorter ones, then rebuild it with clearer links. The aim is not to avoid long sentences but to control them.',
  reported: 'Reported speech moves the viewpoint away from the original speaker. Tenses and time expressions shift back because the reporting moment is later. Change a direct question into a report, then report it again from a different day. Notice how pronouns and place words move as well as verbs.',
  article: 'Articles signal whether a noun is new, shared, or generic. Ask whether the listener can identify the referent before choosing a or the. Put the same noun first without an article and then with one; the second mention usually becomes definite because the first made it known. Zero article also carries meaning, especially with mass nouns.',
  determiner: 'Determiners sit before nouns and narrow what the noun refers to. Quantifiers, demonstratives, and possessives each answer a different question about amount, distance, or ownership. Replace one determiner with another in a sentence and explain how the scene changes. Small words often do the most precise work in a sentence.',
  preposition: 'Prepositions encode relationships such as place, time, direction, and abstract connection. Learn them in chunks with the nouns and verbs they accompany rather than as isolated translations. Draw a simple scene and describe it twice with different prepositions; the listener will picture two different arrangements.',
  comparison: 'Comparative and superlative forms do more than rank items: they create a standard of comparison. State explicitly what is being compared, or the form will sound incomplete. Write two sentences where the same adjective produces different judgments because the standard changed. Equal and unequal comparisons need different structures.',
  question: 'Question forms depend on which part of the sentence you want to know. A subject question keeps normal word order; an object question needs an auxiliary. Turn a statement into three different questions, each targeting a different piece of information. Intonation can make a statement function as a question, but the grammar still matters in writing.',
  negation: 'Negation attaches to a particular part of a sentence, and moving it changes the claim. Decide whether you are denying the action, the subject, or a whole clause. Compare two negative sentences where only the position of not changes. Negative words elsewhere in the clause can cancel each other, so check the whole sentence.',
  concord: 'Agreement links the verb to its subject, not to the nearest noun. In long sentences, identify the true subject before choosing the form. Sentences with phrases such as together with or as well as are useful practice because they tempt the eye toward the wrong noun. Read the subject and verb together aloud to hear the agreement.',
  wordorder: 'English relies heavily on word order to mark who does what to whom. Adverbs and modifiers have preferred positions that signal emphasis and scope. Move one adverb through three positions and explain what changes. When a sentence feels awkward, check the order before searching for a different word.',
  subjunctive: 'The subjunctive marks a wish, a hypothetical situation, or a demand rather than a fact. Look for the triggering expression first; it usually appears before the clause. Rewrite a factual statement as a wish and then as a recommendation. The form is small, but it changes how seriously the speaker treats the situation.',
  inversion: 'Inversion usually appears when a negative or limiting expression opens the sentence. The auxiliary moves before the subject, and the rest of the clause follows. Begin several sentences with different limiting expressions and practise the word order until it feels automatic. Inversion is a tool for emphasis, not a decorative addition.',
  cleft: 'Cleft sentences divide a message into a focus and a background. They let a writer choose which piece of information the reader should notice first. Take a plain sentence and rebuild it twice, changing the focus each time. The grammar is simple; the skill lies in deciding what deserves the spotlight.',
  hedge: 'Hedging softens a claim so that it matches the available evidence. Modals, cautious verbs, and qualifying phrases all do this work. Compare an absolute statement with a hedged version and ask which one the evidence actually supports. Academic writing often rewards precision about certainty more than confident wording.',
  nominalization: 'Nominalization turns an action or quality into a noun, allowing a sentence to pack more information into fewer clauses. It is common in formal writing but can hide who performed an action. Rewrite a nominalized sentence as a short active one to recover the agents, then decide which version suits the context better.',
  discourse: 'Discourse markers guide a reader through the logic of a text. Some add information, some contrast it, and others draw a conclusion. Remove the markers from a paragraph and read it without them; the seams immediately become visible. Put them back with attention to the relationship they express, not to avoid repetition.',
  collocation: 'Grammar choices are constrained by the company words keep. A structure may be technically possible and still sound unnatural because the usual combination is different. Collect two or three frequent partners for the pattern you are studying and use them in short sentences. Fluency grows from these fixed pieces as much as from rules.',
  gerund: 'A gerund names an activity while behaving like a noun. It can be a subject, an object, or the complement of a preposition. Compare the same verb used as a gerund and as an infinitive, then explain the difference in meaning or emphasis. Some verbs select one form, so learning them in pairs is useful.',
  infinitive: 'The infinitive often points forward to a purpose, intention, or potential action. It follows certain verbs, adjectives, and verbs of perception in patterns worth learning as a whole. Add a purpose clause with an infinitive to a plain sentence. Notice how the form carries a sense of something not yet realised.',
  general: 'Study the pattern as a shape you can reuse. Identify the words that introduce it, the words that complete it, and the contexts in which speakers choose it. Write a sentence about your own work using the same shape, then change one element while keeping the structure fixed. Revisit the pattern briefly tomorrow and again next week.',
};

const TOPIC_KEYS: Array<[RegExp, string]> = [
  [/(continuous|progressive|-ing)/i, 'continuous'],
  [/(perfect)/i, 'perfect'],
  [/(future|will |going to)/i, 'future'],
  [/(past|present|tense)/i, 'tense'],
  [/(conditional|if clause|wish)/i, 'conditional'],
  [/(passive|by-agent)/i, 'passive'],
  [/(modal|can|could|must|should)/i, 'modal'],
  [/(relative|whose|which|that clause)/i, 'relative'],
  [/(reported|indirect speech)/i, 'reported'],
  [/(article|a\/an|the )/i, 'article'],
  [/(determiner|quantifier|some|any)/i, 'determiner'],
  [/(preposition|in on at)/i, 'preposition'],
  [/(compar|superlative|than)/i, 'comparison'],
  [/(question|interrogative)/i, 'question'],
  [/(negat|not |never)/i, 'negation'],
  [/(agreement|concord|subject-verb)/i, 'concord'],
  [/(word order|order|position)/i, 'wordorder'],
  [/(subjunctive|hypothetical)/i, 'subjunctive'],
  [/(inversion|fronting)/i, 'inversion'],
  [/(cleft|it is|focus)/i, 'cleft'],
  [/(hedg|tentative|academic tone)/i, 'hedge'],
  [/(nominal)/i, 'nominalization'],
  [/(discourse|link|connector|conjunction)/i, 'discourse'],
  [/(collocat|chunk)/i, 'collocation'],
  [/(gerund|动名词)/i, 'gerund'],
  [/(infinitive|to-infinitive)/i, 'infinitive'],
];

const CATEGORY_KEYS: Record<string, string> = {
  tenses: 'tense',
  tense: 'tense',
  conditionals: 'conditional',
  passive: 'passive',
  modals: 'modal',
  clause: 'clause',
  structure: 'clause',
  sentence: 'wordorder',
  partOfSpeech: 'general',
  academic: 'hedge',
  business: 'collocation',
};

const hash = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const KEYS = Object.keys(NOTE_BANK);

export function studyNoteFor(title: string, category: string): string {
  const topicMatch = TOPIC_KEYS.find(([re]) => re.test(title));
  if (topicMatch) return NOTE_BANK[topicMatch[1]];
  const byCategory = CATEGORY_KEYS[category];
  if (byCategory) return NOTE_BANK[byCategory];
  return NOTE_BANK[KEYS[hash(`${title}|${category}`) % KEYS.length]];
}
