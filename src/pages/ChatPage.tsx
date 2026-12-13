import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Phone, Video, Smile, Paperclip, Send, MessageCircle, Save } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import LocalEngineBadge from '../components/ai/LocalEngineBadge';
import {
  getContacts,
  getChats,
  getMessages,
  sendMessage,
  createChat,
  markAsRead,
  getContactById,
  DEMO_CONTACT_LABEL,
  NO_MESSAGING_BACKEND_NOTE,
} from '../services/messaging/chatService';
import type { Message, Contact, Chat } from '../services/messaging/chatService';
import { useToast } from '../components/ui/useToast';
import {
  createAIProvider,
  buildLocalTutorContext,
  LOCAL_TUTOR_QUICK_PROMPTS,
  type AIProviderConfig,
} from '../services/ai/index';
import {
  createConversation,
  addTurn,
  saveConversation,
  getConversationSummaries,
} from '../services/ai/conversationContext';

const EMOJIS = ['😀', '😂', '😍', '👍', '🎉', '🙏', '🤔', '❤️', '🚀', '✨'];

const CURRENT_USER_ID = 'current-user';
const ATTACHMENTS_KEY = 'linguaread_chat_attachments';
const AI_SETTINGS_KEY = 'linguaread_ai_settings';

let chatLoadFailed = false;

