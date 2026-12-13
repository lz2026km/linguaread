import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest';
import {
  DEMO_CONTACT_LABEL,
  NO_MESSAGING_BACKEND_NOTE,
  getContacts,
  getContactById,
  sendMessage,
} from '../chatService';

const CONTACTS_KEY = 'linguaread-contacts';
const MESSAGES_KEY = 'linguaread-messages';

describe('chatService honest demo labels', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('labels every seeded contact as a demo contact', () => {
    const contacts = getContacts();
    expect(contacts.length).toBe(8);
    expect(contacts.every((contact) => contact.isDemo === true)).toBe(true);
    expect(getContactById(contacts[0].id)?.isDemo).toBe(true);
  });

  it('keeps the Chinese demo label and no-backend note explicit', () => {
    expect(DEMO_CONTACT_LABEL).toBe('演示联系人');
    expect(NO_MESSAGING_BACKEND_NOTE).toContain('未连接真实消息服务');
    expect(NO_MESSAGING_BACKEND_NOTE).toContain('不会实际送达');
  });

  it('flags legacy stored contacts so the label never disappears', () => {
    localStorage.setItem(CONTACTS_KEY, JSON.stringify([
      { id: 'user-1', name: 'Emma Wilson', avatar: 'x', status: 'online' },
      { id: 'real-1', name: '未来真实联系人', avatar: 'x', status: 'offline', isDemo: false },
    ]));
    const contacts = getContacts();
    expect(contacts[0].isDemo).toBe(true);
    expect(contacts[1].isDemo).toBe(false);
  });

  it('stores messages locally only — it never calls a network transport', () => {
    const chatId = 'chat-test';
    sendMessage(chatId, 'current-user', '你好');
    expect(fetch).not.toHaveBeenCalled();

    const stored = JSON.parse(localStorage.getItem(MESSAGES_KEY) ?? '[]') as Array<{ chatId: string; text: string }>;
    expect(stored).toHaveLength(1);
    expect(stored[0]).toMatchObject({ chatId, text: '你好' });
  });
});
