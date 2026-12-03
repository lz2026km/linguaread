import Button from '../ui/Button';
import React, { useState, useCallback, useRef } from 'react';
import { Camera, Save, X } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { useToast } from '../ui/useToast';

interface ProfileData {
  name: string;
  bio: string;
  location: string;
  website: string;
  avatar: string;
}

interface ProfileEditorProps {
  initialData: ProfileData;
  onSave: (data: ProfileData) => void;
  onCancel: () => void;
}

const ProfileEditor: React.FC<ProfileEditorProps> = ({ initialData, onSave, onCancel }) => {
  const { darkMode } = useApp();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState(initialData);
  const [saving, setSaving] = useState(false);

  const handleAvatarChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast({ description: '请选择图片文件', variant: 'error' });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({ description: '图片不能超过 5MB', variant: 'warning' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormData((prev) => ({ ...prev, avatar: reader.result as string }));
        toast({ description: '头像已更新，记得保存', variant: 'success' });
      }
    };
    reader.onerror = () => toast({ description: '读取图片失败，请重试', variant: 'error' });
    reader.readAsDataURL(file);
    e.target.value = '';
  }, [toast]);

  const handleChange = useCallback((field: keyof ProfileData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await new Promise(r => setTimeout(r, 500));
      onSave(formData);
    } finally {
      setSaving(false);
    }
  }, [formData, onSave]);

  const inputClass = `w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none ${
    darkMode
      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
      : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
  }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          编辑资料
        </h3>
        <Button aria-label="取消编辑" variant="ghost" size="sm"
          type="button"
          onClick={onCancel}
          className={`p-1.5 rounded-lg transition-colors ${
            darkMode ? 'hover:bg-gray-700 text-gray-600 dark:text-gray-300' : 'hover:bg-gray-100 text-gray-500'
          }`}
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex justify-center">
        <div className="relative group">
          <img
            src={formData.avatar}
            alt="头像"
            className="w-20 h-20 rounded-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="%236366f1"/><text x="40" y="52" text-anchor="middle" fill="white" font-size="32">${formData.name[0] || '?'}</text></svg>`
              )}`;
            }}
          />
          <Button variant="ghost" size="sm"
            type="button"
            aria-label="更换头像"
            onClick={() => fileInputRef.current?.click()}
            className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity flex items-center justify-center"
          >
            <Camera className="w-6 h-6 text-white" />
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            aria-label="选择头像图片"
            onChange={handleAvatarChange}
          />
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
            昵称
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={e => handleChange('name', e.target.value)}
            className={inputClass}
            placeholder="输入昵称"
          />
        </div>

        <div>
          <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
            个人简介          </label>
          <textarea
            value={formData.bio}
            onChange={e => handleChange('bio', e.target.value)}
            className={`${inputClass} min-h-[80px] resize-none`}
            placeholder="介绍一下自己吧"
            rows={3}
          />
        </div>

        <div>
          <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
            所在地
          </label>
          <input
            type="text"
            value={formData.location}
            onChange={e => handleChange('location', e.target.value)}
            className={inputClass}
            placeholder="城市"
          />
        </div>

        <div>
          <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-600 dark:text-gray-300' : 'text-gray-600'}`}>
            网站
          </label>
          <input
            type="url"
            value={formData.website}
            onChange={e => handleChange('website', e.target.value)}
            className={inputClass}
            placeholder="https://..."
          />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button variant="outline" size="sm"
          type="button"
          onClick={onCancel}
          className={`flex-1 py-3 rounded-xl font-medium border transition-colors ${
            darkMode
              ? 'border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-700'
              : 'border-gray-200 text-gray-600 hover:bg-gray-50'
          }`}
        >
          取消
        </Button>
        <Button variant="ghost" size="sm"
          type="submit"
          disabled={saving}
          className="flex-1 py-3 rounded-xl font-medium bg-indigo-500 text-white dark:text-white hover:bg-indigo-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          {saving ? '保存中..' : '保存'}
        </Button>
      </div>
    </form>
  );
};

export default ProfileEditor;

