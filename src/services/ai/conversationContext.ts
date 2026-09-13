import { ChatMessage } from './providers/openaiProvider';

export interface ConversationTurn {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ConversationContext {
  id: string;
  title: string;
  turns: ConversationTurn[];
  systemPrompt: string;
  maxTurns: number;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'linguaread_ai_conversations';

export function createConversation(
  systemPrompt: string,
  title?: string
): ConversationContext {
  const now = new Date().toISOString();
  return {
    id: `conv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title: title || 'New Conversation',
    turns: [],
    systemPrompt,
    maxTurns: 50,
    createdAt: now,
    updatedAt: now,
  };
}

export function addTurn(
  context: ConversationContext,
  role: 'user' | 'assistant',
  content: string
): ConversationContext {
  const turn: ConversationTurn = {
    role,
    content,
    timestamp: new Date().toISOString(),
  };
  const updated = {
    ...context,
    turns: [...context.turns, turn],
    updatedAt: new Date().toISOString(),
  };
  if (updated.turns.length > updated.maxTurns) {
    updated.turns = updated.turns.slice(-updated.maxTurns);
  }
  return updated;
}

export function toChatMessages(context: ConversationContext): ChatMessage[] {
  const messages: ChatMessage[] = [
    { role: 'system', content: context.systemPrompt },
  ];
  for (const turn of context.turns) {
    messages.push({ role: turn.role, content: turn.content });
  }
  return messages;
}

export function getRecentContext(
  context: ConversationContext,
  maxTokens: number = 3000
): ConversationContext {
  let tokenCount = 0;
  const recentTurns: ConversationTurn[] = [];
  for (let i = context.turns.length - 1; i >= 0; i--) {
    const turn = context.turns[i];
    const tokens = Math.ceil(turn.content.length / 4);
    if (tokenCount + tokens > maxTokens) break;
    tokenCount += tokens;
    recentTurns.unshift(turn);
  }
  return { ...context, turns: recentTurns };
}

export function saveConversation(context: ConversationContext): void {
  try {
    const conversations = loadConversations();
    const index = conversations.findIndex((c) => c.id === context.id);
    if (index >= 0) {
      conversations[index] = context;
    } else {
      conversations.push(context);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations.slice(-20)));
  } catch (error) {
    console.error('Error saving conversation:', error);
  }
}

export function loadConversations(): ConversationContext[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function loadConversation(id: string): ConversationContext | null {
  const conversations = loadConversations();
  return conversations.find((c) => c.id === id) || null;
}

export function deleteConversation(id: string): void {
  const conversations = loadConversations().filter((c) => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
}

export function clearConversations(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getConversationSummaries(): Array<{ id: string; title: string; turnCount: number; updatedAt: string }> {
  return loadConversations().map((c) => ({
    id: c.id,
    title: c.title,
    turnCount: c.turns.length,
    updatedAt: c.updatedAt,
  }));
}