function loadAttachments(): Record<string, string> {
  try {
    const raw = localStorage.getItem(ATTACHMENTS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch (error) {
    console.error('[ChatPage] Could not read saved attachments:', error);
    chatLoadFailed = true;
    return {};
  }
}

function getAIConfig(): AIProviderConfig {
  try {
    const raw = localStorage.getItem(AI_SETTINGS_KEY);
    return raw ? (JSON.parse(raw) as AIProviderConfig) : { type: 'mock' };
  } catch (error) {
    console.error('[ChatPage] Could not read AI settings, using mock:', error);
    return { type: 'mock' };
  }
}

function DemoContactBadge() {
  return (
    <span className="ml-1.5 inline-flex shrink-0 items-center rounded bg-amber-100 px-1.5 py-0.5 align-middle text-[10px] font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
      {DEMO_CONTACT_LABEL}
    </span>
  );
}

function DemoNotice({ className = '' }: { className?: string }) {
  return (
    <p role="note" className={`rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-700 dark:border-amber-900/50 dark:bg-amber-900/20 dark:text-amber-300 ${className}`}>
      {NO_MESSAGING_BACKEND_NOTE}
    </p>
  );
}

function createLocalMessage(chatId: string, senderId: string, text: string, replyTo?: string): Message {
  return {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    chatId,
    senderId,
    text,
    timestamp: new Date(),
    read: false,
    type: 'text',
    replyTo,
  };
}

export default function ChatPage() {
  const { t } = useTranslation();
  const [contacts] = useState<Contact[]>(() => {
    try {
      return getContacts();
    } catch (error) {
      console.error('[ChatPage] Could not load contacts:', error);
      chatLoadFailed = true;
      return [];
    }
  });
  const [chats, setChats] = useState<Chat[]>(() => {
    try {
      return getChats();
    } catch (error) {
      console.error('[ChatPage] Could not load chats:', error);
      chatLoadFailed = true;
      return [];
    }
  });
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showContactList, setShowContactList] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pendingAttachmentRef = useRef<{ name: string; dataUrl: string } | null>(null);
  const [attachments, setAttachments] = useState<Record<string, string>>(loadAttachments);
  const { toast } = useToast();

  useEffect(() => {
    if (chatLoadFailed) {
      chatLoadFailed = false;
      toast({
        description: t('chat.loadError', '部分聊天数据读取失败，已使用可用的本地记录'),
        variant: 'warning',
      });
    }
  }, [toast, t]);

  useEffect(() => {
    if (!selectedChatId) return;
    try {
      setMessages(getMessages(selectedChatId));
    } catch (error) {
      console.error('[ChatPage] Could not load messages:', error);
      setMessages([]);
      toast({ description: t('chat.messagesLoadError', '消息读取失败，请稍后重试'), variant: 'error' });
    }
    try {
      markAsRead(selectedChatId, CURRENT_USER_ID);
    } catch (error) {
      console.error('[ChatPage] Could not mark messages as read:', error);
      toast({ description: t('chat.markReadError', '标记已读失败，不影响本地消息显示'), variant: 'warning' });
    }
  }, [selectedChatId, toast, t]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const filteredContacts = useMemo(() => {
    if (!searchQuery) return contacts;
    return contacts.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [contacts, searchQuery]);

  const handleSelectContact = useCallback((contact: Contact) => {
    const existingChat = chats.find(c =>
      c.type === 'direct' &&
      c.participants.includes(CURRENT_USER_ID) &&
      c.participants.includes(contact.id)
    );

    if (existingChat) {
      setSelectedChatId(existingChat.id);
    } else {
      let newChat: Chat;
      try {
        newChat = createChat([CURRENT_USER_ID, contact.id], 'direct', contact.name);
      } catch (error) {
        console.error('[ChatPage] Could not create chat, falling back to local:', error);
        toast({ description: t('chat.localChatCreated', '会话服务暂不可用，已创建本地会话'), variant: 'warning' });
        newChat = {
          id: `local-chat-${contact.id}`,
          participants: [CURRENT_USER_ID, contact.id],
          unreadCount: 0,
          createdAt: new Date(),
          type: 'direct',
          name: contact.name,
        };
      }
      setChats(prev => [...prev, newChat]);
      setSelectedChatId(newChat.id);
    }
    setShowContactList(false);
  }, [chats, toast, t]);

  const handleSendMessage = useCallback(async () => {
    if (!inputText.trim() || !selectedChatId) return;

    const sentText = inputText;
    let msg: Message;
    let usedFallback = false;
    try {
      msg = sendMessage(selectedChatId, CURRENT_USER_ID, sentText);
    } catch (error) {
      console.error('[ChatPage] Send failed, keeping local copy:', error);
      usedFallback = true;
      msg = createLocalMessage(selectedChatId, CURRENT_USER_ID, sentText);
      toast({ description: t('chat.sendFallback', '消息服务暂不可用，消息仅保存在此设备'), variant: 'warning' });
    }
    // Optimistic UI: append now, roll back if anything downstream fails.
    setMessages(prev => [...prev, msg]);
    setInputText('');

    const pending = pendingAttachmentRef.current;
    if (pending) {
      const next = { ...attachments, [msg.id]: pending.dataUrl };
      try {
        localStorage.setItem(ATTACHMENTS_KEY, JSON.stringify(next));
        setAttachments(next);
      } catch (error) {
        console.error('[ChatPage] Could not persist attachment:', error);
        toast({ description: t('chat.attachStorageError', '附件过大，无法保存在此浏览器'), variant: 'error' });
        setMessages(prev => prev.filter(m => m.id !== msg.id));
        return;
      }
      pendingAttachmentRef.current = null;
    }

    // With no runtime API key the provider is the deterministic local tutoring
    // engine. It answers from built-in language rules and this device's
    // learning state; it never pretends a real contact or remote AI replied.
    try {
      const config = getAIConfig();
      const recentHistory = messages.slice(-8).map(message => ({
        role: message.senderId === CURRENT_USER_ID ? 'user' as const : 'assistant' as const,
        content: message.text,
      }));
      const provider = createAIProvider(config, {
        ...buildLocalTutorContext('聊天'),
        history: recentHistory,
      });
      const result = await provider.sendMessage(
        [{ role: 'system', content: 'You are a friendly English learning partner. Keep replies short.' },
         { role: 'user', content: sentText }],
        { maxTokens: 120 }
      );
      const replyText = provider.isRealProvider
        ? `${result.content}\n— ${t('chat.replyRealNote', '外部模型回复（已配置 API Key）')}`
        : result.content;
      const replyMsg = createLocalMessage(selectedChatId, 'ai-local', replyText);
      setMessages(prev => [...prev, replyMsg]);
    } catch (error) {
      console.error('[ChatPage] Reply generation failed:', error);
      toast({ description: t('chat.replyError', '自动回复失败，你的消息已保留'), variant: 'warning' });
      if (usedFallback) setMessages(prev => prev.filter(m => m.id !== msg.id));
    }
  }, [inputText, selectedChatId, attachments, messages, toast, t]);

  const handleCall = (feature: string) => {
    toast({
      description: t('chat.callDemo', '演示功能：{{feature}}尚未接入，仅展示按钮状态', { feature }),
      variant: 'info',
    });
  };

  const handleSaveConversation = () => {
    if (!selectedContact) return;
    let context = createConversation('Chat conversation (local)', selectedContact.name);
    for (const message of messages) {
      context = addTurn(
        context,
        message.senderId === CURRENT_USER_ID ? 'user' : 'assistant',
        message.text
      );
    }
    try {
      saveConversation(context);
      toast({
        description: t('chat.savedConversation', '已保存到 AI 对话历史（共 {{n}} 条）', {
          n: getConversationSummaries().length,
        }),
        variant: 'success',
      });
    } catch (error) {
      console.warn('[ChatPage] Could not save conversation context:', error);
      toast({ description: t('chat.saveConversationFailed', '保存对话历史失败'), variant: 'error' });
    }
  };

  const handleEmoji = (emoji: string) => {    setInputText((prev) => prev + emoji);
    setShowEmojiPicker(false);
  };

  const handleAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast({ description: t('chat.attachTooLarge', '附件不能超过 2 MB'), variant: 'warning' });
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      pendingAttachmentRef.current = { name: file.name, dataUrl };
      setInputText((prev) => `${prev}${prev ? ' ' : ''}📎 ${file.name}`);
      toast({
        description: t('chat.attachReady', '附件已就绪；发送后仅保存在此浏览器的本地记录中'),
        variant: 'info',
      });
    };
    reader.onerror = () => {
      toast({ description: t('chat.attachReadError', '附件读取失败，请重试'), variant: 'error' });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const getContactForChat = (chat: Chat): Contact | undefined => {
    const otherId = chat.participants.find((p: string) => p !== CURRENT_USER_ID);
    return otherId ? getContactById(otherId) : undefined;
  };

  const selectedChat = chats.find(c => c.id === selectedChatId);
  const selectedContact = selectedChat ? getContactForChat(selectedChat) : undefined;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
      <Header title={t('chat.pageTitle', '聊天')} />
      <PageContainer width="full" padded={false} className="!pt-20 !pb-0 flex min-h-screen xl:max-w-6xl 2xl:max-w-[1600px]">
      {/* Sidebar - Chat List */}
      <div className={`w-full md:w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col ${selectedChatId ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <PageHeader title={t('chat.title', 'Messages')} icon={<MessageCircle />} />
          <input
            type="text"
            placeholder={t('chat.search', 'Search conversations...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white text-sm placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-indigo-500"
            aria-label={t('chat.search', '搜索会话')}
          />
          <DemoNotice className="mt-3" />
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredContacts.length === 0 && (
            <EmptyState size="sm" icon={<MessageCircle />} title={t('chat.noContacts', '暂无联系人')} description={t('chat.noContactsHint', '试试其他搜索词')} />
          )}
          {filteredContacts.map(contact => {
            const chat = chats.find(c =>
              c.type === 'direct' &&
              c.participants.includes(CURRENT_USER_ID) &&
              c.participants.includes(contact.id)
            );
            const isSelected = selectedChatId === chat?.id;

            return (
              <Button
                key={contact.id}
                onClick={() => handleSelectContact(contact)}
                variant="ghost"
                className={`!w-full !h-auto !p-3 !rounded-none !justify-start flex items-center gap-3 transition-colors ${
                  isSelected ? '!bg-gray-100 dark:!bg-gray-800' : ''
                }`}
              >
                <div className="relative">
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700"
                  />
                  <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-50 dark:border-gray-900 ${
                    contact.status === 'online' ? 'bg-emerald-500' :
                    contact.status === 'away' ? 'bg-amber-500' : 'bg-gray-500'
                  }`} />
                </div>

                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm text-gray-800 dark:text-white truncate">
                      {contact.name}
                      {contact.isDemo && <DemoContactBadge />}
                    </span>
                    {chat?.lastMessage && (
                      <span className="text-[10px] text-gray-500">
                        {new Date(chat.lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                  {chat?.lastMessage ? (
                    <p className="text-xs text-gray-500 dark:text-gray-300 truncate">{chat.lastMessage.text}</p>
                  ) : (
                    <p className="text-xs text-gray-500">
                      {contact.status === 'online' ? 'Online' : 'Offline'}
                      {contact.isDemo && `（${DEMO_CONTACT_LABEL}状态，非真实在线）`}
                    </p>
                  )}
                </div>

                {chat && chat.unreadCount > 0 && (
                  <span className="w-5 h-5 bg-indigo-600 text-white rounded-full text-[10px] flex items-center justify-center font-bold">
                    {chat.unreadCount}
                  </span>
                )}
              </Button>
            );
          })}
        </div>

        {/* New Chat Button */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700">
          <Button variant="ghost" onClick={() => setShowContactList(true)} fullWidth icon={<MessageCircle className="w-4 h-4" />}>
            {t('chat.newChat', 'New Chat')}
          </Button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col ${selectedChatId ? 'flex' : 'hidden md:flex'}`}>
        {selectedChat && selectedContact ? (
          <>
            {/* Chat Header */}
            <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex items-center gap-3">
              <Button
                onClick={() => setSelectedChatId(null)}
                variant="ghost"
                size="sm"
                className="md:hidden"
                aria-label={t('common.back', '返回')}
              >
                ←
              </Button>
              <img
                src={selectedContact.avatar}
                alt={selectedContact.name}
                className="w-9 h-9 rounded-full"
              />
              <div className="flex-1">
                <h3 className="font-medium text-sm">
                  {selectedContact.name}
                  {selectedContact.isDemo && <DemoContactBadge />}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-300">
                  {selectedContact.status === 'online' ? 'Online' : `Last seen ${selectedContact.lastSeen ? new Date(selectedContact.lastSeen).toLocaleTimeString() : 'recently'}`}
                  {selectedContact.isDemo && `（${DEMO_CONTACT_LABEL}，非真实在线状态）`}
                </p>
              </div>
              <Button onClick={handleSaveConversation} variant="ghost" size="sm" className="!px-2" aria-label={t('chat.saveConversation', '保存对话历史')} title={t('chat.saveConversation', '保存对话历史')}><Save className="w-4 h-4" /></Button>
              <Button onClick={() => handleCall(t('chat.call', '语音通话'))} variant="ghost" size="sm" className="!px-2" aria-label={t('chat.callDemoLabel', '语音通话（演示）')} title={t('chat.callDemoLabel', '语音通话（演示）')}><Phone className="w-4 h-4" /></Button>
              <Button onClick={() => handleCall(t('chat.videoCall', '视频通话'))} variant="ghost" size="sm" className="!px-2" aria-label={t('chat.videoCallDemoLabel', '视频通话（演示）')} title={t('chat.videoCallDemoLabel', '视频通话（演示）')}><Video className="w-4 h-4" /></Button>
            </div>

            <div className="px-4 pt-3 space-y-2">
              <LocalEngineBadge>
                {t('chat.localEngineNote', '自动回复来自本地学习引擎，未连接真实联系人或外部模型')}
              </LocalEngineBadge>
              <DemoNotice />
              <div className="mt-2 flex flex-wrap items-center gap-1.5" aria-label="本地导师快捷提问">
                <span className="text-[11px] text-gray-500 dark:text-gray-400">快捷提问（点击填入）：</span>
                {LOCAL_TUTOR_QUICK_PROMPTS.slice(0, 5).map(promptItem => (
                  <Button
                    key={promptItem.id}
                    type="button"
                    variant="outline"
                    size="xs"
                    className="!h-auto !rounded-full !py-1 !px-2.5 !text-[11px]"
                    title={promptItem.hintZh}
                    onClick={() => setInputText(promptItem.prompt)}
                  >
                    {promptItem.labelZh}
                  </Button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.senderId === CURRENT_USER_ID ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${
                    msg.senderId === CURRENT_USER_ID
                      ? 'bg-indigo-600 text-white rounded-br-md'
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-bl-md'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    {attachments[msg.id] && (
                      <a
                        href={attachments[msg.id]}
                        download={msg.text.replace('📎 ', '').trim()}
                        className={`mt-1 block text-xs underline ${msg.senderId === CURRENT_USER_ID ? 'text-indigo-100' : 'text-indigo-600'}`}
                      >
                        {t('chat.downloadAttachment', '下载附件')}
                      </a>
                    )}
                    <p className={`text-[10px] mt-1 ${msg.senderId === CURRENT_USER_ID ? 'text-indigo-200' : 'text-gray-500'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2 relative">
                <Button
                  onClick={() => setShowEmojiPicker((open) => !open)}
                  variant="ghost"
                  size="sm"
                  className="!px-2"
                  aria-label={t('chat.emoji', '表情')}
                  aria-expanded={showEmojiPicker}
                >
                  <Smile className="w-5 h-5" />
                </Button>
                {showEmojiPicker && (
                  <div className="absolute bottom-full left-0 mb-2 z-10 flex flex-wrap gap-1 p-2 w-56 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg">
                    {EMOJIS.map((emoji) => (
                      <Button variant="ghost" size="sm" key={emoji} onClick={() => handleEmoji(emoji)} className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-lg">
                        {emoji}
                      </Button>
                    ))}
                  </div>
                )}
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') void handleSendMessage(); }}
                  placeholder={t('chat.typeMessage', 'Type a message...')}
                  className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                />
                <Button onClick={() => fileInputRef.current?.click()} variant="ghost" size="sm" className="!px-2" aria-label={t('chat.attach', '附件')}><Paperclip className="w-5 h-5" /></Button>
                <input ref={fileInputRef} type="file" className="hidden" onChange={handleAttach} aria-label={t('chat.attach', '附件')} />
                <Button variant="ghost" onClick={() => void handleSendMessage()} disabled={!inputText.trim()} className="!px-2.5" aria-label={t('chat.send', '发送')}>
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <EmptyState
            className="flex-1"
            icon={<MessageCircle />}
            title={t('chat.selectChat', 'Select a conversation')}
            description={t('chat.selectChatHint', 'Choose from your contacts to start chatting')}
          />
        )}
      </div>

      {/* New Contact Modal */}
      <AnimatePresence>
        {showContactList && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
            onClick={() => setShowContactList(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl p-6 max-h-[70vh] overflow-hidden flex flex-col"
            >
              <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">{t('chat.newChat', 'New Chat')}</h2>
              <div className="flex-1 overflow-y-auto space-y-2">
                {contacts.map(contact => (
                  <Button
                    key={contact.id}
                    onClick={() => handleSelectContact(contact)}
                    variant="ghost"
                    className="!w-full !h-auto !p-3 !rounded-xl !justify-start flex items-center gap-3"
                  >
                    <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full" />
                    <span className="text-left">
                      <span className="block font-medium text-gray-800 dark:text-white text-sm">
                        {contact.name}
                        {contact.isDemo && <DemoContactBadge />}
                      </span>
                      <span className="block text-xs text-gray-500 dark:text-gray-300">
                        {contact.status}{contact.isDemo && `（${DEMO_CONTACT_LABEL}）`}
                      </span>
                    </span>
                  </Button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </PageContainer>
    </div>
  );
}
