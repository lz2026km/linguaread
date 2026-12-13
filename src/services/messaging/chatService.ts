export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: Date;
  read: boolean;
  type: 'text' | 'image' | 'file' | 'audio';
  replyTo?: string;
}

export interface Chat {
  id: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: Date;
  type: 'direct' | 'group';
  name?: string;
  avatar?: string;
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: Date;
  /** True for seeded/illustrative contacts. There is no real contact backend. */
  isDemo?: boolean;
}

/** Persistent Chinese labels: these contacts and messages are local demos. */
export const DEMO_CONTACT_LABEL = '演示联系人';
export const NO_MESSAGING_BACKEND_NOTE = '本地演示：未连接真实消息服务，联系人与消息仅保存在此浏览器，不会实际送达。';

const MESSAGES_KEY = 'linguaread-messages';
const CHATS_KEY = 'linguaread-chats';
const CONTACTS_KEY = 'linguaread-contacts';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

const mockContacts: Contact[] = [
  { id: 'user-1', name: 'Emma Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma', status: 'online', isDemo: true },
  { id: 'user-2', name: 'James Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James', status: 'away', lastSeen: new Date(Date.now() - 1800000), isDemo: true },
  { id: 'user-3', name: 'Sofia Garcia', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia', status: 'offline', lastSeen: new Date(Date.now() - 86400000), isDemo: true },
  { id: 'user-4', name: 'Alex Kim', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', status: 'online', isDemo: true },
  { id: 'user-5', name: 'Maria Santos', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria', status: 'online', isDemo: true },
  { id: 'user-6', name: 'David Park', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David', status: 'offline', lastSeen: new Date(Date.now() - 43200000), isDemo: true },
  { id: 'user-7', name: 'Lisa Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa', status: 'away', lastSeen: new Date(Date.now() - 3600000), isDemo: true },
  { id: 'user-8', name: 'Tom Harris', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom', status: 'online', isDemo: true },
];

/** Legacy stored contacts predate the flag; treat them as demo unless proven otherwise. */
function withDemoFlag(list: Contact[]): Contact[] {
  return list.map(contact => ({ ...contact, isDemo: contact.isDemo ?? true }));
}

function getStored<T>(key: string): T[] {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function setStored<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch { /* ignore */ }
}

export function getContacts(): Contact[] {
  const stored = getStored<Contact>(CONTACTS_KEY);
  if (stored.length === 0) {
    const seeded = withDemoFlag(mockContacts);
    setStored(CONTACTS_KEY, seeded);
    return seeded;
  }
  return withDemoFlag(stored);
}

export function getChats(): Chat[] {
  return getStored<Chat>(CHATS_KEY);
}

export function getMessages(chatId: string): Message[] {
  const all = getStored<Message>(MESSAGES_KEY);
  return all.filter(m => m.chatId === chatId).sort((a, b) =>
    new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
}

/**
 * Persist a message to localStorage only. There is no network transport:
 * a "sent" message is never delivered to another person or device.
 */
export function sendMessage(chatId: string, senderId: string, text: string, replyTo?: string): Message {
  const msg: Message = {
    id: generateId(),
    chatId,
    senderId,
    text,
    timestamp: new Date(),
    read: false,
    type: 'text',
    replyTo,
  };

  const all = getStored<Message>(MESSAGES_KEY);
  all.push(msg);
  setStored(MESSAGES_KEY, all);

  // Update chat last message
  const chats = getStored<Chat>(CHATS_KEY);
  const chat = chats.find(c => c.id === chatId);
  if (chat) {
    chat.lastMessage = msg;
    chat.participants.forEach(p => {
      if (p !== senderId) {
        chat.unreadCount = (chat.unreadCount || 0) + 1;
      }
    });
    setStored(CHATS_KEY, chats);
  }

  return msg;
}

export function createChat(participants: string[], type: 'direct' | 'group' = 'direct', name?: string): Chat {
  const chat: Chat = {
    id: `chat-${generateId()}`,
    participants,
    unreadCount: 0,
    createdAt: new Date(),
    type,
    name,
  };

  const chats = getStored<Chat>(CHATS_KEY);
  chats.push(chat);
  setStored(CHATS_KEY, chats);
  return chat;
}

export function markAsRead(chatId: string, userId: string): void {
  const messages = getStored<Message>(MESSAGES_KEY);
  messages.forEach(m => {
    if (m.chatId === chatId && m.senderId !== userId) {
      m.read = true;
    }
  });
  setStored(MESSAGES_KEY, messages);

  const chats = getStored<Chat>(CHATS_KEY);
  const chat = chats.find(c => c.id === chatId);
  if (chat) {
    chat.unreadCount = 0;
    setStored(CHATS_KEY, chats);
  }
}

export function deleteMessage(messageId: string): boolean {
  const messages = getStored<Message>(MESSAGES_KEY);
  const filtered = messages.filter(m => m.id !== messageId);
  if (filtered.length === messages.length) return false;
  setStored(MESSAGES_KEY, filtered);
  return true;
}

export function getUnreadCount(userId: string): number {
  const chats = getStored<Chat>(CHATS_KEY);
  return chats.reduce((sum, c) => sum + (c.participants.includes(userId) ? c.unreadCount : 0), 0);
}

export function searchMessages(query: string): Message[] {
  const all = getStored<Message>(MESSAGES_KEY);
  const lower = query.toLowerCase();
  return all.filter(m => m.text.toLowerCase().includes(lower));
}

export function getContactById(id: string): Contact | undefined {
  return getContacts().find(c => c.id === id);
}
