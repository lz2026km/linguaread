import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Phone, Video, Smile, Paperclip, Send, MessageCircle } from 'lucide-react';
import Header from '../components/Header';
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
  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  const getContactForChat = (chat: Chat): Contact | undefined => {
    const otherId = chat.participants.find((p: string) => p !== CURRENT_USER_ID);
    return otherId ? getContactById(otherId) : undefined;
  };

  const selectedChat = chats.find(c => c.id === selectedChatId);
  const selectedContact = selectedChat ? getContactForChat(selectedChat) : undefined;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white flex pt-20 pb-16 lg:pb-0">
      <Header title="聊天" />
      {/* Sidebar - Chat List */}
      <div className={`w-full md:w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col ${selectedChatId ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-500 bg-clip-text text-transparent mb-3">
            {t('chat.title', 'Messages')}
          </h1>
          <input
            type="text"
            placeholder={t('chat.search', 'Search conversations...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredContacts.map(contact => {
            const chat = chats.find(c =>
              c.type === 'direct' &&
              c.participants.includes(CURRENT_USER_ID) &&
              c.participants.includes(contact.id)
            );
            const isSelected = selectedChatId === chat?.id;

            return (
              <button
                key={contact.id}
                onClick={() => handleSelectContact(contact)}
                className={`w-full p-3 flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                  isSelected ? 'bg-gray-100 dark:bg-gray-800' : ''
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
              </button>
            );
          })}
        </div>

        {/* New Chat Button */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setShowContactList(true)}
            className="w-full py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-500 transition-colors"
          >
            + {t('chat.newChat', 'New Chat')}
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col ${selectedChatId ? 'flex' : 'hidden md:flex'}`}>
        {selectedChat && selectedContact ? (
          <>
            {/* Chat Header */}
            <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex items-center gap-3">
              <button
                onClick={() => setSelectedChatId(null)}
                className="md:hidden text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"
              >
                ←
              </button>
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
              <button className="p-2 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"><Phone className="w-4 h-4" /></button>
              <button className="p-2 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"><Video className="w-4 h-4" /></button>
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
              <div className="flex items-center gap-2">
                <button className="p-2 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"><Smile className="w-5 h-5" /></button>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={t('chat.typeMessage', 'Type a message...')}
                  className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white text-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-indigo-500"
                />
                <button className="p-2 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"><Paperclip className="w-5 h-5" /></button>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 disabled:opacity-50 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <MessageCircle className="w-14 h-14 mb-4 text-gray-300 dark:text-gray-700" />
              <p className="text-lg font-medium">{t('chat.selectChat', 'Select a conversation')}</p>
              <p className="text-sm">{t('chat.selectChatHint', 'Choose from your contacts to start chatting')}</p>
            </div>
          </div>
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
                  <button
                    key={contact.id}
                    onClick={() => handleSelectContact(contact)}
                    className="w-full p-3 flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                  >
                    <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full" />
                    <div className="text-left">
                      <p className="font-medium text-gray-800 dark:text-white text-sm">{contact.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{contact.status}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
