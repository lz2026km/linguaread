// Storage Keys
const BOOKS_KEY = 'linguaread_books';

export interface BookDownload {
  id: string;
  title: string;
  author: string;
  description: string;
  url: string;
  coverUrl?: string;
  downloadedAt?: string;
  fileSize?: string;
  category?: string;
}

// ========== 书籍下载相关 ==========

// 获取下载书籍列表
export const getDownloadBooks = (): BookDownload[] => {
  try {
    const data = localStorage.getItem(BOOKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting download books:', error);
    return [];
  }
};

// 添加下载书籍
export const addDownloadBook = (book: Omit<BookDownload, 'id' | 'downloadedAt'>): BookDownload => {
  try {
    const books = getDownloadBooks();
    const newBook: BookDownload = {
      ...book,
      id: `book_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      downloadedAt: new Date().toISOString(),
    };
    books.unshift(newBook);
    localStorage.setItem(BOOKS_KEY, JSON.stringify(books));
    return newBook;
  } catch (error) {
    console.error('Error adding download book:', error);
    throw error;
  }
};

// 删除下载书籍记录
export const deleteDownloadBook = (bookId: string): boolean => {
  try {
    const books = getDownloadBooks();
    const filtered = books.filter(b => b.id !== bookId);
    localStorage.setItem(BOOKS_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting download book:', error);
    return false;
  }
};

// 获取预置书籍列表（可下载的英文书籍）
export const getAvailableBooks = (): BookDownload[] => {
  // 预置一些经典英文书籍
  return [
    {
      id: 'preset_1',
      title: 'The Little Prince',
      author: 'Antoine de Saint-Exupéry',
      description: '经典法语童话的英文译本，讲述小王子访问各个星球的寓言故事',
      url: '',
      fileSize: '2.5 MB',
      category: '童话',
    },
    {
      id: 'preset_2',
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      description: '简·奥斯汀的经典小说，讲述伊丽莎白与达西的爱情故事',
      url: '',
      fileSize: '1.8 MB',
      category: '经典文学',
    },
    {
      id: 'preset_3',
      title: 'The Old Man and the Sea',
      author: 'Ernest Hemingway',
      description: '海明威的诺贝尔文学奖作品，讲述老渔夫与大海的故事',
      url: '',
      fileSize: '1.2 MB',
      category: '经典文学',
    },
    {
      id: 'preset_4',
      title: 'Alice\'s Adventures in Wonderland',
      author: 'Lewis Carroll',
      description: '爱丽丝梦游仙境，经典的儿童文学作品',
      url: '',
      fileSize: '3.1 MB',
      category: '童话',
    },
    {
      id: 'preset_5',
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      description: '了不起的盖茨比，20世纪最伟大的美国小说之一',
      url: '',
      fileSize: '1.5 MB',
      category: '经典文学',
    },
  ];
};
