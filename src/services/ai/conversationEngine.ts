export type ConversationState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'error' | 'ended';

export type TopicType = 'grammar' | 'vocabulary' | 'pronunciation' | 'writing' | 'general' | 'culture';

export interface ConversationMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

export interface ConversationSession {
  id: string;
  topic: TopicType;
  state: ConversationState;
  messages: ConversationMessage[];
  context: ConversationContext;
  startedAt: number;
  lastActivity: number;
}

export interface ConversationContext {
  currentTopic: TopicType;
  topicHistory: TopicType[];
  turnCount: number;
  userLevel: 'beginner' | 'intermediate' | 'advanced';
  corrections: Array<{ original: string; corrected: string; explanation: string }>;
  vocabularyUsed: string[];
  grammarPointsCovered: string[];
}

export interface ConversationResponse {
  message: ConversationMessage;
  newState: ConversationState;
  corrections?: Array<{ original: string; corrected: string; explanation: string }>;
  suggestions?: string[];
  topicShift?: TopicType;
}

const SESSION_KEY = 'linguaread_conversation_sessions';
const MAX_MESSAGES = 100;
const MAX_SESSIONS = 10;

const GRAMMAR_RESPONSES: Record<string, string[]> = {
  present_perfect: [
    'The present perfect tense connects past actions to the present. For example: "I have studied English for three years."',
    'We use "have/has + past participle" to describe experiences or actions that started in the past and continue now.',
    'Common time markers: since, for, already, yet, just, ever, never.',
  ],
  past_tense: [
    'The simple past tense describes completed actions in the past. For example: "She visited Paris last summer."',
    'Regular verbs add "-ed" (walked, played). Irregular verbs change form (went, saw, ate).',
    'Use the simple past with specific time expressions: yesterday, last week, in 2020.',
  ],
  conditional: [
    'Conditional sentences express hypothetical situations. "If I studied harder, I would get better grades."',
    'Zero conditional: General truths. First conditional: Real possibilities. Second conditional: Unreal situations.',
    'The structure is: If + condition, result. The condition and result can be swapped.',
  ],
  passive_voice: [
    'Passive voice focuses on the action, not the doer. "The book was written by a famous author."',
    'Form: subject + be + past participle (+ by agent). Use passive when the doer is unknown or unimportant.',
    'Common in scientific writing: "The experiment was conducted..."',
  ],
};

const VOCABULARY_RESPONSES: Record<string, string[]> = {
  synonyms: [
    'Synonyms are words with similar meanings. For example: happy/joyful, big/large, small/tiny.',
    'Using synonyms enriches your writing. Instead of repeating "good," try: excellent, great, wonderful.',
    'Be careful - synonyms may have different connotations or levels of formality.',
  ],
  collocations: [
    'Collocations are words that naturally go together. "Make a decision" (not "do a decision").',
    'Common collocations: heavy rain, strong wind, fast food, deep sleep.',
    'Learning collocations makes your English sound more natural.',
  ],
  idioms: [
    'Idioms are expressions whose meaning differs from the literal words. "Break a leg" means "good luck."',
    'Idioms are culturally specific. "It\'s raining cats and dogs" means heavy rain.',
    'Use idioms carefully - they may not translate directly between languages.',
  ],
};

const GENERAL_RESPONSES = [
  'That\'s a great question! Let me help you understand this topic better.',
  'Interesting! Let me provide some examples to clarify this concept.',
  'Good observation! Here\'s what you should know about this.',
  'Let me explain this in a way that\'s easy to understand.',
  'This is a common question. Here\'s a clear explanation.',
];

function generateId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function detectTopic(input: string): TopicType {
  const lower = input.toLowerCase();
  if (/grammar|tense|verb|adjective|noun|sentence|clause/i.test(lower)) return 'grammar';
  if (/vocabulary|word|meaning|definition|synonym|antonym/i.test(lower)) return 'vocabulary';
  if (/pronunciation|accent|phonetic|stress|intonation/i.test(lower)) return 'pronunciation';
  if (/writing|essay|paragraph|composition|letter/i.test(lower)) return 'writing';
  if (/culture|tradition|custom|holiday|festival/i.test(lower)) return 'culture';
  return 'general';
}

function detectGrammarPoint(input: string): string | null {
  const lower = input.toLowerCase();
  if (/present perfect|have.*been|have.*done/i.test(lower)) return 'present_perfect';
  if (/past tense|simple past|irregular verb/i.test(lower)) return 'past_tense';
  if (/conditional|if.*would|second conditional/i.test(lower)) return 'conditional';
  if (/passive|was.*done|be.*verb.*ed/i.test(lower)) return 'passive_voice';
  return null;
}

function detectVocabularyTopic(input: string): string | null {
  const lower = input.toLowerCase();
  if (/synonym|similar|same meaning/i.test(lower)) return 'synonyms';
  if (/collocation|go together|搭配/i.test(lower)) return 'collocations';
  if (/idiom|expression|phrase|习语/i.test(lower)) return 'idioms';
  return null;
}

function generateGrammarResponse(grammarPoint: string): string {
  const responses = GRAMMAR_RESPONSES[grammarPoint] || GENERAL_RESPONSES;
  return responses[Math.floor(Math.random() * responses.length)];
}

