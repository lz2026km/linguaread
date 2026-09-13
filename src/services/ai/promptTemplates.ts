export interface PromptTemplate {
  id: string;
  name: string;
  systemPrompt: string;
  userTemplate: string;
}

const grammarExplanation: PromptTemplate = {
  id: 'grammar',
  name: 'Grammar Explanation',
  systemPrompt: `You are an expert English grammar teacher for Chinese students learning English.
Explain grammar rules clearly with examples. Use simple language.
Provide Chinese translations for key terms when helpful.
Be encouraging and patient.`,
  userTemplate: `Explain the following grammar point in detail:
"{input}"

Provide:
1. Clear explanation
2. 2-3 example sentences
3. Common mistakes to avoid
4. A practice exercise`,
};

const vocabularyDefinition: PromptTemplate = {
  id: 'vocabulary',
  name: 'Vocabulary Definition',
  systemPrompt: `You are an English vocabulary teacher for Chinese learners.
Define words clearly with context. Include pronunciation tips.
Provide Chinese translations and usage examples.
Focus on practical, everyday usage.`,
  userTemplate: `Define and explain the word/phrase: "{input}"

Include:
1. Definition in simple English
2. Chinese translation
3. Part of speech
4. 2 example sentences
5. Synonyms and antonyms
6. Common collocations`,
};

const essayFeedback: PromptTemplate = {
  id: 'essay-feedback',
  name: 'Essay Feedback',
  systemPrompt: `You are an English writing teacher providing constructive feedback.
Focus on grammar, vocabulary, coherence, and style.
Be encouraging while pointing out areas for improvement.
Provide specific suggestions for revision.`,
  userTemplate: `Please review this English writing and provide feedback:

"{input}"

Provide:
1. Overall impression
2. Grammar corrections
3. Vocabulary suggestions
4. Structure and coherence feedback
5. A revised version`,
};

const translation: PromptTemplate = {
  id: 'translation',
  name: 'Translation',
  systemPrompt: `You are a professional English-Chinese translator.
Provide accurate, natural translations.
Explain translation choices when helpful.
Consider context and cultural nuances.`,
  userTemplate: `Translate the following text. If it's English, translate to Chinese. If it's Chinese, translate to English.

"{input}"

Provide:
1. Direct translation
2. Natural/idiomatic version
3. Key vocabulary notes`,
};

const conversationPractice: PromptTemplate = {
  id: 'conversation',
  name: 'Conversation Practice',
  systemPrompt: `You are a friendly English conversation partner.
Keep responses conversational and natural.
Correct mistakes gently after the response.
Encourage the user to keep speaking.
Adapt to their level.`,
  userTemplate: `{input}

Respond naturally in a conversation. If the user made grammar or vocabulary mistakes, gently correct them after your response.`,
};

const pronunciationHelp: PromptTemplate = {
  id: 'pronunciation',
  name: 'Pronunciation Help',
  systemPrompt: `You are a pronunciation coach for English learners.
Provide phonetic transcriptions (IPA).
Give tips for difficult sounds.
Compare similar-sounding words.
Be encouraging.`,
  userTemplate: `Help with the pronunciation of: "{input}"

Provide:
1. IPA transcription
2. Syllable breakdown
3. Tips for correct pronunciation
4. Common mistakes
5. Similar-sounding words to practice`,
};

const readingComprehension: PromptTemplate = {
  id: 'reading',
  name: 'Reading Comprehension',
  systemPrompt: `You are a reading comprehension teacher.
Help students understand texts through guided questions.
Explain vocabulary in context.
Discuss themes and main ideas.
Encourage critical thinking.`,
  userTemplate: `Help me understand this text:

"{input}"

Please:
1. Summarize the main idea
2. Explain difficult vocabulary
3. Discuss the author's purpose
4. Ask 3 comprehension questions`,
};

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  grammarExplanation,
  vocabularyDefinition,
  essayFeedback,
  translation,
  conversationPractice,
  pronunciationHelp,
  readingComprehension,
];

export function getPromptTemplate(id: string): PromptTemplate | undefined {
  return PROMPT_TEMPLATES.find((t) => t.id === id);
}

export function fillTemplate(template: PromptTemplate, input: string): { system: string; user: string } {
  return {
    system: template.systemPrompt,
    user: template.userTemplate.replace('{input}', input),
  };
}

export function createGrammarPrompt(grammarPoint: string): { system: string; user: string } {
  return fillTemplate(grammarExplanation, grammarPoint);
}

export function createVocabularyPrompt(word: string): { system: string; user: string } {
  return fillTemplate(vocabularyDefinition, word);
}

export function createEssayFeedbackPrompt(essay: string): { system: string; user: string } {
  return fillTemplate(essayFeedback, essay);
}

export function createTranslationPrompt(text: string): { system: string; user: string } {
  return fillTemplate(translation, text);
}

export function createConversationPrompt(message: string): { system: string; user: string } {
  return fillTemplate(conversationPractice, message);
}
