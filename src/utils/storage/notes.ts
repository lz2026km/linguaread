// Storage Keys
const NOTES_KEY = 'linguaread_notes';

// 高亮颜色类型
export type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink' | 'orange';

// 高亮类型
export type HighlightType = 'word' | 'sentence' | 'paragraph';

export interface Note {
  id: string;
  articleId: string;
  paragraphIndex: number;
  content: string;
  createdAt: string;
  updatedAt: string;
  // 新增：高亮功能
  isHighlight?: boolean;
  highlightText?: string;      // 选中的文本
  highlightColor?: HighlightColor;  // 高亮颜色
  highlightComment?: string;   // 批示/注释
  highlightType?: HighlightType;     // 高亮类型
  startOffset?: number;        // 文本起始位置
  endOffset?: number;         // 文本结束位置
}

// ========== 笔记相关 ==========

// 获取笔记列表
export const getNotes = (): Note[] => {
  try {
    const data = localStorage.getItem(NOTES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting notes:', error);
    return [];
  }
};

// 获取某篇文章的笔记
export const getNotesByArticle = (articleId: string): Note[] => {
  try {
    const notes = getNotes();
    return notes.filter(n => n.articleId === articleId);
  } catch (error) {
    console.error('Error getting notes by article:', error);
    return [];
  }
};

// 添加笔记
export const addNote = (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note => {
  try {
    const notes = getNotes();
    const newNote: Note = {
      ...note,
      id: `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    notes.unshift(newNote);
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    return newNote;
  } catch (error) {
    console.error('Error adding note:', error);
    throw error;
  }
};

// 更新笔记
export const updateNote = (
  noteId: string,
  content: string,
  highlightColor?: HighlightColor,
  highlightComment?: string,
  highlightText?: string
): boolean => {
  try {
    const notes = getNotes();
    const noteIndex = notes.findIndex(n => n.id === noteId);
    if (noteIndex >= 0) {
      notes[noteIndex].content = content;
      if (highlightColor !== undefined) {
        notes[noteIndex].highlightColor = highlightColor;
      }
      if (highlightComment !== undefined) {
        notes[noteIndex].highlightComment = highlightComment;
      }
      if (highlightText !== undefined) {
        notes[noteIndex].highlightText = highlightText;
      }
      notes[noteIndex].updatedAt = new Date().toISOString();
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error updating note:', error);
    return false;
  }
};

// 删除笔记
export const deleteNote = (noteId: string): boolean => {
  try {
    const notes = getNotes();
    const filtered = notes.filter(n => n.id !== noteId);
    localStorage.setItem(NOTES_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting note:', error);
    return false;
  }
};
