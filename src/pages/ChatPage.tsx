import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Phone, Video, Smile, Paperclip, Send, MessageCircle } from 'lucide-react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import {
  getContacts,
  getChats,
  getMessages,
  sendMessage,
  createChat,
  markAsRead,
  getContactById,
} from '../services/messaging/chatService';
import type { Message, Contact, Chat } from '../services/messaging/chatService';
import { useToast } from '../components/ui/useToast';

const EMOJIS = ['😀', '😂', '😍', '👍', '🎉', '🙏', '🤔', '❤️', '🚀', '✨'];

const CURRENT_USER_ID = 'current-user';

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
    } catch {
      return [];
    }
  });
  const [chats, setChats] = useState<Chat[]>(() => {
    try {
      return getChats();
    } catch {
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
  const { toast } = useToast();

  useEffect(() => {
    if (!selectedChatId) return;
    try {
      setMessages(getMessages(selectedChatId));
    } catch {
      setMessages([]);
    }
    try {
      markAsRead(selectedChatId, CURRENT_USER_ID);
    } catch {
      // 服务不可用时仅保留本地状态
    }
  }, [selectedChatId]);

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
      } catch {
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
  }, [chats]);

  const handleSendMessage = useCallback(() => {
    if (!inputText.trim() || !selectedChatId) return;

    let msg: Message;
    try {
      msg = sendMessage(selectedChatId, CURRENT_USER_ID, inputText);
    } catch {
      msg = createLocalMessage(selectedChatId, CURRENT_USER_ID, inputText);
    }
    setMessages(prev => [...prev, msg]);
    setInputText('');

    // Simulate reply
    setTimeout(() => {
      const chat = chats.find(c => c.id === selectedChatId);
      const otherUser = chat?.participants.find(p => p !== CURRENT_USER_ID);
      if (otherUser) {
        const replies = [
          'That\'s interesting! Tell me more.',
          'Great point! I agree with you.',
          'Let me think about that for a moment.',
          'Thanks for sharing that!',
          'I hadn\'t considered that perspective before.',
        ];
        const replyText = replies[Math.floor(Math.random() * replies.length)];
        let replyMsg: Message;
        try {
          replyMsg = sendMessage(selectedChatId, otherUser, replyText);
        } catch {
          replyMsg = createLocalMessage(selectedChatId, otherUser, replyText);
        }
        setMessages(prev => [...prev, replyMsg]);
      }
    }, 2000);
  }, [inputText, selectedChatId, chats]);

  const handleCall = (feature: string) => {
    toast({
      description: t('chat.comingSoon', '{{feature}} 功能即将上线', { feature }),
      variant: 'info',
    });
  };

  const handleEmoji = (emoji: string) => {
    setInputText((prev) => prev + emoji);
    setShowEmojiPicker(false);
  };

  const handleAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setInputText((prev) => `${prev}${prev ? ' ' : ''}📎 ${file.name}`);
    toast({ description: t('chat.attachReady', '附件已加入消息，发送即可分享文件名'), variant: 'info' });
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
      <PageContainer width="full" padded={false} className="!pt-20 !pb-0 flex min-h-screen">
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
                    <span className="font-medium text-sm text-gray-800 dark:text-white truncate">{contact.name}</span>
                    {chat?.lastMessage && (
                      <span className="text-[10px] text-gray-500">
                        {new Date(chat.lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                  {chat?.lastMessage ? (
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{chat.lastMessage.text}</p>
                  ) : (
                    <p className="text-xs text-gray-500">{contact.status === 'online' ? 'Online' : 'Offline'}</p>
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
          <Button onClick={() => setShowContactList(true)} fullWidth icon={<MessageCircle className="w-4 h-4" />}>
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
                <h3 className="font-medium text-sm">{selectedContact.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {selectedContact.status === 'online' ? 'Online' : `Last seen ${selectedContact.lastSeen ? new Date(selectedContact.lastSeen).toLocaleTimeString() : 'recently'}`}
                </p>
              </div>
              <Button onClick={() => handleCall(t('chat.call', '语音通话'))} variant="ghost" size="sm" className="!px-2" aria-label={t('chat.call', '语音通话')}><Phone className="w-4 h-4" /></Button>
              <Button onClick={() => handleCall(t('chat.videoCall', '视频通话'))} variant="ghost" size="sm" className="!px-2" aria-label={t('chat.videoCall', '视频通话')}><Video className="w-4 h-4" /></Button>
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
                    <p className="text-sm">{msg.text}</p>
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
                      <button key={emoji} onClick={() => handleEmoji(emoji)} className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-lg">
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={t('chat.typeMessage', 'Type a message...')}
                  className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                />
                <Button onClick={() => fileInputRef.current?.click()} variant="ghost" size="sm" className="!px-2" aria-label={t('chat.attach', '附件')}><Paperclip className="w-5 h-5" /></Button>
                <input ref={fileInputRef} type="file" className="hidden" onChange={handleAttach} aria-label={t('chat.attach', '附件')} />
                <Button onClick={handleSendMessage} disabled={!inputText.trim()} className="!px-2.5" aria-label={t('chat.send', '发送')}>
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
                      <span className="block font-medium text-gray-800 dark:text-white text-sm">{contact.name}</span>
                      <span className="block text-xs text-gray-500 dark:text-gray-400">{contact.status}</span>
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
