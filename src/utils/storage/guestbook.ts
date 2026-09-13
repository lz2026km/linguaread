// Storage Keys
const MESSAGES_KEY = 'linguaread_messages';

export interface GuestMessage {
  id: string;
  nickname: string;
  content: string;
  createdAt: string;
  likes: number;
  rating?: number;  // 1-5星评分
}

// ========== 留言板相关 ==========

// 获取留言列表
export const getMessages = (): GuestMessage[] => {
  try {
    const data = localStorage.getItem(MESSAGES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting messages:', error);
    return [];
  }
};

// 添加留言
export const addMessage = (nickname: string, content: string, rating?: number): GuestMessage => {
  try {
    const messages = getMessages();
    const newMessage: GuestMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      nickname: nickname.trim() || '匿名用户',
      content: content.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
      rating: rating,
    };
    messages.unshift(newMessage);
    // 保留最近100条留言
    const trimmed = messages.slice(0, 100);
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(trimmed));
    return newMessage;
  } catch (error) {
    console.error('Error adding message:', error);
    throw error;
  }
};

// 删除留言
export const deleteMessage = (messageId: string): boolean => {
  try {
    const messages = getMessages();
    const filtered = messages.filter(m => m.id !== messageId);
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting message:', error);
    return false;
  }
};

// 点赞留言
export const likeMessage = (messageId: string): boolean => {
  try {
    const messages = getMessages();
    const message = messages.find(m => m.id === messageId);
    if (message) {
      message.likes += 1;
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error liking message:', error);
    return false;
  }
};