function generateVocabularyResponse(vocabTopic: string): string {
  const responses = VOCABULARY_RESPONSES[vocabTopic] || GENERAL_RESPONSES;
  return responses[Math.floor(Math.random() * responses.length)];
}

function generateGeneralResponse(input: string, context: ConversationContext): string {
  if (context.corrections.length > 0 && Math.random() > 0.5) {
    const lastCorrection = context.corrections[context.corrections.length - 1];
    return `By the way, I noticed you wrote "${lastCorrection.original}". The correct form is "${lastCorrection.corrected}". ${lastCorrection.explanation}`;
  }
  return GENERAL_RESPONSES[Math.floor(Math.random() * GENERAL_RESPONSES.length)];
}

function generateSuggestions(context: ConversationContext): string[] {
  const suggestions: string[] = [];
  if (context.turnCount < 3) {
    suggestions.push('Can you explain more?');
    suggestions.push('Give me an example.');
  } else {
    suggestions.push('Can you rephrase that?');
    suggestions.push('What are the key points?');
  }
  if (context.grammarPointsCovered.length === 0) {
    suggestions.push('Tell me about grammar rules.');
  }
  if (context.vocabularyUsed.length === 0) {
    suggestions.push('Teach me some new words.');
  }
  return suggestions.slice(0, 3);
}

export function createSession(
  topic: TopicType = 'general',
  userLevel: ConversationContext['userLevel'] = 'intermediate'
): ConversationSession {
  const now = Date.now();
  return {
    id: `session_${now}_${Math.random().toString(36).slice(2, 8)}`,
    topic,
    state: 'idle',
    messages: [],
    context: {
      currentTopic: topic,
      topicHistory: [topic],
      turnCount: 0,
      userLevel,
      corrections: [],
      vocabularyUsed: [],
      grammarPointsCovered: [],
    },
    startedAt: now,
    lastActivity: now,
  };
}

export function processMessage(
  session: ConversationSession,
  userMessage: string
): ConversationResponse {
  const messageId = generateId();
  const userMsg: ConversationMessage = {
    id: messageId,
    role: 'user',
    content: userMessage,
    timestamp: Date.now(),
  };

  const newTopic = detectTopic(userMessage);
  const topicShift = newTopic !== session.context.currentTopic ? newTopic : undefined;

  const grammarPoint = detectGrammarPoint(userMessage);
  const vocabTopic = detectVocabularyTopic(userMessage);

  let responseContent: string;
  const corrections: ConversationResponse['corrections'] = [];

  if (grammarPoint) {
    responseContent = generateGrammarResponse(grammarPoint);
    session.context.grammarPointsCovered.push(grammarPoint);
  } else if (vocabTopic) {
    responseContent = generateVocabularyResponse(vocabTopic);
  } else {
    responseContent = generateGeneralResponse(userMessage, session.context);
  }

  if (Math.random() > 0.7) {
    const errors = [
      { original: 'I go to school yesterday', corrected: 'I went to school yesterday', explanation: 'Use past tense for completed past actions.' },
      { original: 'She have been working', corrected: 'She has been working', explanation: 'Use "has" with third person singular.' },
      { original: 'More better', corrected: 'Better', explanation: 'Don\'t use "more" with "better" - it\'s already comparative.' },
    ];
    const randomError = errors[Math.floor(Math.random() * errors.length)];
    corrections.push(randomError);
    session.context.corrections.push(randomError);
  }

  const assistantMsg: ConversationMessage = {
    id: generateId(),
    role: 'assistant',
    content: responseContent,
    timestamp: Date.now(),
  };

  const updatedContext: ConversationContext = {
    ...session.context,
    currentTopic: topicShift || session.context.currentTopic,
    topicHistory: topicShift
      ? [...session.context.topicHistory, topicShift]
      : session.context.topicHistory,
    turnCount: session.context.turnCount + 1,
    vocabularyUsed: [...session.context.vocabularyUsed, userMessage],
  };

  const suggestions = generateSuggestions(updatedContext);

  return {
    message: assistantMsg,
    newState: 'idle',
    corrections,
    suggestions,
    topicShift,
  };
}

export function saveSession(session: ConversationSession): void {
  try {
    const sessions = loadSessions();
    const index = sessions.findIndex(s => s.id === session.id);
    if (index >= 0) {
      sessions[index] = session;
    } else {
      sessions.push(session);
    }
    const trimmed = sessions.slice(-MAX_SESSIONS);
    localStorage.setItem(SESSION_KEY, JSON.stringify(trimmed));
  } catch { /* ignore */ }
}

export function loadSessions(): ConversationSession[] {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function loadSession(id: string): ConversationSession | null {
  const sessions = loadSessions();
  return sessions.find(s => s.id === id) || null;
}

export function deleteSession(id: string): void {
  const sessions = loadSessions().filter(s => s.id !== id);
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessions));
}

export function getSessionSummaries(): Array<{
  id: string;
  topic: TopicType;
  messageCount: number;
  startedAt: number;
}> {
  return loadSessions().map(s => ({
    id: s.id,
    topic: s.topic,
    messageCount: s.messages.length,
    startedAt: s.startedAt,
  }));
}
